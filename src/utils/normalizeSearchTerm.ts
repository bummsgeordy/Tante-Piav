import { canonicalSearchReplacements } from "./synonymDictionary";

// Keep the spelling for prefix completion: "Luftn" should suggest "Luftnot",
// even though a submitted "Luftnot" is also searched as "Dyspnoe".
export const searchSpelling = (value: string) => value
  .normalize("NFC")
  .toLowerCase()
  .replace(/ä/g, "ae")
  .replace(/ö/g, "oe")
  .replace(/ü/g, "ue")
  .replace(/ß/g, "ss")
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/['’`´]/g, "")
  .replace(/[^\p{L}\p{N}]+/gu, " ")
  .trim();

export const canonicalTerm = (spelling: string) =>
  spelling.replace(variants, (_, prefix, word) => prefix + canonicalSearchReplacements[word]);

export const normalizeSearchTerm = (value: string) => canonicalTerm(searchSpelling(value));

// Keys in the dictionary contain only normalized letters, digits and spaces.
const variants = new RegExp(
  "(^|\\s)(" + Object.keys(canonicalSearchReplacements).sort((a,b) => b.length - a.length).join("|") + ")(?=\\s|$)",
  "g"
);
