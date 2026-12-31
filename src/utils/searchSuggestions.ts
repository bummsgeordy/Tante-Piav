import Fuse from "fuse.js";
import { causes, causeById } from "../data/causes";
import type { Cause } from "../types/medical";
import type { SymptomEntry, SymptomKind } from "../types/symptom";
import { getCategoryLabel, getSpecialtyLabel } from "./getCategoryLabel";
import { getLinkedSymptomsForCause } from "./getLinkedSymptomsForCause";
import { canonicalTerm, normalizeSearchTerm, searchSpelling } from "./normalizeSearchTerm";
import { abbreviations } from "./synonymDictionary";
import { searchMatcher } from "./searchSynonyms";
import { findSymptoms } from "./searchSymptoms";
import { findCauses } from "./searchCauses";
import { causeQueries, hasNegation, presentationQueries } from "./practice";

export type SearchSuggestionKind =
  | "Ursache" | "Symptom" | "Befund" | "Labor" | "Syndrom" | "Vitalparameter"
  | "Kategorie" | "Fachgebiet" | "Suchbegriff";

export interface SearchSuggestion {
  term: string;
  kind: SearchSuggestionKind;
}

interface Candidate extends SearchSuggestion {
  normalized: string;
  spelling: string;
  priority: number;
}

const kindLabels: Record<SymptomKind, SearchSuggestionKind> = {
  symptom: "Symptom", befund: "Befund", labor: "Labor", syndrom: "Syndrom", vitalparameter: "Vitalparameter"
};

type Scope = Cause[] | SymptomEntry[];
const isSymptomScope = (scope: Scope): scope is SymptomEntry[] => scope.length > 0 && "kind" in scope[0];

function buildIndex(scope: Scope) {
  const index = new Map<string, Candidate>();
  const verified = new Map<string, boolean>();
  const add = (value: string, kind: SearchSuggestionKind, priority: number, direct = false) => {
    const spelling = searchSpelling(value);
    const previous = index.get(spelling);
    const normalized = previous?.normalized ?? canonicalTerm(spelling);
    if (!normalized || (normalized.length < 3 && !abbreviations.has(normalized))) return;
    if (direct) verified.set(normalized, true);
    if (previous && previous.priority <= priority) return;
    index.set(spelling, { term: value.trim(), kind, normalized, spelling, priority });
  };
  const addCause = (cause: Cause, direct: boolean) => {
    add(cause.title, "Ursache", direct ? 0 : 2, direct);
    cause.synonyms?.forEach(name => add(name, "Ursache", direct ? 1 : 3, direct));
    cause.searchBoostTerms?.forEach(term => add(term, "Suchbegriff", 4, direct));
  };
  const addSymptom = (entry: SymptomEntry, direct: boolean) => {
    const label = kindLabels[entry.kind];
    add(entry.title, label, direct ? 0 : 2, direct);
    entry.synonyms.forEach(term => add(term, label, direct ? 1 : 3, direct));
  };

  const linked = new Set<SymptomEntry>();
  for (const card of scope) {
    if (card.reviewStatus === "draft") continue;
    card.specialties.forEach(id => add(getSpecialtyLabel(id), "Fachgebiet", 5));
    card.tags.forEach(term => add(term, "Suchbegriff", 5, true));
    if ("kind" in card) {
      addSymptom(card, true);
      presentationQueries(card).forEach(term => add(term, kindLabels[card.kind], 3, true));
      card.piavCategories.forEach(id => add(getCategoryLabel(id), "Kategorie", 4));
      for (const id of [...card.commonCauseIds, ...card.importantCauseIds, ...card.rareButImportantCauseIds, ...(card.mimicCauseIds ?? [])]) {
        const cause = causeById.get(id);
        if (cause) addCause(cause, false);
      }
    } else {
      addCause(card, true);
      add(getCategoryLabel(card.category), "Kategorie", 4);
      getLinkedSymptomsForCause(card).forEach(entry => {
        if (!linked.has(entry)) {
          addSymptom(entry, false);
          linked.add(entry);
        }
        causeQueries(entry, card.id).forEach(term => add(term, kindLabels[entry.kind], 3, true));
      });
    }
  }

  const terms = [...index.values()];
  let fuzzy: Fuse<Candidate> | undefined;
  // Titles, explicit aliases and practice queries come directly from this scope.
  // Check indirect terms (e.g. backlinks) against the full matcher only on demand.
  const hasHit = ({ term, normalized }: Candidate) => {
    if (!verified.has(normalized)) {
      const match = isSymptomScope(scope) ? findSymptoms(scope, term) : findCauses(scope, term);
      verified.set(normalized, match.results.length > 0);
    }
    return verified.get(normalized);
  };
  const similar = (query: string) => {
    fuzzy ??= new Fuse(terms, { keys: ["normalized", "spelling"], threshold: 0.22, ignoreLocation: true });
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
  const seen = new Set<string>();
  for (const candidate of candidates) {
    if (suggestions.length >= limit) break;
    if (seen.has(candidate.normalized)) continue;
    seen.add(candidate.normalized);
    if (hasHit(candidate)) suggestions.push({ term: candidate.term, kind: candidate.kind });
  }
  return suggestions;
}

export function getSearchSuggestions(query: string, limit = 8, scope: Scope = causes) {
  const spelling = searchSpelling(query);
  const normalized = canonicalTerm(spelling);
  if (!normalized || !scope.length) return [];
  const matches = searchMatcher(normalized);
  const meaning = abbreviations.get(normalized);
  const terms = getIndex(scope).terms.filter(item =>
    matches(item.normalized) || (!meaning && (item.spelling.startsWith(spelling) || item.normalized.startsWith(normalized)))
  );
  if (meaning && !terms.some(item => item.term === meaning)) {
    terms.push({ term: meaning, kind: "Suchbegriff", normalized: normalizeSearchTerm(meaning), spelling: searchSpelling(meaning), priority: 0 });
  }
  terms.sort((a, b) =>
    Number(b.term === meaning) - Number(a.term === meaning) ||
    Number(b.spelling === spelling) - Number(a.spelling === spelling) ||
    Number(b.normalized === normalized) - Number(a.normalized === normalized) ||
    Number(b.spelling.startsWith(spelling)) - Number(a.spelling.startsWith(spelling)) ||
    Number(b.normalized.startsWith(normalized)) - Number(a.normalized.startsWith(normalized)) ||
    a.priority - b.priority || a.term.length - b.term.length || a.term.localeCompare(b.term, "de")
  );
  return takeVerified(scope, terms, limit);
}

// A question or a typo is a prompt for clarification, not a medical equivalence.
export function getAlternatives(query: string, scope: Scope) {
  const normalized = normalizeSearchTerm(query);
  if (normalized.length < 4 || !scope.length || hasNegation(normalized)) return [];
  const { terms, similar } = getIndex(scope);
  const sentence = " " + normalized + " ";
  const phrases = terms.filter(({ normalized: term }) =>
    (term.length >= 4 || abbreviations.has(term)) && sentence.includes(" " + term + " ")
  ).sort((a, b) => b.normalized.length - a.normalized.length || a.priority - b.priority);
  const candidates = phrases.filter((term, i) =>
    !phrases.slice(0, i).some(other => other.normalized.includes(term.normalized))
  );
  if (!candidates.length && !normalized.includes(" ")) {
    const spelling = searchSpelling(query);
    candidates.push(...terms.filter(item => item.spelling.startsWith(spelling) && !item.spelling.includes(" "))
      .sort((a, b) => a.priority - b.priority || a.term.length - b.term.length));
  }
  // A shared adjective ("plötzlicher …") is not a plausible correction for a
  // whole medical question. Reserve typo suggestions for comparable single words.
  if (!candidates.length && !normalized.includes(" ") && normalized.length >= 5 && normalized.length <= 48) {
    candidates.push(...similar(normalized).filter(item =>
      !item.normalized.includes(" ") && Math.abs(item.normalized.length - normalized.length) <= 2
    ));
  }
  return takeVerified(scope, candidates, 3);
}
