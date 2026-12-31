import { memo, useMemo } from "react";
import { SiteLink } from "./SiteLink";
import { ChevronRight } from "lucide-react";
import type { Cause } from "../types/medical";
import type { SymptomEntry } from "../types/symptom";
import { getLinkedSymptomsForCause } from "../utils/getLinkedSymptomsForCause";

interface CauseCardProps {
  cause: Cause;
  highlighted?: boolean;
  conditional: boolean;
  matchLabel?: string;
  onSelect: (cause: Cause) => void;
  onSelectSymptom?: (entry: SymptomEntry) => void;
}

function CauseCardComponent({ cause, highlighted, conditional, matchLabel, onSelect, onSelectSymptom }: CauseCardProps) {
  const linkedSymptoms = useMemo(() => getLinkedSymptomsForCause(cause).slice(0, 3), [cause]);

  return (
    <article className={`min-w-0 overflow-hidden rounded-md border bg-white px-2.5 py-2 shadow-sm ${highlighted
      ? "border-clinical-accent" : "border-clinical-line"}`}>
      <div className="flex min-w-0 flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          {(highlighted || matchLabel || conditional) && <p className="flex flex-wrap gap-x-2 text-xs font-semibold leading-4 text-clinical-accentDark">
            {highlighted && <span>Beispiel zur Frage</span>}
            {matchLabel && <span>{matchLabel}</span>}
            {conditional && <span className="text-amber-900">Notfall bei Warnzeichen</span>}
          </p>}
          <h3 className="mt-0.5 break-words text-sm font-bold leading-5 text-clinical-ink sm:text-base">
            {cause.title}
          </h3>
          <p className="mt-1 break-words text-sm leading-5 text-clinical-muted">
            {cause.shortDescription}
          </p>

          {linkedSymptoms.length > 0 ? (
            <div className="mt-1.5 flex min-w-0 flex-wrap items-center gap-1">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-clinical-muted">
                Symptome/Befunde
              </span>
              {linkedSymptoms.map((entry) => (
                <SiteLink page="symptoms" symptomId={entry.id}
                  className="inline-flex min-h-8 items-center rounded-md bg-teal-50 px-2 py-1 text-xs font-semibold text-clinical-accentDark hover:bg-teal-100"
                  key={entry.id}
                  onNavigate={onSelectSymptom && (() => onSelectSymptom(entry))}
                >
                  {entry.title}
                </SiteLink>
              ))}
            </div>
          ) : null}
        </div>

        <button
          className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1 rounded-md border border-clinical-line px-2 py-1 text-sm font-semibold text-clinical-text hover:border-clinical-accent hover:text-clinical-accent sm:mt-0.5"
          aria-label={`Details: ${cause.title}`}
          aria-haspopup="dialog"
          onClick={event => {
            event.currentTarget.focus({ preventScroll: true });
            onSelect(cause);
          }}
          type="button"
        >
          Details
          <ChevronRight aria-hidden="true" size={14} />
        </button>
      </div>
    </article>
  );
}

export const CauseCard = memo(CauseCardComponent);
