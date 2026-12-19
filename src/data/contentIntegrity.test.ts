import { describe, expect, it } from "vitest";
import { causes, causeById } from "./causes";
import { contentAudit, draftIds } from "./contentAudit";
import { symptomEntries } from "./symptoms";

const unique = (items: string[]) => new Set(items).size === items.length;
const allKnownCauseIds = new Set([...causeById.keys(), ...draftIds]);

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

  it("verknüpft alle Symptom-Ursachen mit einer veröffentlichten Karte oder einem dokumentierten Entwurf", () => {
    symptomEntries.forEach((entry) => {
      const referencedIds = [
        ...entry.commonCauseIds,
        ...entry.importantCauseIds,
        ...entry.rareButImportantCauseIds
      ];
      referencedIds.forEach((id) => expect(allKnownCauseIds.has(id), `${entry.id}: ${id}`).toBe(true));
    });
  });

  it("prüft Rückverweise und doppelte Zuordnungen", () => {
    const ids = new Set(symptomEntries.map(entry => entry.id));
    for (const cause of causes) {
      for (const id of cause.symptomEntryIds ?? []) expect(ids.has(id), cause.id + ": " + id).toBe(true);
      for (const id of cause.relatedCauses ?? []) expect(causeById.has(id), cause.id + ": " + id).toBe(true);
    }
    for (const entry of symptomEntries) {
      expect(unique([...entry.commonCauseIds, ...entry.importantCauseIds, ...entry.rareButImportantCauseIds]), entry.id).toBe(true);
    }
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
