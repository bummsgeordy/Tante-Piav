import { canonicalSearchReplacements } from "./synonymDictionary";

export const normalizeSearchTerm = (value: string) => {
  const normalized = value
    .normalize("NFC")
    .toLocaleLowerCase("de-DE")
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’`´]/g, "")
    .replace(/[‐‑‒–—−-]/g, " ")
    .replace(/[+/_,;:()[\]{}]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return normalized.replace(variants, (_, prefix, word) => prefix + canonicalSearchReplacements[word]);
};

// Keys in the dictionary contain only normalized letters, digits and spaces.
const variants = new RegExp(
  "(^|\\s)(" + Object.keys(canonicalSearchReplacements).sort((a,b) => b.length - a.length).join("|") + ")(?=\\s|$)",
  "g"
);
