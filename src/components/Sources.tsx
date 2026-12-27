import { ExternalLink } from "lucide-react";
import type { Cause } from "../types/medical";
import type { SymptomEntry } from "../types/symptom";

export function Sources({ entry }: { entry: Cause | SymptomEntry }) {
  const approval = entry.reviewStatus === "clinician-reviewed" && entry.clinicalReview;
  const date = entry.lastSourceReview?.split("-").reverse().join(".") ?? "nicht dokumentiert";
  return (
    <div className="mt-4 border-t border-clinical-line pt-2">
      <p className="text-xs leading-5 text-clinical-muted">
        Quellenabgleich: {date} · {approval
          ? `Fachprüfung: ${approval.reviewer} (${approval.reviewedAt})`
          : "Klinische Fachprüfung ausstehend"}
      </p>
      <details>
        <summary className="min-h-11 w-fit cursor-pointer py-2.5 text-sm font-semibold text-clinical-accentDark hover:underline">
          Quellen ({entry.sources.length}) und Prüfstand
        </summary>
        <p className="text-xs leading-5 text-clinical-muted">
          Version {entry.contentVersion}
          {entry.evidenceNotes?.length ? ` · Prüfschwerpunkt: ${entry.evidenceNotes.join(" · ")}` : null}
        </p>
        <ul className="mt-2 divide-y divide-clinical-line">
          {entry.sources.map(source => (
            <li key={source.url}>
              <a className="inline-flex min-h-10 items-center gap-2 py-2 text-sm font-medium text-clinical-accentDark underline underline-offset-2"
                href={source.url} rel="noopener noreferrer" target="_blank">
                <span>{source.title}<span className="sr-only"> (öffnet in neuem Tab)</span></span>
                <ExternalLink className="shrink-0" aria-hidden size={15} />
              </a>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
