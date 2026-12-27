import { causes } from "../data/causes";
import { symptomEntries } from "../data/symptoms";
import { normalizeSearchTerm } from "./normalizeSearchTerm";
import { findCauses } from "./searchCauses";
import { getSearchSuggestions } from "./searchSuggestions";
import { exactSymptom, findSymptoms } from "./searchSymptoms";
import { abbreviations } from "./synonymDictionary";

export function startSuggestions(query: string) {
  const term = normalizeSearchTerm(query);
  if (term.length < 2) return [];
  const candidates = [
    ...getSearchSuggestions(query, 4, symptomEntries),
    ...getSearchSuggestions(query, 4, causes)
  ];
  const unique = new Map<string, typeof candidates[number]>();
  for (const item of candidates) {
    const key = normalizeSearchTerm(item.term);
    if (!unique.has(key) || unique.get(key)?.kind === "Suchbegriff") unique.set(key, item);
  }
  return [...unique].sort(([a], [b]) => Number(b === term) - Number(a === term))
    .slice(0, 4).map(([, item]) => item);
}

export function startDestination(query: string) {
  const term = normalizeSearchTerm(query);
  const symptom = exactSymptom(symptomEntries, query);
  if (symptom || !term) return { page: "symptoms", symptomId: symptom?.id ?? null } as const;

  const matches = findCauses(causes, query).results;
  const expanded = normalizeSearchTerm(abbreviations.get(term) ?? "");
  const isCause = matches.some(cause => [cause.title, ...(cause.synonyms ?? []), ...cause.examples]
    .some(name => [term, expanded].includes(normalizeSearchTerm(name))));
  const symptoms = findSymptoms(symptomEntries, query);
  const onlyRelated = symptoms.results.every(entry => symptoms.labels.has(entry));
  const page = isCause || (matches.length && onlyRelated)
    ? "app" : "symptoms";
  return { page, symptomId: null } as const;
}
