import { describe, expect, it } from "vitest";
import { causes, causeById } from "./causes";
import { contentAudit, draftIds } from "./contentAudit";
import { symptomEntries } from "./symptoms";

const unique = (items: string[]) => new Set(items).size === items.length;
const generalPortals = new Set([
  "https://register.awmf.org",
  "https://www.msdmanuals.com/professional",
  "https://dgn.org",
  "https://cks.nice.org.uk",
  "https://www.endocrine.org/clinical-practice-guidelines",
  "https://www.endokrinologie.net",
  "https://diabetesjournals.org/care/issue",
  "https://www.deutsche-diabetes-gesellschaft.de",
  "https://www.who.int",
  "https://www.rki.de",
  "https://www.escardio.org/Guidelines",
  "https://dgk.org",
  "https://www.eurothyroid.com/guidelines",
  "https://kdigo.org/guidelines"
]);
const date = /^\d{4}-\d{2}-\d{2}$/;

describe("medizinische Datenintegrität", () => {
  it("verwendet eindeutige IDs und trennt veröffentlichte Karten von Entwürfen", () => {
    expect(unique(causes.map((cause) => cause.id))).toBe(true);
    expect(unique(symptomEntries.map((entry) => entry.id))).toBe(true);
    expect(causes.some((cause) => draftIds.has(cause.id))).toBe(false);
  });

  it("veröffentlicht keine generisch erzeugten Referenzkarten", () => {
    causes.forEach((cause) => {
      expect(cause.reviewStatus).not.toBe("draft");
      expect(cause.shortDescription).not.toContain("referenzierte Differenzialdiagnose");
      if (cause.reviewStatus === "source-checked") expect(cause.lastSourceReview).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(cause.contentVersion).toBeTruthy();
    });
    symptomEntries.forEach((entry) => {
      expect(entry.reviewStatus).not.toBe("draft");
      if (entry.reviewStatus === "source-checked") expect(entry.lastSourceReview).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(entry.contentVersion).toBeTruthy();
    });

  });

  it("verknüpft alle Symptom-Ursachen mit einer veröffentlichten Karte", () => {
    symptomEntries.forEach((entry) => {
      const referencedIds = [
        ...entry.commonCauseIds,
        ...entry.importantCauseIds,
        ...entry.rareButImportantCauseIds,
        ...(entry.mimicCauseIds ?? [])
      ];
      referencedIds.forEach((id) => expect(causeById.has(id), `${entry.id}: ${id}`).toBe(true));
    });
  });

  it("prüft Rückverweise und doppelte Zuordnungen", () => {
    const ids = new Set(symptomEntries.map(entry => entry.id));
    for (const cause of causes) {
      for (const id of cause.symptomEntryIds ?? []) expect(ids.has(id), cause.id + ": " + id).toBe(true);
      for (const id of cause.relatedCauses ?? []) expect(causeById.has(id), cause.id + ": " + id).toBe(true);
    }
    for (const entry of symptomEntries) {
      expect(unique([...entry.commonCauseIds, ...entry.importantCauseIds, ...entry.rareButImportantCauseIds, ...(entry.mimicCauseIds ?? [])]), entry.id).toBe(true);
    }
  });

  it("trennt konkrete Fachbelege, redaktionellen Abgleich und persönliche Freigabe", () => {
    for (const card of [...causes, ...symptomEntries]) {
      const urls = card.sources.map(s => s.url.replace(/\/$/, ""));
      expect(unique(urls), card.id).toBe(true);
      expect(urls.some(url => !generalPortals.has(url)), card.id).toBe(true);
      expect(card.lastSourceReview, card.id).toMatch(date);
      expect(card.sources.some(s => s.accessedAt && !generalPortals.has(s.url.replace(/\/$/, ""))), card.id).toBe(true);
      if (card.reviewStatus === "clinician-reviewed") {
        expect(card.clinicalReview?.reviewer.trim(), card.id).toBeTruthy();
        expect(card.clinicalReview?.reviewedAt).toMatch(date);
        expect(card.clinicalReview?.contentVersion).toBe(card.contentVersion);
        expect(card.lastSourceReview).toMatch(date);
      }
    }
  });

  it("belegt Notfallkonstellationen und trennt sie von der Grunddringlichkeit", () => {
    for (const card of causes) {
      if (card.urgency === "notfall") expect(card.emergencyWhen, card.id).toBeUndefined();
      else if (!card.emergencyWhen) continue;
      expect(card.hasMajorRedFlags && card.redFlags.length > 0, card.id).toBe(true);
    }
  });

  it("verwechselt weder Komplikationen noch Begleitbefunde mit Ursachen", () => {
    const diagnoses = (id: string) => {
      const entry = symptomEntries.find(s => s.id === id);
      if (!entry) throw new Error(`Fehlender Befund: ${id}`);
      return [...entry.commonCauseIds, ...entry.importantCauseIds, ...entry.rareButImportantCauseIds];
    };
    expect(diagnoses("insulinmangel")).not.toContain("diabetische-ketoazidose");
    expect(diagnoses("uebelkeit-erbrechen")).toContain("diabetische-ketoazidose");
    expect(diagnoses("nierenzysten")).not.toContain("zystenleber");
    expect(diagnoses("nierenzysten")).toContain("adpkd");
  });

  it("bewahrt zeitkritische Warnhinweise bei Fieber und Harnstau", () => {
    for (const id of ["fieber-akut", "fieber-unklarer-genese"]) {
      const fever = symptomEntries.find(s => s.id === id);
      expect(fever?.redFlags.join(" "), id).toMatch(/Malaria/i);
    }
    expect(causeById.get("postrenale-obstruktion")?.emergencyWhen).toMatch(/infizierter Harnstau/);
  });

  it("verwendet für sichtbare Inhalte ausschließlich HTTPS-Quellen", () => {
    [...causes, ...symptomEntries].forEach((entry) => {
      expect(entry.sources.length).toBeGreaterThan(0);
      entry.sources.forEach((source) => {
        expect(() => new URL(source.url)).not.toThrow();
        expect(source.url.startsWith("https://")).toBe(true);
        if (source.accessedAt) expect(source.accessedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(source.usage).toMatch(/^(open-reference|link-only)$/);
      });
    });
  });

  it("dokumentiert jeden veröffentlichten und ausgeblendeten Datensatz im Audit", () => {
    expect(contentAudit).toHaveLength(causes.length + draftIds.size + symptomEntries.length);
    expect(contentAudit.filter((item) => item.status === "draft-hidden")).toHaveLength(draftIds.size);
  });
});
