import { describe, expect, it } from "vitest";
import { causes, causeById } from "./causes";
import { contentAudit, draftIds } from "./contentAudit";
import { symptomById, symptomEntries } from "./symptoms";
import { specialties } from "./specialties";
import { symptomCauses } from "../utils/causeSelection";
import { getLinkedSymptomsForCause } from "../utils/getLinkedSymptomsForCause";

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
      expect(unique(cause.symptomEntryIds ?? []), cause.id).toBe(true);
      expect(unique(cause.relatedCauses ?? []), cause.id).toBe(true);
      expect(cause.relatedCauses ?? [], cause.id).not.toContain(cause.id);
      for (const id of cause.symptomEntryIds ?? []) expect(ids.has(id), cause.id + ": " + id).toBe(true);
      for (const id of cause.relatedCauses ?? []) expect(causeById.has(id), cause.id + ": " + id).toBe(true);
    }
    for (const entry of symptomEntries) {
      expect(unique([...entry.commonCauseIds, ...entry.importantCauseIds, ...entry.rareButImportantCauseIds, ...(entry.mimicCauseIds ?? [])]), entry.id).toBe(true);
    }
  });

  it("verknüpft jede Auswahl in beide Richtungen und bietet nur erreichbare Abschnitte an", () => {
    const specialtyIds = new Set(specialties.map(item => item.id));
    for (const card of [...causes, ...symptomEntries]) {
      expect(card.specialties.length && card.specialties.every(id => specialtyIds.has(id)), card.id).toBe(true);
      expect(card.shortDescription.trim(), card.id).not.toBe("");
      expect(card.redFlags.length, card.id).toBeGreaterThan(0);
    }
    for (const entry of symptomEntries) {
      const selected = symptomCauses(entry);
      expect(selected.length, entry.id).toBeGreaterThan(0);
      const categories = new Set(selected.map(cause => cause.category).filter(id => id !== "zusatz"));
      expect(new Set(entry.piavCategories), entry.id).toEqual(categories);
      for (const cause of selected) {
        expect(getLinkedSymptomsForCause(cause).map(item => item.id), cause.id).toContain(entry.id);
      }
    }
  });

  it.each([
    ["sehstoerung", ["retinaler-arterienverschluss", "netzhautabloesung", "akuter-winkelblock"]],
    ["kopfschmerzen", ["zerebrale-venenthrombose", "meningitis", "enzephalitis"]],
    ["rueckenschmerzen", ["unspezifischer-kreuzschmerz", "kaudasyndrom", "l5-radikulopathie"]],
    ["muskelschwaeche", ["guillain-barre", "hypokaliaemische-periodische-paralyse"]],
    ["hoerminderung", ["cerumenpfropf", "paukenerguss", "hoersturz"]],
    ["muedigkeit-leistungsknick", ["obstruktive-schlafapnoe", "me-cfs", "post-covid"]],
    ["dyspnoe-luftnot", ["aortenstenose-strukturelle-herzerkrankung", "guillain-barre", "post-covid"]],
    ["akuter-bauchschmerz", ["appendizitis", "divertikulitis"]],
    ["bewusstseinsstoerung", ["epileptischer-anfall", "meningitis", "enzephalitis"]]
  ])("erhält die klinischen Verknüpfungen bei %s", (id, expected) => {
    expect(symptomCauses(symptomById.get(id)!).map(cause => cause.id)).toEqual(expect.arrayContaining(expected));
  });

  it("zeigt Synkopen-Imitatoren getrennt und trennt akutes Fieber von klassischer FUO", () => {
    const syncope = symptomById.get("synkope-kollaps")!;
    expect(syncope.mimicCauseIds).toContain("hypoglykaemie");
    for (const mimic of syncope.mimicCauseIds ?? []) {
      expect(symptomCauses(syncope).map(cause => cause.id)).not.toContain(mimic);
    }
    for (const id of ["appendizitis", "sepsis", "atemwegsinfekt-pneumonie"]) {
      const links = getLinkedSymptomsForCause(causeById.get(id)!).map(item => item.id);
      expect(links, id).toContain("fieber-akut");
      expect(links, id).not.toContain("fieber-unklarer-genese");
    }
  });

  it("trennt konkrete Fachbelege, redaktionellen Abgleich und persönliche Freigabe", () => {
    for (const card of [...causes, ...symptomEntries]) {
      const urls = card.sources.map(s => s.url.replace(/\/$/, ""));
      expect(unique(urls), card.id).toBe(true);
      expect(card.lastSourceReview, card.id).toMatch(date);
      expect(card.sources.some(s => s.accessedAt && s.accessedAt >= card.lastSourceReview!), card.id).toBe(true);
      // Two page anchors in the same guideline are not two references.
      const checkedDocuments = new Set(card.sources
        .filter(source => source.accessedAt)
        .map(source => source.url.split("#")[0].replace(/\/$/, ""))
        .filter(url => !generalPortals.has(url)));
      expect(checkedDocuments.size, card.id).toBeGreaterThanOrEqual(2);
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

  it("nennt bei Halsschmerzen unter Metamizol kein obligates Fieber", () => {
    const symptom = symptomById.get("halsschmerzen")!;
    const cause = causeById.get("agranulozytose")!;
    expect(symptomCauses(symptom)).toContainEqual(cause);
    expect(symptom.redFlags.join(" ")).toMatch(/Metamizol.*ohne Fieber/);
    for (const notes of [symptom.suggestedBasicWorkup, cause.practicalNotes]) {
      expect(notes?.join(" ")).toMatch(/sofort absetzen.*Differenzialblutbild/);
    }
    expect(cause.urgency).toBe("notfall");
  });

  it("warnt vor einer Gelenkinfektion trotz Kristallnachweis", () => {
    for (const id of ["gicht", "cppd", "septische-arthritis"]) {
      const card = causeById.get(id)!;
      expect(card.practicalNotes?.join(" "), id).toMatch(/Weder Kristall.*noch.* aus|Kristall.*nicht aus/);
    }
    expect(symptomById.get("monoarthritis")?.shortDescription).toContain("ohne Fieber");
  });

  it("verlangt bei Cholangitisverdacht keine vollständige Trias", () => {
    expect(symptomById.get("ikterus")?.redFlags.join(" ")).toContain("ohne Oberbauchschmerz");
    expect(symptomById.get("leberwerte")?.redFlags.join(" ")).toContain("ohne sichtbaren Ikterus");
    expect(causeById.get("akute-cholangitis")?.urgency).toBe("notfall");
  });

  it("grenzt frühe Einzelwerte und atypische Stoffwechselkrisen ab", () => {
    expect(symptomById.get("troponin-erhoeht")?.suggestedBasicWorkup.join(" ")).toMatch(/Einzelwert.*nicht sicher aus/);
    expect(causeById.get("diabetes-mellitus-entgleisung")?.practicalNotes?.join(" ")).toMatch(/SGLT2.*ohne ausgeprägte Hyperglykämie/);
    expect(causeById.get("systemische-sklerose")?.emergencyWhen).toMatch(/Hypertonie ist nicht zwingend/);
  });

  it("verwechselt weder Komplikationen noch Begleitbefunde mit Ursachen", () => {
    const potassium = symptomById.get("hyperkaliaemie")!;
    expect(potassium.mimicCauseIds).toContain("pseudohyperkaliaemie");
    expect(symptomCauses(potassium).map(cause => cause.id)).not.toContain("pseudohyperkaliaemie");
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

  it("verwendet eindeutige Titel und HTTPS-Links für die Fachquellen", () => {
    const titles = new Map<string, string>();
    [...causes, ...symptomEntries].forEach((entry) => {
      expect(entry.sources.length).toBeGreaterThan(0);
      entry.sources.forEach((source) => {
        expect(() => new URL(source.url)).not.toThrow();
        expect(source.url.startsWith("https://")).toBe(true);
        expect(source.title.trim(), entry.id).not.toBe("");
        expect(titles.get(source.url) ?? source.title, source.url).toBe(source.title);
        titles.set(source.url, source.title);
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
