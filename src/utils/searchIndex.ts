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
  warnings: string[];
  related: string[];
}

export type MatchLabel = "Verwandt" | "Warnzeichen" | "Quelle";

// Keep indirect matches searchable without presenting them as typical findings.
const indirect = { topic: 7, warning: 9, related: 10, source: 11 } as const;

export function createSearch<T extends Entry>(fields: (entry: T) => Fields) {
  const indexEntry = (entry: T) => {
    const { aliases, topics = [], content, warnings, related } = fields(entry);
    return {
      entry,
      title: normalizeSearchTerm(entry.title),
      aliases: aliases.map(normalizeSearchTerm),
      topics: topics.map(normalizeSearchTerm),
      content: normalizeSearchTerm([...content, ...entry.specialties.map(getSpecialtyLabel)].join(" ")),
      warnings: normalizeSearchTerm(warnings.join(" ")),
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
    const buckets: T[][] = Array.from({ length: indirect.source + 1 }, () => []);
    for (const item of index) {
      const titleMatches = matches(item.title);
      const startsTitle = titleMatches && item.title.startsWith(term);
      const exactAlias = item.aliases.includes(term);
      // Prefer explicit title aliases (Fieber), breaking ties by prefix (Migräne).
      const rank = item.title === term || expanded === item.title ? 0
        : exactAlias && startsTitle ? 1
        : (exactAlias || expanded) && titleMatches ? 2
        : startsTitle ? 3
        : titleMatches ? 4
        : exactAlias ? 5
        : item.aliases.some(matches) ? 6
        : item.topics.includes(term) || (expanded && item.topics.includes(expanded)) ? indirect.topic
        : matches(item.content) ? 8
        : matches(item.warnings) ? indirect.warning
        : item.topics.some(matches) || matches(item.related) ? indirect.related
        : matches(item.sources) ? indirect.source : -1;
      if (rank < 0) continue;
      buckets[rank].push(item.entry);
      if (rank === indirect.topic || rank === indirect.related) labels.set(item.entry, "Verwandt");
      if (rank === indirect.warning) labels.set(item.entry, "Warnzeichen");
      if (rank === indirect.source) labels.set(item.entry, "Quelle");
    }
    return { results: buckets.flat(), labels };
  };
}
