import type { SymptomEntry } from "../types/symptom";
import { normalizeSearchTerm } from "./normalizeSearchTerm";

export function presentationFor(entry?: SymptomEntry, id?: string) {
  return entry?.guide?.presentations.find(item => item.id === id);
}

export function presentationQueries(entry: SymptomEntry) {
  if (!entry.guide) return [];
  return [...(entry.guide.neutralQueries ?? []), ...entry.guide.presentations.flatMap(item => item.queries)];
}

export function causeQueries(entry: SymptomEntry, causeId: string) {
  if (!entry.guide) return [];
  return [...(entry.guide.neutralQueries ?? []), ...entry.guide.presentations.flatMap(item => item.causeIds.includes(causeId) ? item.queries : [])];
}

// Never infer a particular course from fragments, similar terms or symptoms
// mentioned alongside other complaints. Only curated whole phrases select it.
export function matchPresentation(entry: SymptomEntry, query: string) {
  const term = normalizeSearchTerm(query);
  if (!term) return;
  const matches = entry.guide?.presentations.filter(item =>
    item.queries.some(q => normalizeSearchTerm(q) === term)
  );
  return matches?.length === 1 ? matches[0].id : undefined;
}

export function hasNegation(term: string) {
  return /(?:^| )(?:kein(?:e|em|en|er|es)?|nicht|nie|ohne|verneint|weder|ausgeschlossen)(?: |$)/.test(term);
}
