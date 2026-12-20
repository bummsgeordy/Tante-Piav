import { causeById } from "../data/causes";

export function causeSelection(ids: string[]) {
  const items = ids.flatMap(id => causeById.get(id) ?? []);
  const note = !ids.length ? "Keine Auswahl hinterlegt. Kein Ausschluss."
    : items.length !== ids.length ? "Auswahl unvollständig: Nicht alle Karten sind verfügbar." : null;
  return { items, note };
}
