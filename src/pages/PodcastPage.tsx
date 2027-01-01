import { useEffect, useState } from "react";
import { SiteLink } from "../components/SiteLink";
import { ChevronRight, ExternalLink, Headphones, ListTree, Search, X } from "lucide-react";
import { causeGroups } from "../data/categories";
import { contextNotes, formats, latestEpisode, prompts, reasoningSteps, type Episode } from "../data/podcast";
import { comparisons } from "../data/podcastComparisons";
import { causeById } from "../data/causes";
import type { Cause, CauseCategory } from "../types/medical";
import type { SymptomEntry } from "../types/symptom";
import { findEpisodes, podcastSymptoms } from "../utils/podcastSearch";

interface PodcastProps {
  onSelectCause: (cause: Cause) => void;
  onSelectCategory: (id: CauseCategory) => void;
  onSelectSymptom: (entry: SymptomEntry) => void;
}

const linkStyle = "inline-flex min-h-9 items-center gap-1 text-left text-sm font-semibold text-clinical-accent hover:underline";
const dateFormatter = new Intl.DateTimeFormat("de-DE", { dateStyle: "medium", timeZone: "UTC" });

function focusEpisode(number: number) {
  const row = document.getElementById(`episode-${number}`);
  if (row instanceof HTMLDetailsElement) {
    row.open = true;
    row.querySelector("summary")?.focus({ preventScroll: true });
    row.scrollIntoView({ block: "start" });
  }
}

export default function PodcastPage({ onSelectCategory, onSelectSymptom, onSelectCause, comparison }: PodcastProps & { comparison: string }) {
  const [query, setQuery] = useState(comparison);
  const [format, setFormat] = useState<Episode["format"] | "Alle">("Alle");
  const [synthesis, setSynthesis] = useState(Boolean(comparison));
  const results = findEpisodes(query, format);
  const reset = () => {
    setQuery("");
    setFormat("Alle");
  };
  const openEpisode = (number: number) => {
    if (!results.some(item => item.number === number)) reset();
    setSynthesis(false);
    requestAnimationFrame(() => focusEpisode(number));
  };

  useEffect(() => {
    let frame = 0;
    const showLinkedEpisode = () => {
      cancelAnimationFrame(frame);
      const target = /^#episode-(\d+)$/.exec(window.location.hash);
      if (!target || Number(target[1]) > latestEpisode.number) return;
      setQuery("");
      setFormat("Alle");
      setSynthesis(false);
      frame = requestAnimationFrame(() => focusEpisode(Number(target[1])));
    };
    showLinkedEpisode();
    window.addEventListener("hashchange", showLinkedEpisode);
    return () => {
      window.removeEventListener("hashchange", showLinkedEpisode);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <main className="mx-auto max-w-6xl px-3 py-4 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-bold text-clinical-ink">Denkfabrik Medizin</h1>
        <a className={linkStyle} href="https://denkfabrikmedizin.de/" target="_blank" rel="noopener noreferrer">
          Zum Original <ExternalLink size={15} aria-hidden />
        </a>
      </div>
      <p className="text-sm leading-5 text-clinical-muted">
        Dr. Ingo Krenz und Dr. Andreas Klinge · Stand: {dateFormatter.format(new Date(latestEpisode.date))}
      </p>
      <div className="requires-js mt-4 flex flex-wrap items-center gap-2 border-b border-clinical-line pb-3">
        <div className="flex rounded-md bg-slate-100 p-1" role="group" aria-label="Ansicht">
          {["Folgen", "Gesamtliste"].map((label, index) => {
            const active = synthesis === (index === 1);
            const Icon = index ? ListTree : Headphones;
            return (
              <button type="button" aria-pressed={active} key={label}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded px-3 text-sm font-semibold ${active ? "bg-clinical-ink text-white" : "hover:bg-white"}`}
                onClick={() => setSynthesis(index === 1)}>
                <Icon size={16} aria-hidden />{label}
              </button>
            );
          })}
        </div>
        <div className="relative min-w-0 flex-[1_1_16rem]">
          <Search size={18} className="absolute left-3 top-3 text-clinical-muted" aria-hidden />
          <input aria-label="Folgen durchsuchen" value={query} onChange={event => setQuery(event.target.value)}
            className="h-11 w-full rounded-md border border-clinical-line pl-10 pr-10"
            placeholder="Folge, Symptom, Diagnose …" />
          {query && <button className="absolute right-0 top-0 p-3" aria-label="Suche löschen"
            onClick={() => setQuery("")}><X size={19} aria-hidden /></button>}
        </div>
        <select aria-label="Format" className="h-11 rounded-md border border-clinical-line bg-white px-2 text-sm"
          value={format} onChange={e => setFormat(e.target.value as typeof format)}>
          <option value="Alle">Alle Formate</option>
          {formats.map(value => <option key={value}>{value}</option>)}
        </select>
        <span className="text-sm text-clinical-muted" role="status">{results.length} Treffer</span>
      </div>

      {!results.length ? (
        <div className="py-4">Keine passenden Folgen. <button className={linkStyle} onClick={reset}>Zurücksetzen</button></div>
      ) : synthesis ? (
        <Synthesis results={results} onOpen={openEpisode} />
      ) : (
        <>
          <p className="py-3 text-sm text-clinical-muted">
            <strong>TANTE PIAV:</strong> im Podcast durchgegangen. <strong>Fall:</strong> von mir nachträglich zugeordnet.
            Lernnotizen aus automatischen Transkripten, ohne fachliche Freigabe. Zeitmarken sind Näherungen.
          </p>
          {results.slice().reverse().map(episode => (
            <EpisodeRow key={episode.number} episode={episode} onOpen={openEpisode} onSelectCategory={onSelectCategory}
              onSelectSymptom={onSelectSymptom} onSelectCause={onSelectCause} />
          ))}
        </>
      )}
    </main>
  );
}

function EpisodeRow({ episode, onSelectCategory, onSelectSymptom, onSelectCause, onOpen }: PodcastProps & {
  episode: Episode; onOpen: (number: number) => void;
}) {
  const { followUp } = episode;
  const note = contextNotes[episode.number];
  const groupCount = Object.keys(episode.axes).filter(id => id !== "zusatz").length;
  const hasList = groupCount > 0 || Boolean(episode.axes.zusatz);
  const symptoms = episode.symptoms.flatMap(id => podcastSymptoms.get(id) ?? []);
  const name = episode.number ? `Folge ${episode.number}` : "Trailer";
  return (
    <article className="relative border-b border-clinical-line">
    <details id={`episode-${episode.number}`} className="podcast-anchor">
      <summary className="podcast-summary flex items-start gap-2 py-3 pr-16 hover:bg-clinical-surface sm:gap-3 sm:pr-36">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-clinical-surface font-bold tabular-nums text-clinical-accent">
          {episode.number ? <span><span className="sr-only">Folge </span>{episode.number}</span> : <Headphones size={18} aria-hidden />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-bold text-clinical-ink">{episode.topic}</span>
          <span className="block text-sm text-clinical-muted">
            <strong className="text-clinical-accent">{episode.format}</strong> · {episode.title}
          </span>
          {(symptoms.length > 0 || hasList) && (
            <span className="mt-1 block text-sm text-clinical-muted">
              {symptoms.length > 0 && <span className="block">
                {symptoms.slice(0, 2).map(entry => entry.title).join(", ")}
                {symptoms.length > 2 && ` + ${symptoms.length - 2} weitere`}
              </span>}
              {hasList && <span className="font-semibold">{groupCount} {groupCount === 1 ? "Ursachengruppe" : "Ursachengruppen"}
                {episode.axes.zusatz && " + Zusatzperspektive"}</span>}
            </span>
          )}
        </span>
        <ChevronRight className="shrink-0 text-clinical-muted" size={18} aria-hidden />
      </summary>
      <div className="pb-4 text-sm leading-6 sm:pl-[3.25rem]">
        <div className="flex flex-wrap items-center gap-x-4 text-clinical-muted">
          <span>{dateFormatter.format(new Date(episode.date))} · {episode.duration}</span>
        </div>
        <p className="max-w-3xl">{episode.summary}</p>
        {hasList && (
          <>
            <h2 className="mb-1 mt-3 font-bold">{episode.format === "TANTE PIAV"
              ? "Im Gespräch erwogene Möglichkeiten" : "Redaktionelle Zuordnung zum Schema"}</h2>
            <dl className="divide-y divide-clinical-line rounded-md bg-clinical-surface px-3">
              {causeGroups.map(category => {
                const text = episode.axes[category.id];
                return text ? (
                  <div key={category.id} className="grid items-baseline gap-x-3 py-1 sm:grid-cols-[16rem_minmax(0,1fr)]">
                    <dt><button className={linkStyle} onClick={() => onSelectCategory(category.id)}>
                      {category.title}<ChevronRight aria-hidden size={14} />
                    </button></dt>
                    <dd>{text}</dd>
                  </div>
                ) : null;
              })}
            </dl>
          </>
        )}
        <details className="mt-2 border-l-2 border-clinical-accent bg-teal-50 px-3">
          <summary className="podcast-summary flex min-h-11 items-center gap-2 font-semibold text-clinical-accentDark">
            <ChevronRight size={16} aria-hidden />{hasList ? "Fallauflösung" : "Fazit"} · ca. {episode.at}
          </summary>
          <p className="pb-3">{episode.outcome}</p>
          {followUp && (
            <div className="border-t border-teal-200 pb-3">
              <button type="button" className={linkStyle} onClick={() => onOpen(followUp.number)}>
                Nachtrag in Folge {followUp.number} · ca. {followUp.at} <ChevronRight size={14} aria-hidden />
              </button>
              <p>{followUp.text}</p>
            </div>
          )}
        </details>
        {note && (
          <p className="mt-2"><strong>Redaktioneller Hinweis: </strong>{note.text}{" "}
            <a className="font-semibold text-clinical-accent underline" href={note.url}
              target="_blank" rel="noopener noreferrer">{note.label}</a>
          </p>
        )}
        {symptoms.length > 0 && (
          <div className="mt-2 flex flex-wrap items-center gap-x-4">
            <strong>Symptome & Befunde</strong>
            {symptoms.map(entry => <SiteLink page="symptoms" symptomId={entry.id} key={entry.id} className={linkStyle}
              onNavigate={() => onSelectSymptom(entry)}>{entry.title} <ChevronRight size={14} aria-hidden /></SiteLink>)}
          </div>
        )}
        {episode.causeIds.length > 0 && (
          <details className="mt-1 border-t border-clinical-line">
            <summary className="podcast-summary flex min-h-11 items-center gap-2 font-semibold text-clinical-accentDark">
              <ChevronRight size={16} aria-hidden />Ursachenkarten ({episode.causeIds.length})
            </summary>
            <p className="mb-1 text-xs leading-5 text-clinical-muted">
              Redaktionelle Verknüpfungen, einschließlich Beispielen, verworfenen Alternativen und möglicher Fallauflösung.
            </p>
            <ul className="grid gap-x-4 sm:grid-cols-2">
              {episode.causeIds.map(id => {
                const cause = causeById.get(id);
                return cause && (
                  <li key={id} className="min-w-0 border-t border-clinical-line">
                    <button className={linkStyle + " w-full justify-between py-1"} type="button"
                      aria-haspopup="dialog"
                      onClick={event => {
                        event.currentTarget.focus({ preventScroll: true });
                        onSelectCause(cause);
                      }}>
                      {cause.title}<ChevronRight size={14} className="shrink-0" aria-hidden />
                    </button>
                  </li>
                );
              })}
            </ul>
          </details>
        )}
      </div>
    </details>
    <a className="absolute right-0 top-2 inline-flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-md bg-teal-50 px-1 text-xs font-semibold text-clinical-accent hover:underline sm:flex-row sm:gap-1.5 sm:px-3 sm:text-sm"
      href={episode.url} target="_blank" rel="noopener noreferrer">
      <Headphones size={16} aria-hidden /> Anhören<span className="sr-only">: {name}, {episode.title} (neuer Tab)</span>
      <ExternalLink size={14} className="hidden sm:block" aria-hidden />
    </a>
    </article>
  );
}

function Synthesis({ results, onOpen }: { results: Episode[]; onOpen: (n: number) => void }) {
  const selected = new Map(results.map(item => [item.number, item]));
  const groups = comparisons.map(group => ({
    ...group, cases: group.cases.filter(item => selected.has(item.number))
  })).filter(group => group.cases.length >= 2);
  const steps = reasoningSteps.map(step => ({
    ...step, refs: step.refs.filter(n => selected.has(n))
  })).filter(step => step.refs.length);
  return (
    <div className="grid items-start gap-6 py-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <section>
        <h2 className="text-xl font-bold text-clinical-ink">TANTE PIAV im Vergleich</h2>
        <p className="my-2 text-sm text-clinical-muted">
          Eigene Synthese der Fallfolgen. Die Zahlen stehen für Folgen, nicht für Erkrankungshäufigkeiten.
          Eine leere Kategorie schließt nichts aus.
        </p>
        {causeGroups.map(category => {
          const sources = results.filter(episode => episode.axes[category.id]);
          if (category.id === "zusatz" && !sources.length) return null;
          return (
            <details key={category.id} className="border-b border-clinical-line">
              <summary className="podcast-summary flex items-center gap-2 py-2">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-clinical-ink font-bold text-white">{category.acronym ?? "+"}</span>
                <span className="flex-1"><strong>{category.title}</strong>
                  <span className="block text-sm text-clinical-muted">{category.id === "zusatz" ? category.description : prompts[category.id]}</span>
                </span>
                <span className="text-sm font-bold text-clinical-accent">{sources.length}</span>
                <ChevronRight size={17} aria-hidden />
              </summary>
              {sources.length === 0 && <p className="pb-3 text-sm">Keine Zuordnung in dieser Auswahl.</p>}
              {sources.map(item => (
                <div key={item.number} className="border-t border-clinical-line bg-clinical-surface px-3 pb-2 text-sm">
                  <button className={linkStyle} onClick={() => onOpen(item.number)}>
                    {item.number} · {item.topic} <ChevronRight size={14} aria-hidden />
                  </button>
                  <p>{item.axes[category.id]}</p>
                </div>
              ))}
            </details>
          );
        })}
      </section>
      <section>
        {groups.length > 0 && (
          <div className="mb-5">
            <h2 className="text-xl font-bold text-clinical-ink">Gleicher Anlass, andere Befunde</h2>
            {groups.map(group => (
              <details key={group.title} open={groups.length === 1} className="border-b border-clinical-line text-sm">
                <summary className="podcast-summary flex min-h-11 items-center gap-2 font-semibold">
                  <ChevronRight size={16} aria-hidden />{group.title}
                </summary>
                <p className="mb-2 text-clinical-muted">{group.question}</p>
                {group.cases.map(item => (
                  <div key={item.number} className="mb-3 border-l-2 border-teal-200 pl-3">
                    <button className={linkStyle} onClick={() => onOpen(item.number)}>
                      {item.number} · {item.clue} <ChevronRight size={14} className="shrink-0" aria-hidden />
                    </button>
                    <p>{selected.get(item.number)?.outcome}</p>
                    {selected.get(item.number)?.followUp && <p>{selected.get(item.number)?.followUp?.text}</p>}
                  </div>
                ))}
              </details>
            ))}
          </div>
        )}
        {steps.length > 0 && <h2 className="text-xl font-bold text-clinical-ink">Fragen zum Denkweg</h2>}
        {steps.map(step => (
            <div className="mt-3 border-l-2 border-teal-200 pl-3 text-sm" key={step.title}>
              <h3 className="font-bold">{step.title}</h3>
              <p>{step.text}</p>
              <div className="flex flex-wrap gap-x-3">{step.refs.map(n =>
                <button key={n} className={linkStyle} onClick={() => onOpen(n)}>Folge {n}</button>)}</div>
            </div>
        ))}
      </section>
    </div>
  );
}
