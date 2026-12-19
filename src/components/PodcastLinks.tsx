import { ChevronRight, ExternalLink, Headphones } from "lucide-react";
import feed from "../data/podcastFeed.json";
import { causeEpisodes, symptomEpisodes } from "../data/podcastLinks";

const byNumber = new Map(feed.map(episode => [episode.number, episode]));

export function PodcastLinks({ kind, id }: {kind: "cause" | "symptom"; id: string}) {
  const links = kind === "cause" ? causeEpisodes : symptomEpisodes;
  const episodes = links[id]?.flatMap(n => byNumber.get(n) ?? []);
  if (!episodes?.length) return null;

  return (
    <details className="mt-3 border-y border-clinical-line text-sm">
      <summary className="podcast-summary flex min-h-11 items-center gap-2 font-semibold text-clinical-accentDark">
        <span><Headphones size={17} aria-hidden /></span>
        Denkfabrik Medizin · {episodes.length} {episodes.length === 1 ? "Folge" : "Folgen"}
        <ChevronRight className="ml-auto" size={16} aria-hidden />
      </summary>
      <p className="text-xs leading-5 text-clinical-muted">
        Thematische Bezüge, auch zu Vergleichsfällen und verworfenen Diagnosen. Keine medizinischen Belege.
      </p>
      <ul className="divide-y divide-clinical-line pb-1">
        {episodes.map(episode => (
          <li key={episode.number}>
            <a className="flex min-h-11 items-center gap-2 py-1 font-semibold text-clinical-accent hover:underline"
              target="_blank" rel="noopener noreferrer" href={episode.url}>
              <span className="shrink-0 tabular-nums">Folge {episode.number}</span>
              <span className="min-w-0 break-words font-normal">{episode.title}</span>
              <ExternalLink size={14} className="ml-auto shrink-0" aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
