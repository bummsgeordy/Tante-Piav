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
  topics?: string[];
  content: string[];
  related: string[];
}

export type MatchLabel = "Verwandt" | "Quelle";

export function createSearch<T extends Entry>(fields: (entry: T) => Fields) {
  const indexEntry = (entry: T) => {
    const { aliases, topics = [], content, related } = fields(entry);
    return {
      entry,
      title: normalizeSearchTerm(entry.title),
      aliases: aliases.map(normalizeSearchTerm),
      topics: topics.map(normalizeSearchTerm),
      content: normalizeSearchTerm([...content, ...entry.specialties.map(getSpecialtyLabel)].join(" ")),
      related: normalizeSearchTerm(related.join(" ")),
      sources: normalizeSearchTerm(entry.sources.flatMap(s => [s.title, s.type, s.url]).join(" "))
    };
  };
  type Item = ReturnType<typeof indexEntry>;
  const cache = new WeakMap<T[], Item[]>();

  return (entries: T[], query: string) => {
    const labels = new Map<T, MatchLabel>();
    const term = normalizeSearchTerm(query);
    if (!term) return { results: query.trim() ? [] : entries.filter(e => e.reviewStatus !== "draft"), labels };
    let index = cache.get(entries);
    if (!index) {
      index = entries.filter(e => e.reviewStatus !== "draft").map(indexEntry);
      cache.set(entries, index);
    }
    const matches = searchMatcher(term);
    const expanded = normalizeSearchTerm(abbreviations.get(term) ?? "");
    const buckets: T[][] = Array.from({ length: 10 }, () => []);
    for (const item of index) {
      const rank = item.title === term || expanded === item.title ? 0
        : item.title.startsWith(term) && matches(item.title) ? 1
        : (item.aliases.includes(term) || !!expanded) && matches(item.title) ? 2
        : matches(item.title) ? 3
        : item.aliases.includes(term) ? 4
        : item.aliases.some(matches) ? 5
        : item.topics.includes(term) ? 6
        : matches(item.content) ? 7
        : item.topics.some(matches) || matches(item.related) ? 8
        : matches(item.sources) ? 9 : -1;
      if (rank < 0) continue;
      buckets[rank].push(item.entry);
      if (rank === 6 || rank === 8) labels.set(item.entry, "Verwandt");
      if (rank === 9) labels.set(item.entry, "Quelle");
    }
    return { results: buckets.flat(), labels };
  };
}
