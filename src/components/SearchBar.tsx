import { useRef, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import type { SearchSuggestion } from "../utils/searchSuggestions";

interface SearchBarProps {
  label?: string;
  placeholder?: string;
  onFocus?: () => void;
  hideLabel?: boolean;
  busy?: boolean;
  query: string;
  onQueryChange: (query: string) => void;
  onSubmit: (value: string) => void;
  onSuggestionSelect: (suggestion: string) => void;
  resultCount?: number;
  suggestions?: SearchSuggestion[];
}

export function SearchBar({
  label = "Suche",
  placeholder = "Symptom, Befund, Ursache …",
  onFocus,
  hideLabel,
  busy,
  query,
  onQueryChange,
  onSubmit,
  onSuggestionSelect,
  suggestions = [],
  resultCount
}: SearchBarProps) {
  const input = useRef<HTMLInputElement>(null);
  const [editing, setEditing] = useState(false);
  const showSuggestions = editing && query.trim().length > 0 && suggestions.length > 0;

  return (
    <form
      className="block"
      onSubmit={(event) => {
        event.preventDefault();
        setEditing(false);
        // A submission made before hydration already has its value in the input.
        onSubmit(input.current?.value ?? query);
      }}
      role="search"
      aria-label={label}
      aria-busy={busy}
    >
      <div className={hideLabel ? "sr-only" : "mb-1.5 flex items-center justify-between gap-3"}>
        <label className="block text-sm font-semibold text-clinical-ink" htmlFor="cause-search">
          {label}
        </label>
        {typeof resultCount === "number" ? (
          <span role="status" className="shrink-0 text-xs font-semibold text-clinical-muted">
            {resultCount} Treffer
          </span>
        ) : null}
      </div>
      <div className="relative">
        <Search
          aria-hidden="true"
          className="absolute left-3 top-1/2 -translate-y-1/2 text-clinical-muted"
          size={18}
        />
        <input
          className={`h-12 w-full rounded-lg border border-slate-400 bg-white pl-10 text-base text-clinical-ink outline-none transition placeholder:text-clinical-muted focus:border-clinical-accent focus:ring-4 focus:ring-teal-100 ${query ? "pr-24" : "pr-14"}`}
          ref={input}
          id="cause-search"
          onFocus={() => {
            setEditing(true);
            onFocus?.();
          }}
          onChange={(event) => {
            setEditing(true);
            onQueryChange(event.target.value);
          }}
          onKeyDown={event => {
            if (event.key === "Escape") setEditing(false);
          }}
          placeholder={placeholder}
          autoComplete="off"
          autoCorrect="off"
          enterKeyHint="search"
          spellCheck={false}
          type="text"
          value={query}
        />
        <button
          className="absolute right-1 top-1/2 grid h-10 w-11 -translate-y-1/2 place-items-center rounded-md bg-clinical-accent text-white hover:bg-clinical-accentDark"
          aria-label="Suchen"
          title="Suchen"
          type="submit"
        >
          <ArrowRight size={21} aria-hidden />
        </button>
        {query ? (
          <button
            aria-label="Suche löschen"
            className="absolute right-12 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-md text-clinical-muted hover:bg-slate-100"
            title="Suche löschen"
            onClick={() => {
              onQueryChange("");
              input.current?.focus();
            }}
            type="button"
          >
            <X aria-hidden="true" size={18} />
          </button>
        ) : null}
      </div>
      {showSuggestions ? (
        <div role="group" aria-label="Suchvorschläge" className="mt-1.5 flex flex-wrap gap-1.5">
          {suggestions.map((suggestion) => (
            <button
              className="inline-flex min-h-9 min-w-0 max-w-full items-center gap-1.5 rounded-md border border-clinical-line bg-white px-2.5 py-1 text-left text-sm font-medium text-clinical-text hover:border-clinical-accent hover:text-clinical-accent"
              key={`${suggestion.kind}-${suggestion.term}`}
              onClick={() => {
                setEditing(false);
                onSuggestionSelect(suggestion.term);
              }}
              type="button"
            >
              <span className="min-w-0 [overflow-wrap:anywhere]">{suggestion.term}</span>
              <span className="text-xs font-semibold text-clinical-muted">
                {suggestion.kind}
              </span>
            </button>
          ))}
        </div>
      ) : null}
    </form>
  );
}
