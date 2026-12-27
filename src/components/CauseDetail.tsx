import { PodcastLinks } from "./PodcastLinks";
import { ArrowUpRight } from "lucide-react";
import { Sources } from "./Sources";
import { likelihoodLinks } from "../data/likelihoodLinks";
import { causeById } from "../data/causes";
import type { Cause } from "../types/medical";
import type { SymptomEntry } from "../types/symptom";
import { SiteLink } from "./SiteLink";
import {
  getCategoryLabel,
  getFrequencyLabel,
  getSpecialtyLabel,
  getUrgencyLabel
} from "../utils/getCategoryLabel";
import { getLinkedSymptomsForCause } from "../utils/getLinkedSymptomsForCause";


interface CauseDetailProps {
  onSelectSymptom: (entry: SymptomEntry) => void;
  cause: Cause;
  onSelectCause: (cause: Cause) => void;
}

export function CauseDetail({ cause, onSelectCause, onSelectSymptom }: CauseDetailProps) {
  const related = (cause.relatedCauses ?? [])
    .map((id) => causeById.get(id))
    .filter((item): item is Cause => Boolean(item));
  const linkedSymptoms = getLinkedSymptomsForCause(cause);
  const topics = likelihoodLinks(cause.id);

  return (
    <section>
      <p className="text-xs font-semibold uppercase text-clinical-accent">{getCategoryLabel(cause.category)}</p>
      <h2 className="mt-1 text-xl font-bold text-clinical-ink [hyphens:auto] sm:text-2xl">{cause.title}</h2>
      <p className="mt-1 max-w-3xl leading-6">{cause.shortDescription}</p>

      <section className="mt-3 rounded-md border border-red-100 bg-red-50 px-3 py-2 text-sm leading-6 text-red-900">
        <h3 className="font-bold">{cause.urgency === "notfall" ? "Notfall · sofort abklären" : "Nicht verpassen"}</h3>
        {cause.emergencyWhen && <p><strong>Notfallkonstellation:</strong> {cause.emergencyWhen}</p>}
        <p>{cause.redFlags.join(" · ")}</p>
      </section>
      <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm leading-6 text-clinical-text">
        <div>
          <dt className="inline font-semibold">Häufigkeit: </dt>
          <dd className="inline">{getFrequencyLabel(cause.frequency)}</dd>
        </div>
        <div>
          <dt className="inline font-semibold">Dringlichkeit{cause.emergencyWhen ? " ohne Warnzeichen" : ""}: </dt>
          <dd className="inline">{getUrgencyLabel(cause.urgency)}</dd>
        </div>
        <div>
          <dt className="inline font-semibold">Fachgebiete: </dt>
          <dd className="inline">{cause.specialties.map(getSpecialtyLabel).join(", ")}</dd>
        </div>
      </dl>
      <p className="mt-1 text-xs leading-5 text-clinical-muted">
        Kontextabhängige Orientierung, keine individuelle Risikoeinschätzung.
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <DetailList title="Typische Hinweise" items={cause.typicalClues} />
        <DetailList title="Beispiele" items={cause.examples} />
      </div>
      {cause.practicalNotes?.length ? (
        <div className="mt-4"><DetailList title="Praktische Einordnung" items={cause.practicalNotes} /></div>
      ) : null}
      {topics.length > 0 && (
        <section className="mt-5 border-y border-clinical-line py-3" aria-label="Passende Themen in LikelihoodMD">
          <h3 className="flex items-center gap-2 font-semibold text-clinical-ink">
            <img src={import.meta.env.BASE_URL + "likelihood.svg"} alt="" width="22" height="22" />
            Verdacht prüfen mit LikelihoodMD
          </h3>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {topics.map(({ href, kind, label }) => (
              <li key={href} className="min-w-0 only:col-span-full">
                <a className="flex h-full items-center justify-between gap-2 rounded-md bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-800 hover:bg-blue-100 focus-visible:outline-blue-800"
                  href={href} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">
                  <span className="min-w-0 [overflow-wrap:anywhere]">
                    <span className="block text-xs font-medium text-clinical-muted">
                      {kind === "untersuchung" ? "Körperliche Untersuchung" : "Diagnostische Tests"}
                    </span>
                    {label}
                    <span className="sr-only"> (öffnet in neuem Tab)</span>
                  </span>
                  <ArrowUpRight size={18} className="shrink-0" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <PodcastLinks kind="cause" id={cause.id} />

      {linkedSymptoms.length > 0 ? (
        <section className="mt-6 rounded-lg border border-clinical-line bg-clinical-surface p-4">
          <h3 className="text-base font-semibold text-clinical-ink">
            Verwandte Symptome & Befunde
          </h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {linkedSymptoms.map((entry) => (
              <SiteLink page="symptoms" symptomId={entry.id}
                  className="inline-flex min-h-9 items-center rounded-md bg-white px-2.5 py-1 text-sm font-semibold text-clinical-accentDark hover:underline"
                key={entry.id}
                onNavigate={() => onSelectSymptom(entry)}
              >
                {entry.title}
              </SiteLink>
            ))}
          </div>
        </section>
      ) : null}

      {related.length > 0 ? (
        <section className="mt-6">
          <h3 className="text-base font-semibold text-clinical-ink">Verwandte Ursachen</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {related.map((item) => (
              <button
                className="rounded-md border border-clinical-line px-3 py-2 text-sm font-medium text-clinical-text hover:border-clinical-accent hover:text-clinical-accent"
                key={item.id}
                onClick={() => onSelectCause(item)}
                type="button"
              >
                {item.title}
              </button>
            ))}
          </div>
        </section>
      ) : null}

      <Sources entry={cause} />
    </section>
  );
}

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h3 className="font-semibold text-clinical-ink">{title}</h3>
      <ul className="mt-1 list-disc pl-5 text-sm leading-6 text-clinical-text">
        {items.map(item => <li key={item}>{item}</li>)}
      </ul>
    </section>
  );
}
