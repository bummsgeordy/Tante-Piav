import Fuse from "fuse.js";
import { causes, causeById } from "../data/causes";
import type { Cause } from "../types/medical";
import type { SymptomEntry, SymptomKind } from "../types/symptom";
import { getCategoryLabel, getSpecialtyLabel } from "./getCategoryLabel";
import { getLinkedSymptomsForCause } from "./getLinkedSymptomsForCause";
import { normalizeSearchTerm } from "./normalizeSearchTerm";
import { abbreviations } from "./synonymDictionary";
import { searchMatcher } from "./searchSynonyms";
import { findSymptoms } from "./searchSymptoms";
import { findCauses } from "./searchCauses";

export type SearchSuggestionKind =
  | "Ursache" | "Symptom" | "Befund" | "Labor" | "Syndrom" | "Vitalparameter"
  | "Kategorie" | "Fachgebiet" | "Suchbegriff";

export interface SearchSuggestion {
  term: string;
  kind: SearchSuggestionKind;
}

interface Candidate extends SearchSuggestion {
  normalized: string;
  priority: number;
}

const kindLabels: Record<SymptomKind, SearchSuggestionKind> = {
  symptom: "Symptom", befund: "Befund", labor: "Labor", syndrom: "Syndrom", vitalparameter: "Vitalparameter"
};

type Scope = Cause[] | SymptomEntry[];
const isSymptomScope = (scope: Scope): scope is SymptomEntry[] => scope.length > 0 && "kind" in scope[0];

function buildIndex(scope: Scope) {
  const index = new Map<string, Candidate>();
  const add = (value: string, kind: SearchSuggestionKind, priority: number) => {
    const normalized = normalizeSearchTerm(value);
    if (!normalized || (normalized.length < 3 && !abbreviations.has(normalized))) return;
    if ((index.get(normalized)?.priority ?? Infinity) <= priority) return;
    index.set(normalized, { term: value.trim(), kind, normalized, priority });
  };
  const addCause = (cause: Cause, priority: number) => {
    add(cause.title, "Ursache", priority);
    cause.synonyms?.forEach(name => add(name, "Ursache", priority + 1));
    cause.searchBoostTerms?.forEach(term => add(term, "Suchbegriff", 4));
  };
  const addSymptom = (entry: SymptomEntry, priority: number) => {
    const label = kindLabels[entry.kind];
    add(entry.title, label, priority);
    entry.synonyms.forEach(term => add(term, label, priority + 1));
  };

  for (const card of scope) {
    if (card.reviewStatus === "draft") continue;
    card.specialties.forEach(id => add(getSpecialtyLabel(id), "Fachgebiet", 5));
    card.tags.forEach(term => add(term, "Suchbegriff", 5));
    if ("kind" in card) {
      addSymptom(card, 0);
      card.piavCategories.forEach(id => add(getCategoryLabel(id), "Kategorie", 4));
      for (const id of [...card.commonCauseIds, ...card.importantCauseIds, ...card.rareButImportantCauseIds, ...(card.mimicCauseIds ?? [])]) {
        const cause = causeById.get(id);
        if (cause) addCause(cause, 2);
      }
    } else {
      addCause(card, 0);
      add(getCategoryLabel(card.category), "Kategorie", 4);
      getLinkedSymptomsForCause(card).forEach(entry => addSymptom(entry, 2));
    }
  }

  const terms = [...index.values()];
  let fuzzy: Fuse<Candidate> | undefined;
  const verified = new Map<string, boolean>();
  // Check only the shortlist, against the same filtered cards as the result list.
  const hasHit = ({ term }: Candidate) => {
    if (!verified.has(term)) {
      const match = isSymptomScope(scope) ? findSymptoms(scope, term) : findCauses(scope, term);
      verified.set(term, match.results.length > 0);
    }
    return verified.get(term);
  };
  const similar = (query: string) => {
    fuzzy ??= new Fuse(terms, { keys: ["normalized"], threshold: 0.22, ignoreLocation: true });
    // Do not suggest medically opposite prefixes as spelling corrections.
    const opposite = query.startsWith("hypo") ? "hyper" : query.startsWith("hyper") ? "hypo" : null;
    return fuzzy.search(query, { limit: 6 }).map(result => result.item)
      .filter(item => !opposite || !item.normalized.includes(opposite));
  };
  return { terms, hasHit, similar };
}

const cache = new WeakMap<Scope, ReturnType<typeof buildIndex>>();
function getIndex(scope: Scope) {
  let index = cache.get(scope);
  if (!index) {
    index = buildIndex(scope);
    cache.set(scope, index);
  }
  return index;
}

function takeVerified(scope: Scope, candidates: Candidate[], limit: number) {
  const { hasHit } = getIndex(scope);
  const suggestions: SearchSuggestion[] = [];
  for (const candidate of candidates) {
    if (suggestions.length >= limit) break;
    if (hasHit(candidate)) suggestions.push({ term: candidate.term, kind: candidate.kind });
  }
  return suggestions;
}

export function getSearchSuggestions(query: string, limit = 8, scope: Scope = causes) {
  const normalized = normalizeSearchTerm(query);
  if (!normalized || !scope.length) return [];
  const matches = searchMatcher(normalized);
  const meaning = abbreviations.get(normalized);
  const terms = getIndex(scope).terms.filter(item =>
    matches(item.normalized) || (!meaning && item.normalized.startsWith(normalized))
  );
  if (meaning && !terms.some(item => item.term === meaning)) {
    terms.push({ term: meaning, kind: "Suchbegriff", normalized: normalizeSearchTerm(meaning), priority: 0 });
  }
  terms.sort((a, b) =>
    Number(b.term === meaning) - Number(a.term === meaning) ||
    Number(b.normalized === normalized) - Number(a.normalized === normalized) ||
    Number(b.normalized.startsWith(normalized)) - Number(a.normalized.startsWith(normalized)) ||
    a.priority - b.priority || a.term.length - b.term.length || a.term.localeCompare(b.term, "de")
  );
  return takeVerified(scope, terms, limit);
}

// A question or a typo is a prompt for clarification, not a medical equivalence.
export function getAlternatives(query: string, scope: Scope) {
  const normalized = normalizeSearchTerm(query);
  if (normalized.length < 4 || !scope.length) return [];
  const { terms, similar } = getIndex(scope);
  const sentence = " " + normalized + " ";
  const phrases = terms.filter(({ normalized: term }) =>
    (term.length >= 4 || abbreviations.has(term)) && sentence.includes(" " + term + " ")
  ).sort((a, b) => b.normalized.length - a.normalized.length || a.priority - b.priority);
  const candidates = phrases.filter((term, i) =>
    !phrases.slice(0, i).some(other => other.normalized.includes(term.normalized))
  );
  if (!candidates.length && normalized.length >= 5 && normalized.length <= 48) {
    candidates.push(...similar(normalized));
  }
  return takeVerified(scope, candidates, 3);
}
