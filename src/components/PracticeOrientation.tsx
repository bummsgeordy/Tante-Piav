import { ArrowRight, TriangleAlert } from "lucide-react";
import { symptomById } from "../data/symptoms";
import type { Cause } from "../types/medical";
import type { SymptomEntry } from "../types/symptom";
import { causeSelection } from "../utils/causeSelection";
import { matchPresentation, presentationFor } from "../utils/practice";
import { SiteLink } from "./SiteLink";

export interface PracticeSelection {
  presentationId?: string;
  onPresentationChange: (symptomId: string, presentationId?: string) => void;
  onSelectSymptom: (entry: SymptomEntry, presentationId?: string) => void;
}

interface OrientationProps extends PracticeSelection {
  entry: SymptomEntry;
  onSelectCause: (cause: Cause) => void;
  compact?: boolean;
}

export function PracticeChoices({ matches, query, onChoose }: {
  matches: SymptomEntry[];
  query: string;
  onChoose: PracticeSelection["onSelectSymptom"];
}) {
  if (matches.length < 2) return null;
  return (
    <div className="flex flex-wrap items-center gap-x-4 text-sm">
      <strong>Welcher Verlauf passt?</strong>
      {matches.map(entry => (
        <button key={entry.id} type="button" className="min-h-11 text-left font-semibold text-clinical-accentDark underline underline-offset-2"
          onClick={() => onChoose(entry, matchPresentation(entry, query))}>{entry.guide?.topic ?? entry.title}</button>
      ))}
    </div>
  );
}

function WarningSigns({ entry }: { entry: SymptomEntry }) {
  return (
    <aside aria-label="Warnzeichen" className="rounded-md border-l-4 border-red-300 bg-red-50 px-3 py-2 text-sm leading-5 text-red-950 lg:col-start-2 lg:row-start-1 lg:row-span-2">
      <h2 className="mb-1 flex items-center gap-1.5 font-bold text-red-900">
        <TriangleAlert size={16} aria-hidden />Warnzeichen
      </h2>
      {entry.guide ? <ul className="space-y-1">{entry.redFlags.map(flag => <li key={flag}>{flag}</li>)}</ul>
        : <p>{entry.redFlags.join(" · ")}</p>}
    </aside>
  );
}

export function PracticeOrientation({
  entry, presentationId, onPresentationChange, onSelectCause, onSelectSymptom, compact
}: OrientationProps) {
  const { guide } = entry;
  const active = presentationFor(entry, presentationId);
  const related = active?.relatedSymptomId ? symptomById.get(active.relatedSymptomId) : undefined;
  if (compact && !guide) return <WarningSigns entry={entry} />;
  if (compact && guide) {
    return (
      <div className="grid grid-cols-1 items-start gap-2 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="min-w-0 text-sm">
          <label className="block font-semibold text-clinical-ink">
            {guide.question}
            <select className="mt-1 block min-h-11 w-full rounded-md border border-slate-400 bg-white px-2 text-base"
              value={active?.id ?? ""} onChange={event => onPresentationChange(entry.id, event.target.value || undefined)}>
              <option value="">Unklar</option>
              {guide.presentations.map(item => <option value={item.id} key={item.id}>{item.label}</option>)}
            </select>
          </label>
          <div aria-live="polite" className="mt-2 leading-5">
            {active ? active.reasoning : entry.shortDescription}
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-x-3">
            <SiteLink page="symptoms" symptomId={entry.id} onNavigate={() => onSelectSymptom(entry, active?.id)}
              className="inline-flex min-h-11 items-center gap-1 font-semibold text-clinical-accentDark underline underline-offset-2">
              Einordnung und Quellen <ArrowRight size={15} aria-hidden />
            </SiteLink>
            <span className="text-xs leading-5 text-clinical-muted">{active ? "Die Auswahl markiert Beispiele, sie filtert nicht." : "Die Liste zum Symptom ist nicht vollständig."}</span>
          </div>
        </div>
        <WarningSigns entry={entry} />
      </div>
    );
  }
  const selection = active && causeSelection(active.causeIds);

  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-3 lg:grid-cols-[minmax(0,1.45fr)_minmax(300px,1fr)]">
      {guide && <fieldset className="requires-js min-w-0">
        <legend className="mb-1.5 text-base font-bold text-clinical-ink">{guide.question}</legend>
        <div className="grid grid-cols-2 gap-1 sm:flex sm:flex-wrap">
          {[...guide.presentations, { id: undefined, label: "Unklar" }].map(({ id, label }) => {
            const selected = id === active?.id;
            return (
              <button type="button" key={id ?? "unknown"} aria-pressed={selected}
                className={`inline-flex min-h-11 items-center justify-center rounded-md border px-1.5 py-1 text-center text-sm font-semibold leading-4 sm:px-2.5 ${selected
                  ? "border-clinical-accentDark bg-clinical-accentDark text-white underline underline-offset-4"
                  : "border-clinical-line bg-white text-clinical-accentDark hover:bg-teal-50"}`}
                onClick={() => onPresentationChange(entry.id, id)}>
                {label}
              </button>
            );
          })}
        </div>
      </fieldset>}
      <WarningSigns entry={entry} />
      <div className="min-w-0 text-sm leading-5 text-clinical-text lg:col-start-1">
        <div aria-live="polite" aria-atomic="true">
          {active ? <>
            <p>{active.reasoning}</p>
            <p className="mt-1.5"><strong>Einordnen: </strong>{active.next}</p>
          </> : <p>{entry.shortDescription}</p>}
        </div>
        {selection && <div className="mt-1.5">
          <p className="text-xs font-semibold text-clinical-muted">Beispiele zur Frage · kein Ausschluss anderer Ursachen</p>
          {selection.note && <p>{selection.note}</p>}
          <div className="flex flex-wrap gap-x-3">
            {selection.items.map(cause =>
              <button key={cause.id} type="button" aria-haspopup="dialog"
                className="min-h-11 py-1 text-left font-semibold text-clinical-accentDark underline decoration-teal-600/50 underline-offset-4 hover:decoration-current"
                onClick={event => {
                  event.currentTarget.focus({ preventScroll: true });
                  onSelectCause(cause);
                }}>{cause.title}</button>)}
          </div>
        </div>}
        {related && <SiteLink page="symptoms" symptomId={related.id} onNavigate={() => onSelectSymptom(related, active?.relatedPresentationId)}
          className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-clinical-accentDark hover:underline">
          <ArrowRight size={16} aria-hidden className="shrink-0" />Auch prüfen: {related.title}
        </SiteLink>}
        {guide && <div className="only-static">
          <h2 className="mt-2 font-semibold">{guide.question}</h2>
          {guide.presentations.map(item => <details key={item.id}>
            <summary className="cursor-pointer py-2 font-semibold text-clinical-accentDark">{item.label}</summary>
            <p>{item.reasoning}</p><p>{item.next}</p>
            <p>Beispiele: {causeSelection(item.causeIds).items.map(cause => cause.title).join(" · ")}</p>
          </details>)}
        </div>}
      </div>
    </div>
  );
}
