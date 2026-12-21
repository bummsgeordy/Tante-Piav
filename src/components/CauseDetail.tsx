import { PodcastLinks } from "./PodcastLinks";
import { ArrowUpRight, CircleCheck, Clock3, ExternalLink } from "lucide-react";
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
    <section className="rounded-lg border border-clinical-line bg-white p-4 shadow-soft sm:p-5">
      <div className="flex flex-col gap-4">
        <div>
          <p className="text-xs font-semibold uppercase text-clinical-accent">
            Kurzüberblick · {getCategoryLabel(cause.category)}
          </p>
          <h2 className="mt-1 text-xl font-bold text-clinical-ink [hyphens:auto] [overflow-wrap:anywhere] sm:text-2xl">{cause.title}</h2>
          <p className="mt-2 max-w-3xl leading-7 text-clinical-muted">
            {cause.shortDescription}
          </p>
        </div>
      </div>

      <dl className="mt-5 grid gap-3 rounded-lg bg-clinical-surface p-4 text-sm sm:grid-cols-3">
        <div>
          <dt className="font-semibold text-clinical-ink">Häufigkeit</dt>
          <dd className="mt-1 text-clinical-muted">{getFrequencyLabel(cause.frequency)}</dd>
        </div>
        <div>
          <dt className="font-semibold text-clinical-ink">Dringlichkeit</dt>
          <dd className="mt-1 text-clinical-muted">{cause.emergencyWhen && "Ohne Warnzeichen: "}{getUrgencyLabel(cause.urgency)}</dd>
        </div>
        <div>
          <dt className="font-semibold text-clinical-ink">Fachgebiete</dt>
          <dd className="mt-1 text-clinical-muted">
            {cause.specialties.map(getSpecialtyLabel).join(", ")}
          </dd>
        </div>
      </dl>
      {cause.emergencyWhen && (
        <p className="mt-2 rounded-md border border-red-100 bg-red-50 p-3 text-sm text-red-900">
          <strong>Notfallkonstellation:</strong> {cause.emergencyWhen}
        </p>
      )}
      <p className="mt-2 text-xs leading-5 text-clinical-muted">
        Häufigkeit und Dringlichkeit sind grobe, kontextabhängige Orientierungen und keine
        patientenbezogene Risikoeinschätzung.
      </p>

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

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <DetailList title="Typische Beispiele" items={cause.examples} />
        <DetailList title="Typische Hinweise" items={cause.typicalClues} />
        <DetailList danger title="Nicht verpassen" items={cause.redFlags} />
        {cause.practicalNotes?.length ? (
          <DetailList title="Praktische Einordnung" items={cause.practicalNotes} />
        ) : null}
      </div>

      {cause.tags.length > 0 && <section className="mt-6">
        <h3 className="text-base font-semibold text-clinical-ink">Tags</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {cause.tags.map((tag) => (
            <span
              className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-clinical-muted"
              key={tag}
            >
              {tag}
            </span>
          ))}
        </div>
      </section>}

      <PodcastLinks kind="cause" id={cause.id} />

      {linkedSymptoms.length > 0 ? (
        <section className="mt-6 rounded-lg border border-clinical-line bg-clinical-surface p-4">
          <h3 className="text-base font-semibold text-clinical-ink">
            Verwandte Symptome & Befunde
          </h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {linkedSymptoms.map((entry) => (
              <SiteLink page="symptoms" symptomId={entry.id}
                className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-clinical-accent"
                key={entry.id}
                onNavigate={() => onSelectSymptom(entry)}
              >
                {entry.title}
              </SiteLink>
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-6 rounded-lg border border-clinical-line bg-clinical-surface p-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-clinical-ink">Quellen und Datenstand</h3>
            <p className="mt-1 text-xs leading-5 text-clinical-muted">
              Version {cause.contentVersion}. Keine individuelle Empfehlung.
            </p>
            {cause.evidenceNotes?.length ? (
              <p className="text-xs leading-5 text-clinical-muted">
                Prüfschwerpunkt: {cause.evidenceNotes.join(" · ")}
              </p>
            ) : null}
          </div>
          <ReviewStatus cause={cause} />
        </div>
        <div className="mt-2 grid gap-2">
          {cause.sources.map((source) => (
            <a
              className="inline-flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-medium text-clinical-accent hover:border-clinical-accent"
              href={source.url}
              key={`${source.title}-${source.url}`}
              rel="noopener noreferrer"
              target="_blank"
            >
              {source.title}
              <ExternalLink aria-hidden="true" size={15} />
            </a>
          ))}
        </div>
      </section>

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

    </section>
  );
}

function ReviewStatus({ cause }: { cause: Cause }) {
  const approval = cause.reviewStatus === "clinician-reviewed" && cause.clinicalReview;
  const date = cause.lastSourceReview
    ? new Intl.DateTimeFormat("de-DE").format(new Date(`${cause.lastSourceReview}T00:00:00`))
    : "nicht dokumentiert";

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-xs font-semibold ${
        approval
          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
          : "border-amber-200 bg-amber-50 text-amber-900"
      }`}
    >
      {approval ? (
        <CircleCheck aria-hidden="true" size={15} />
      ) : (
        <Clock3 aria-hidden="true" size={15} />
      )}
      <span>
        {approval ? `Klinisch geprüft: ${approval.reviewer} (${approval.reviewedAt})` : "Klinische Prüfung ausstehend"} · Quellenprüfung: {date}
      </span>
    </div>
  );
}

function DetailList({
  title,
  items,
  danger = false
}: {
  title: string;
  items: string[];
  danger?: boolean;
}) {
  return (
    <section
      className={`rounded-lg border p-4 ${
        danger ? "border-red-100 bg-red-50" : "border-clinical-line bg-white"
      }`}
    >
      <h3 className={`font-semibold ${danger ? "text-red-900" : "text-clinical-ink"}`}>
        {title}
      </h3>
      <ul className={`mt-2 list-disc space-y-1 pl-5 text-sm leading-6 ${danger ? "text-red-900" : "text-clinical-muted"}`}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
