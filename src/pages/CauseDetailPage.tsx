import { ArrowLeft } from "lucide-react";
import { useEffect, useRef } from "react";
import type { Cause } from "../types/medical";
import type { SymptomEntry } from "../types/symptom";
import { CauseDetail } from "../components/CauseDetail";
import { symptomById } from "../data/symptoms";
import { presentationFor } from "../utils/practice";

interface CauseDetailPageProps {
  symptomId: string | null;
  presentationId?: string;
  onSelectSymptom: (entry: SymptomEntry) => void;
  cause: Cause;
  onClose: () => void;
  onSelectCause: (cause: Cause) => void;
}

export function CauseDetailPage({ cause, onClose, onSelectCause, onSelectSymptom, symptomId, presentationId }: CauseDetailPageProps) {
  const symptom = symptomId ? symptomById.get(symptomId) : undefined;
  const context = presentationFor(symptom, presentationId);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const dialog = dialogRef.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  useEffect(() => {
    backRef.current?.focus({ preventScroll: true });
  }, [cause.id]);

  return (
    <dialog
      aria-labelledby="cause-detail-title"
      className="fixed inset-0 m-0 h-full max-h-full w-full max-w-full overflow-clip bg-transparent p-0 text-clinical-text backdrop:bg-clinical-ink/20 backdrop:backdrop-blur-[2px]"
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
      ref={dialogRef}
    >
      <div className="clinical-detail-panel ml-auto flex h-full w-full max-w-5xl flex-col overflow-hidden border-l border-clinical-line bg-white shadow-2xl">
        <header className="sticky top-0 z-10 flex min-h-16 items-center gap-3 border-b border-clinical-line bg-white/95 px-3 py-2 backdrop-blur sm:px-5">
          <button
            ref={backRef}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md border border-clinical-line bg-white px-3 py-2 text-sm font-semibold text-clinical-ink hover:border-clinical-accent hover:text-clinical-accent"
            onClick={onClose}
            type="button"
          >
            <ArrowLeft aria-hidden="true" size={18} />
            Zurück
          </button>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-clinical-ink" id="cause-detail-title">
              {cause.title}
            </p>
            <p className="text-xs text-clinical-muted">
              {symptom ? [symptom.guide?.topic ?? symptom.title, context?.label].filter(Boolean).join(" · ") : "Detailansicht"}
            </p>
          </div>
        </header>

        <div key={cause.id} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5 lg:px-6">
          <CauseDetail onSelectSymptom={onSelectSymptom} cause={cause} onSelectCause={onSelectCause} />
        </div>
      </div>
    </dialog>
  );
}
