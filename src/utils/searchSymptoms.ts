import { causeById } from "../data/causes";
import type { SymptomEntry } from "../types/symptom";
import { getCategoryLabel } from "./getCategoryLabel";
import { createSearch } from "./searchIndex";

export const findSymptoms = createSearch<SymptomEntry>(entry => ({
  aliases: entry.synonyms,
  content: [
    entry.kind, entry.shortDescription, ...entry.redFlags, ...entry.suggestedBasicWorkup,
    ...entry.piavCategories.map(getCategoryLabel)
  ],
  related: [
    ...entry.tags,
    ...[...entry.commonCauseIds, ...entry.importantCauseIds, ...entry.rareButImportantCauseIds, ...(entry.mimicCauseIds ?? [])]
      .flatMap(id => {
        const cause = causeById.get(id);
        return cause ? [cause.title, ...(cause.synonyms ?? [])] : [];
      })
  ]
}), 6);

export const searchSymptoms = (entries: SymptomEntry[], query: string) => findSymptoms(entries, query).results;
