import { causeById } from "../data/causes";
import type { SymptomEntry } from "../types/symptom";
import { getCategoryLabel } from "./getCategoryLabel";
import { createSearch } from "./searchIndex";
import { normalizeSearchTerm } from "./normalizeSearchTerm";
import { presentationQueries } from "./practice";

export const findSymptoms = createSearch<SymptomEntry>(entry => ({
  aliases: [...entry.synonyms, ...presentationQueries(entry)],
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

const exactNames = new WeakMap<SymptomEntry, Set<string>>();

// A single related cause or a match in a source is not an exact symptom.
export function exactSymptoms(entries: SymptomEntry[], query: string) {
  const term = normalizeSearchTerm(query);
  if (!term) return [];
  return entries.filter(entry => {
    if (entry.reviewStatus === "draft") return false;
    let names = exactNames.get(entry);
    if (!names) {
      names = new Set([entry.title, ...entry.synonyms, ...presentationQueries(entry)].map(normalizeSearchTerm));
      exactNames.set(entry, names);
    }
    return names.has(term);
  });
}

export function exactSymptom(entries: SymptomEntry[], query: string) {
  const matches = exactSymptoms(entries, query);
  return matches.length === 1 ? matches[0] : undefined;
}
