import type { Cause } from "../types/medical";
import { getLinkedSymptomsForCause } from "./getLinkedSymptomsForCause";
import { getCategoryLabel } from "./getCategoryLabel";
import { createSearch } from "./searchIndex";

export const findCauses = createSearch<Cause>(cause => ({
  aliases: [...(cause.synonyms ?? []), ...cause.tags, ...(cause.searchBoostTerms ?? [])],
  content: [
    getCategoryLabel(cause.category), cause.shortDescription, ...cause.examples,
    ...cause.typicalClues, ...cause.redFlags, cause.emergencyWhen ?? "", ...(cause.practicalNotes ?? [])
  ],
  related: [
    ...cause.relatedSymptoms,
    ...getLinkedSymptomsForCause(cause).flatMap(entry => [entry.title, ...entry.synonyms])
  ]
}), 12);

export const searchCauses = (causes: Cause[], query: string) => findCauses(causes, query).results;
