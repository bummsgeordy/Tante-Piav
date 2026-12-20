import { expect, it } from "vitest";
import { causeSelection, symptomCauses } from "../utils/causeSelection";
import { causeGroups } from "./categories";
import { getLinkedSymptomsForCause } from "../utils/getLinkedSymptomsForCause";
import { symptomEntries } from "./symptoms";

it("unterscheidet leere, fehlende und teilweise unterdrückte Auswahlen", () => {
  expect(causeSelection([]).note).toMatch(/Kein Ausschluss/);
  expect(causeSelection(["entwurf"]).note).toMatch(/unvollständig/);
  const partial = causeSelection(["hhs", "entwurf"]);
  expect(partial.note).toMatch(/unvollständig/);
  expect(partial.items.map(c => c.id)).toEqual(["hhs"]);
  expect(causeSelection(["hhs"]).note).toBeNull();
});

it("findet jede Zuordnung auch als Rückverweis", () => {
  for (const entry of symptomEntries) {
    const selection = causeSelection([
      ...entry.commonCauseIds, ...entry.importantCauseIds, ...entry.rareButImportantCauseIds, ...(entry.mimicCauseIds ?? [])
    ]);
    expect(selection.note, entry.id).toBeNull();
    for (const cause of selection.items) {
      expect(getLinkedSymptomsForCause(cause).map(s => s.id), cause.id).toContain(entry.id);
    }
  }
});

it("übernimmt nur die drei Ursachenspalten in die App und bietet keine leeren Kategorien an", () => {
  for (const entry of symptomEntries) {
    const items = symptomCauses(entry);
    expect(items.length, entry.id).toBeGreaterThan(0);
    expect(items.map(c => c.id), entry.id).toEqual([
      ...entry.commonCauseIds, ...entry.importantCauseIds, ...entry.rareButImportantCauseIds
    ]);
    expect(items.some(c => entry.mimicCauseIds?.includes(c.id)), entry.id).toBe(false);
    const categories = new Set(items.map(item => item.category));
    for (const id of categories) expect(causeGroups.some(group => group.id === id), id).toBe(true);
    categories.delete("zusatz");
    expect(new Set(entry.piavCategories), entry.id).toEqual(categories);
  }
});

it.each([
  ["kopfschmerzen", "migraene"],
  ["brustschmerz", "muskuloskelettaler-thoraxschmerz"],
  ["akutes-vestibulaeres-syndrom", "schlaganfall-tia"],
  ["ikterus", "akute-cholangitis"],
  ["leberwerte", "akute-cholangitis"],
  ["akuter-bauchschmerz", "ektopische-schwangerschaft"],
  ["synkope-kollaps", "rupturiertes-aortenaneurysma"],
  ["hyperglykaemie", "hhs"],
  ["polyurie-polydipsie", "hhs"],
  ["bewusstseinsstoerung", "hhs"],
  ["hoher-blutdruck", "praeeklampsie"],
  ["schwindel-vertigo", "halsarteriendissektion"]
])("verknüpft %s direkt mit %s", (symptomId, causeId) => {
  const entry = symptomEntries.find(s => s.id === symptomId)!;
  expect([...entry.commonCauseIds, ...entry.importantCauseIds, ...entry.rareButImportantCauseIds]).toContain(causeId);
});
