interface SearchContextBarProps {
  hasRail: boolean;
  symptom?: string;
  activeFilters: string;
  query: string;
  resultCount: number;
  totalCount: number;
  onClear: () => void;
}

export function SearchContextBar({
  hasRail,
  symptom,
  activeFilters,
  query,
  resultCount,
  totalCount,
  onClear
}: SearchContextBarProps) {
  if (!symptom && !query.trim() && !activeFilters) {
    return null;
  }

  const context = [
    symptom,
    query.trim() ? `Suche: ${query.trim()}` : null,
    activeFilters
  ].filter(Boolean).join(" · ");
  const count = resultCount === totalCount
    ? `${resultCount} ${resultCount === 1 ? "Ursache" : "Ursachen"}`
    : `${resultCount} von ${totalCount} Ursachen`;
  const clearLabel = symptom ? "Alle Ursachen"
    : query.trim() ? (activeFilters ? "Suche und Filter löschen" : "Suche löschen") : "Filter löschen";

  return (
    <div className={`sticky z-10 mb-2 rounded-lg border border-clinical-line bg-white px-3 py-2 text-sm shadow-sm ${hasRail
      ? "top-[calc(var(--app-header-height)+3.75rem)] lg:top-[calc(var(--app-header-height)+0.75rem)]"
      : "top-[calc(var(--app-header-height)+0.75rem)]"}`}>
      <div className="flex items-center justify-between gap-2">
        <p className="min-w-0 font-semibold text-clinical-ink">
          <span className="line-clamp-2" title={context}>{context}</span>
          <span className="text-xs font-medium text-clinical-muted">{count}</span>
        </p>
        <button
          className="min-h-10 max-w-28 shrink-0 rounded-md border border-clinical-line px-2.5 py-1 text-xs font-bold text-clinical-text hover:border-clinical-accent hover:text-clinical-accent sm:max-w-none"
          onClick={onClear}
          type="button"
        >
          {clearLabel}
        </button>
      </div>
    </div>
  );
}
