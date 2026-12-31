interface SearchContextBarProps {
  hasRail: boolean;
  symptom?: string;
  presentation?: string;
  onEdit?: () => void;
  activeFilters: string[];
  query: string;
  resultCount: number;
  totalCount: number;
  onClear: () => void;
}

export function SearchContextBar({
  hasRail,
  symptom,
  presentation,
  onEdit,
  activeFilters,
  query,
  resultCount,
  totalCount,
  onClear
}: SearchContextBarProps) {
  if (!symptom && !query.trim() && !activeFilters.length) {
    return null;
  }

  const selection = [
    query.trim() ? `Suche: ${query.trim()}` : null,
    presentation,
    symptom
  ].filter(Boolean).join(" · ");
  const context = [selection, ...activeFilters].filter(Boolean).join(" · ");
  const count = resultCount === totalCount
    ? `${resultCount} ${resultCount === 1 ? "Ursache" : "Ursachen"}`
    : `${resultCount} von ${totalCount} Ursachen`;
  const clearLabel = symptom ? "Alle Ursachen"
    : query.trim() ? (activeFilters.length ? "Suche und Filter löschen" : "Suche löschen") : "Filter löschen";

  return (
    <div className={`sticky z-10 mb-2 rounded-lg border border-clinical-line bg-white px-3 py-2 text-sm shadow-sm ${hasRail
      ? "top-[calc(var(--app-header-height)+3.75rem)] lg:top-[calc(var(--app-header-height)+0.75rem)]"
      : "top-[calc(var(--app-header-height)+0.75rem)]"}`}>
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0 font-semibold text-clinical-ink">
          {onEdit ? <button type="button" onClick={onEdit} aria-label={`Orientierung ändern: ${context}`}
            className="block min-h-9 w-full text-left text-clinical-accentDark underline underline-offset-2">
            <span className="line-clamp-2 sm:hidden" title={context}>{selection}</span>
            <span className="hidden sm:line-clamp-2" title={context}>{context}</span>
          </button> : <span className="line-clamp-2" title={context}>{context}</span>}
          <span className="text-xs font-medium text-clinical-muted">
            {onEdit && activeFilters.length > 0 ? <>
              <span className="max-sm:sr-only">{count}</span>
              <span className="whitespace-nowrap sm:hidden" aria-hidden>{resultCount} / {totalCount} · {activeFilters.length} Filter</span>
            </> : count}
          </span>
        </div>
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
