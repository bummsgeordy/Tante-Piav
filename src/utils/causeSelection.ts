import { causeById } from "../data/causes";
import type { SymptomEntry } from "../types/symptom";

// Mimics are shown separately in the matrix, never as causes of the symptom.
export function symptomCauses(entry: Pick<SymptomEntry, "commonCauseIds" | "importantCauseIds" | "rareButImportantCauseIds">) {
  return causeSelection([
    ...entry.commonCauseIds, ...entry.importantCauseIds, ...entry.rareButImportantCauseIds
  ]).items;
}

export function causeSelection(ids: string[]) {
  const items = ids.flatMap(id => causeById.get(id) ?? []);
  const note = !ids.length ? "Keine Auswahl hinterlegt. Kein Ausschluss."
    : items.length !== ids.length ? "Auswahl unvollständig: Nicht alle Karten sind verfügbar." : null;
  return { items, note };
}
