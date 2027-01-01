import { causeById } from "../data/causes";
import { causeGroups } from "../data/categories";
import { episodes, type Episode } from "../data/podcast";
import { comparisons } from "../data/podcastComparisons";
import { symptomEntries } from "../data/symptoms";
import { searchMatcher } from "./searchSynonyms";
import { normalizeSearchTerm } from "./normalizeSearchTerm";

export const podcastSymptoms = new Map(symptomEntries.map(entry => [entry.id, entry]));

const index = episodes.map(episode => ({
  episode,
  text: normalizeSearchTerm([
    episode.title, episode.topic, episode.summary, episode.outcome, episode.followUp?.text, episode.format,
    ...comparisons.flatMap(group => group.cases
      .filter(item => item.number === episode.number)
      .map(item => group.title + " " + item.clue)),
    ...causeGroups.flatMap(category => {
      const mentions = episode.axes[category.id];
      return mentions ? [category.title, mentions] : [];
    }),
    ...episode.causeIds.flatMap(id => {
      const cause = causeById.get(id);
      return cause ? [cause.title, ...(cause.synonyms ?? []), ...cause.tags] : [];
    }),
    ...episode.symptoms.flatMap(id => {
      const entry = podcastSymptoms.get(id);
      return entry ? [entry.title, ...entry.synonyms] : [];
    })
  ].join(" "))
}));

export function findEpisodes(query: string, format: Episode["format"] | "Alle" = "Alle") {
  const number = /^(?:folge\s*|#)?(\d+)$/i.exec(query.trim());
  const matches = normalizeSearchTerm(query).split(" ").filter(Boolean).map(searchMatcher);
  return index.filter(({ episode, text }) =>
    (format === "Alle" || format === episode.format) &&
    (number ? episode.number === Number(number[1]) : matches.every(match => match(text)))
  ).map(row => row.episode);
}
