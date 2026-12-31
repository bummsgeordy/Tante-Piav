import { symptomById, symptomEntries } from "../data/symptoms";
import type { Cause } from "../types/medical";
import type { SymptomEntry } from "../types/symptom";
import { normalizeSearchTerm } from "./normalizeSearchTerm";

const symptomByLookupTerm = new Map<string, SymptomEntry | null>();
const symptomsByCauseId = new Map<string, SymptomEntry[]>();

symptomEntries.forEach((entry) => {
  [entry.id, entry.title, ...entry.synonyms].forEach((term) => {
    const key = normalizeSearchTerm(term);
    const previous = symptomByLookupTerm.get(key);
    // A broad term can describe several entries. Only explicit IDs disambiguate.
    symptomByLookupTerm.set(key, previous === undefined || previous === entry ? entry : null);
  });

  [...entry.commonCauseIds, ...entry.importantCauseIds, ...entry.rareButImportantCauseIds, ...(entry.mimicCauseIds ?? [])].forEach(
    (causeId) => {
      const current = symptomsByCauseId.get(causeId) ?? [];
      current.push(entry);
      symptomsByCauseId.set(causeId, current);
    }
  );
});

const linkedByCause = new WeakMap<Cause, SymptomEntry[]>();

export const getLinkedSymptomsForCause = (cause: Cause) => {
  const cached = linkedByCause.get(cause);
  if (cached) return cached;
  const linked = new Map<string, SymptomEntry>();

  // Keep the card's explicit order (e.g. chest pain first for ACS) before adding backlinks.
  cause.relatedSymptoms.forEach((term) => {
    const entry = symptomById.get(term) ?? symptomByLookupTerm.get(normalizeSearchTerm(term));
    if (entry) {
      linked.set(entry.id, entry);
    }
  });
  cause.symptomEntryIds?.forEach(id => {
    const entry = symptomById.get(id);
    if (entry) linked.set(entry.id, entry);
  });
  symptomsByCauseId.get(cause.id)?.forEach(entry => linked.set(entry.id, entry));

  const result = Array.from(linked.values());
  linkedByCause.set(cause, result);
  return result;
};
