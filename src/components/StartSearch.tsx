import { useDeferredValue, useEffect, useMemo, useState } from "react";
import type { Route } from "../utils/routes";
import { SearchBar } from "./SearchBar";

type Lookup = typeof import("../utils/startSearch");

export function StartSearch({ onSearch }: { onSearch: (route: Route, query: string) => void }) {
  const [query, setQuery] = useState("");
  const [requested, setRequested] = useState(false);
  const [lookup, setLookup] = useState<Lookup | null>();
  const [pending, setPending] = useState<string>();
  const deferred = useDeferredValue(query);

  useEffect(() => {
    if (requested) void import("../utils/startSearch").then(setLookup, () => setLookup(null));
  }, [requested]);

  useEffect(() => {
    if (pending === undefined || lookup === undefined) return;
    onSearch(lookup?.startDestination(pending) ?? { page: "symptoms", symptomId: null }, pending);
  }, [pending, lookup, onSearch]);

  const suggestions = useMemo(() => lookup?.startSuggestions(deferred), [lookup, deferred]);
  function submit(value: string) {
    setRequested(true);
    setPending(value.trim());
  }
  return (
    <>
      <SearchBar
        hideLabel
        label="Symptom, Befund oder Ursache suchen"
        placeholder="Symptom, Befund, Ursache …"
        onFocus={() => setRequested(true)}
        onQueryChange={value => {
          setRequested(true);
          setPending(undefined);
          setQuery(value);
        }}
        query={query}
        onSubmit={() => submit(query)}
        onSuggestionSelect={submit}
        suggestions={query === deferred ? suggestions : []}
        busy={pending !== undefined}
      />
      {pending !== undefined && !lookup && <p role="status" className="text-sm">Suche wird geladen …</p>}
    </>
  );
}
