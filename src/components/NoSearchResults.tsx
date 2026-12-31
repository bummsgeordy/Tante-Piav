import { ArrowRight } from "lucide-react";
import type { SearchSuggestion } from "../utils/searchSuggestions";
import { hasNegation } from "../utils/practice";
import { normalizeSearchTerm } from "../utils/normalizeSearchTerm";

interface NoSearchResultsProps {
  query: string;
  alternatives: SearchSuggestion[];
  onSelect: (term: string) => void;
  action?: { label: string; onClick: () => void };
  filtered?: boolean;
  activeFilters?: string;
}

export function NoSearchResults({ query, alternatives, onSelect, action, filtered, activeFilters }: NoSearchResultsProps) {
  const term = query.trim();
  return (
    <div className="py-3 text-sm leading-6">
      <p className="font-semibold text-clinical-ink" role="status">
        {filtered ? "Keine Treffer in dieser Auswahl" : "Keine Treffer"}
        {term && <> für „{term}“</>}.
      </p>
      {activeFilters && <p>Aktive Filter: {activeFilters}.</p>}
      <p className="text-clinical-muted">
        {hasNegation(normalizeSearchTerm(term)) ? "Verneinungen werden nicht als Befund gewertet. Suche nach der tatsächlich vorliegenden Beschwerde."
          : filtered ? "Ändere die Auswahl oder die Filter." : "Versuche einen kürzeren Begriff, eine andere Schreibweise oder ein Synonym."}
        {" "}Ein fehlender Treffer schließt keine Erkrankung aus.
      </p>
      {alternatives.length > 0 && (
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
          <strong>Meintest du …?</strong>
          {alternatives.map(({ term }) => (
            <button type="button" className="min-h-10 rounded-md border border-clinical-line bg-white px-3 text-left font-semibold text-clinical-accentDark hover:bg-teal-50"
              key={term} onClick={() => onSelect(term)}>{term}</button>
          ))}
        </div>
      )}
      {action && (
        <button type="button" className="mt-2 inline-flex min-h-10 items-center gap-1 text-left font-semibold text-clinical-accentDark hover:underline"
          onClick={action.onClick}>{action.label}<ArrowRight aria-hidden="true" size={16} /></button>
      )}
    </div>
  );
}
