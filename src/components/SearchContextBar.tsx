interface SearchContextBarProps {
  symptom?: string;
  activeFilterCount: number;
  query: string;
  resultCount: number;
  totalCount: number;
  onClear: () => void;
}

export function SearchContextBar({
  symptom,
  activeFilterCount,
  query,
  resultCount,
  totalCount,
  onClear
}: SearchContextBarProps) {
  if (!symptom && !query.trim() && activeFilterCount === 0) {
    return null;
  }

  const parts = [
    symptom,
    query.trim() ? `Suche: ${query.trim()}` : null,
    resultCount === totalCount ? `${resultCount} Ursachen` : `${resultCount} von ${totalCount} Ursachen`,
    activeFilterCount > 0 ? `${activeFilterCount} Filter` : null
  ].filter(Boolean);

  return (
    <div className="sticky top-[calc(var(--app-header-height)+3.5rem)] z-10 mb-2 rounded-lg border border-clinical-line bg-white/95 px-3 py-2 text-sm shadow-sm backdrop-blur lg:top-[calc(var(--app-header-height)+0.75rem)]">
      <div className="flex items-center justify-between gap-2">
        <p className="line-clamp-3 font-semibold text-clinical-ink">{parts.join(" · ")}</p>
        <button
          className="min-h-10 max-w-28 shrink-0 rounded-md border border-clinical-line px-2.5 py-1 text-xs font-bold text-clinical-text hover:border-clinical-accent hover:text-clinical-accent sm:max-w-none"
          onClick={onClear}
          type="button"
        >
          {symptom ? "Alle Ursachen" : "Suche und Filter löschen"}
        </button>
      </div>
    </div>
  );
}
