import Fuse from "fuse.js";
import type { SourceLink, Specialty } from "../types/medical";
import { getSpecialtyLabel } from "./getCategoryLabel";
import { normalizeSearchTerm } from "./normalizeSearchTerm";
import { searchMatcher } from "./searchSynonyms";
import { abbreviations } from "./synonymDictionary";

interface Entry {
  title: string;
  specialties: Specialty[];
  sources: SourceLink[];
  reviewStatus?: string;
}

interface Fields {
  aliases: string[];
  content: string[];
  related: string[];
}

export type MatchLabel = "Verwandt" | "Quelle" | "Ähnliche Schreibweise";

export function createSearch<T extends Entry>(fields: (entry: T) => Fields, limit: number) {
  const indexEntry = (entry: T) => {
    const { aliases, content, related } = fields(entry);
    return {
      entry,
      title: normalizeSearchTerm(entry.title),
      aliases: aliases.map(normalizeSearchTerm),
      content: normalizeSearchTerm([...content, ...entry.specialties.map(getSpecialtyLabel)].join(" ")),
      related: normalizeSearchTerm(related.join(" ")),
      sources: normalizeSearchTerm(entry.sources.flatMap(s => [s.title, s.type, s.url]).join(" "))
    };
  };
  type Item = ReturnType<typeof indexEntry>;
  const cache = new WeakMap<T[], { items: Item[]; fuse?: Fuse<Item> }>();

  return (entries: T[], query: string) => {
    const labels = new Map<T, MatchLabel>();
    const term = normalizeSearchTerm(query);
    if (!term) return { results: query.trim() ? [] : entries.filter(e => e.reviewStatus !== "draft"), labels };
    let index = cache.get(entries);
    if (!index) {
      index = { items: entries.filter(e => e.reviewStatus !== "draft").map(indexEntry) };
      cache.set(entries, index);
    }
    const matches = searchMatcher(term);
    const expanded = normalizeSearchTerm(abbreviations.get(term) ?? "");
    const buckets: T[][] = Array.from({ length: 9 }, () => []);
    for (const item of index.items) {
      const rank = item.title === term || expanded === item.title ? 0
        : item.title.startsWith(term) && matches(item.title) ? 1
        : (item.aliases.includes(term) || !!expanded) && matches(item.title) ? 2
        : matches(item.title) ? 3
        : item.aliases.includes(term) ? 4
        : item.aliases.some(matches) ? 5
        : matches(item.content) ? 6
        : matches(item.related) ? 7
        : matches(item.sources) ? 8 : -1;
      if (rank < 0) continue;
      buckets[rank].push(item.entry);
      if (rank === 7) labels.set(item.entry, "Verwandt");
      if (rank === 8) labels.set(item.entry, "Quelle");
    }
    const results = buckets.flat();
    if (!results.length && term.length >= 5 && !abbreviations.has(term)) {
      index.fuse ??= new Fuse(index.items, {
        threshold: 0.22, ignoreLocation: true, keys: ["title", "aliases"]
      });
      for (const { item } of index.fuse.search(term, { limit })) {
        labels.set(item.entry, "Ähnliche Schreibweise");
        results.push(item.entry);
      }
    }
    return { results, labels };
  };
}
