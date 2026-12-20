import { normalizeSearchTerm } from "./normalizeSearchTerm";
import { abbreviations } from "./synonymDictionary";

// Normalize once per query, not for each indexed field. Never interpolate user input in a regexp.
export function searchMatcher(term: string) {
  const meaning = abbreviations.get(term);
  // Multiword diagnoses start on a word boundary (ventricular vs supraventricular).
  if (term.includes(" ")) return (text: string) => (" " + text).includes(" " + term);
  if (!meaning && term.length <= 2) return (text: string) => (" " + text + " ").includes(" " + term + " ");
  if (!meaning) return (text: string) => text.includes(term);
  const expanded = normalizeSearchTerm(meaning);
  return (text: string) => {
    const words = " " + text + " ";
    return words.includes(" " + term + " ") || words.includes(" " + expanded + " ");
  };
}
