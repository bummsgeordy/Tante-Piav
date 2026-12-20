import { expect, it } from "vitest";
import { causeSelection } from "../utils/causeSelection";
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
