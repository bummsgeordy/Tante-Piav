import { causeById } from "../data/causes";
import type { SymptomEntry } from "../types/symptom";
import { getCategoryLabel } from "./getCategoryLabel";
import { createSearch } from "./searchIndex";
import { normalizeSearchTerm } from "./normalizeSearchTerm";

export const findSymptoms = createSearch<SymptomEntry>(entry => ({
  aliases: entry.synonyms,
  topics: entry.tags,
  content: [
    entry.kind, entry.shortDescription, ...entry.suggestedBasicWorkup,
    ...entry.piavCategories.map(getCategoryLabel)
  ],
  warnings: entry.redFlags,
  related: [
    ...[...entry.commonCauseIds, ...entry.importantCauseIds, ...entry.rareButImportantCauseIds, ...(entry.mimicCauseIds ?? [])]
      .flatMap(id => {
        const cause = causeById.get(id);
        return cause ? [cause.title, ...cause.tags, ...(cause.synonyms ?? []), ...(cause.searchBoostTerms ?? [])] : [];
      })
  ]
}));

export const searchSymptoms = (entries: SymptomEntry[], query: string) => findSymptoms(entries, query).results;

// A single related cause or a match in a source is not an exact symptom.
export function exactSymptom(entries: SymptomEntry[], query: string) {
  const term = normalizeSearchTerm(query);
  if (!term) return;
  const matches = entries.filter(entry => entry.reviewStatus !== "draft" &&
    [entry.title, ...entry.synonyms].some(name => normalizeSearchTerm(name) === term)
  );
  return matches.length === 1 ? matches[0] : undefined;
}
