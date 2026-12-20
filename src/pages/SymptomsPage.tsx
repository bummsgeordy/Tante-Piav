import { PodcastLinks } from "../components/PodcastLinks";
import { memo, useDeferredValue, useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { SiteLink } from "../components/SiteLink";
import { pageMeta } from "../utils/routes";
import { setPageMeta } from "../utils/navigation";
import { causeSelection } from "../utils/causeSelection";
import { symptomById, symptomEntries } from "../data/symptoms";
import { causes } from "../data/causes";
import { NoSearchResults } from "../components/NoSearchResults";
import { SearchBar } from "../components/SearchBar";
import type { Cause, CauseCategory } from "../types/medical";
import type { SymptomEntry, SymptomKind } from "../types/symptom";
import { getCategoryLabel } from "../utils/getCategoryLabel";
import { getAlternatives, getSearchSuggestions } from "../utils/searchSuggestions";
import { normalizeSearchTerm } from "../utils/normalizeSearchTerm";
import { findCauses } from "../utils/searchCauses";
import { findSymptoms } from "../utils/searchSymptoms";

interface SymptomsPageProps {
  query: string;
  selectedSymptomId: string | null;
  focused: boolean;
  onNavigate: (page: "app" | "symptoms") => void;
  onActiveChange: (id: string | null) => void;
  onSearchCauses: (term: string) => void;
  onQueryChange: (query: string) => void;
  onSelectCause: (cause: Cause) => void;
  onSelectCategory: (category: CauseCategory, symptomId?: string) => void;
  onSelectSymptom: (entry: SymptomEntry) => void;
}

const kindGroups: Array<{ kind: SymptomKind; title: string }> = [
  { kind: "symptom", title: "Symptome" },
  { kind: "labor", title: "Labor" },
  { kind: "vitalparameter", title: "Vitalparameter" },
  { kind: "syndrom", title: "Syndrome" },
  { kind: "befund", title: "Befunde" }
];


const alphabetical = [...symptomEntries].sort((a, b) => a.title.localeCompare(b.title, "de"));

export function SymptomsPage(props: SymptomsPageProps) {
  const { selectedSymptomId, focused, onNavigate, onSelectCategory, onSelectCause, onSelectSymptom } = props;
  const entry = selectedSymptomId ? symptomById.get(selectedSymptomId) : undefined;
  useEffect(() => {
    setPageMeta(pageMeta("symptoms", entry));
  }, [entry]);

  if (!focused || !entry) return <SymptomOverview {...props} />;

  return (
    <main className="mx-auto max-w-7xl px-3 pb-6 sm:px-5 lg:px-6">
      <nav aria-label="Symptomansicht" className="flex flex-wrap items-center justify-between gap-x-3 py-1 text-sm font-semibold text-clinical-accentDark">
        <SiteLink page="symptoms" onNavigate={() => onNavigate("symptoms")} className="inline-flex min-h-11 items-center gap-1 hover:underline" aria-label="Alle Symptome und Befunde">
          <ChevronLeft size={17} aria-hidden />Alle Symptome<span className="hidden sm:inline"> und Befunde</span>
        </SiteLink>
        <SiteLink page="app" onNavigate={() => onNavigate("app")} className="inline-flex min-h-11 items-center gap-1 hover:underline">
          <span className="hidden sm:inline">Ursachen nach </span>TANTE PIAV<ChevronRight size={17} aria-hidden />
        </SiteLink>
      </nav>
      <h1 className="text-2xl font-bold text-clinical-ink">{entry.title}</h1>
      <p className="mb-3 mt-1 text-sm leading-5 text-clinical-muted">
        Differenzialdiagnosen zur Orientierung. Auswahl unvollständig, keine Rangfolge. Bitte fachlich prüfen.
      </p>
      <SymptomMatrixCard entry={entry} isExpanded isActive={false}
        onSelectCategory={onSelectCategory} onSelectCause={onSelectCause} onSelectSymptom={onSelectSymptom} />
    </main>
  );
}

function SymptomOverview({
  query,
  selectedSymptomId,
  onActiveChange,
  onSearchCauses,
  onQueryChange,
  onSelectCause,
  onSelectCategory,
  onSelectSymptom
}: SymptomsPageProps) {
  const [manualKinds, setManualKinds] = useState<Set<SymptomKind>>(() => new Set());
  const [expandedSymptomIds, setExpandedSymptomIds] = useState<Set<string>>(() => new Set());
  const deferredQuery = useDeferredValue(query);
  const { results: visibleSymptoms, labels } = useMemo(() => findSymptoms(symptomEntries, deferredQuery), [deferredQuery]);
  const [searchKinds, setSearchKinds] = useState<{ query: string; kinds: Set<SymptomKind> }>();
  const expandedKinds = deferredQuery.trim()
    ? searchKinds?.query === deferredQuery ? searchKinds.kinds : new Set(visibleSymptoms.map(s => s.kind))
    : manualKinds;
  const setExpandedKinds = (kinds: Set<SymptomKind>) => {
    if (deferredQuery.trim()) setSearchKinds({ query: deferredQuery, kinds });
    else setManualKinds(kinds);
  };
  const suggestions = useMemo(() => getSearchSuggestions(deferredQuery, 8, symptomEntries), [deferredQuery]);
  const alternatives = useMemo(() => visibleSymptoms.length ? [] : getAlternatives(deferredQuery, symptomEntries), [visibleSymptoms, deferredQuery]);
  const causeCount = useMemo(() => visibleSymptoms.length ? 0 : findCauses(causes, deferredQuery).results.length, [visibleSymptoms, deferredQuery]);
  const grouped = useMemo(() => {
    const map = new Map<SymptomKind, SymptomEntry[]>();
    kindGroups.forEach((group) => map.set(group.kind, []));
    visibleSymptoms.forEach((entry) => map.get(entry.kind)?.push(entry));
    return map;
  }, [visibleSymptoms]);

  const focusResults = () => {
    window.setTimeout(() => {
      const results = document.getElementById("symptom-results");
      results?.focus({ preventScroll: true });
      results?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, 0);
  };

  const changeQuery = (value: string) => {
    setSearchKinds(undefined);
    onActiveChange(null);
    onQueryChange(value);
  };

  const submitSearch = (value: string) => {
    const term = normalizeSearchTerm(value);
    const matches = term ? findSymptoms(symptomEntries, value).results : [];
    const exact = matches.filter(entry =>
      [entry.title, ...entry.synonyms].some(name => normalizeSearchTerm(name) === term)
    );
    const topics = matches.filter(entry => entry.tags.some(tag => normalizeSearchTerm(tag) === term));
    const selection = exact.length === 1 ? exact[0]
      : matches.length === 1 ? matches[0]
      : !exact.length && topics.length === 1 ? topics[0] : null;
    onQueryChange(value);
    onActiveChange(selection?.id ?? null);
    if (selection) {
      setSearchKinds({ query: value, kinds: new Set(matches.map(entry => entry.kind)) });
      setExpandedSymptomIds(new Set([selection.id]));
    } else setSearchKinds(undefined);
    focusResults();
  };

  const orderedKinds = deferredQuery.trim() ? [...kindGroups].sort((a, b) =>
    visibleSymptoms.findIndex(s => s.kind === a.kind) - visibleSymptoms.findIndex(s => s.kind === b.kind)
  ) : kindGroups;
  const visibleKinds = orderedKinds
    .filter((group) => (grouped.get(group.kind) ?? []).length > 0)
    .map((group) => group.kind);
  const visibleSymptomIds = visibleSymptoms.map((entry) => entry.id);
  const hasExpandedKinds = visibleKinds.some((kind) => expandedKinds.has(kind));
  const hasAnyExpandedContent = visibleSymptoms.some(entry => expandedKinds.has(entry.kind) && expandedSymptomIds.has(entry.id));

  const toggleKind = (kind: SymptomKind) => {
    const next = new Set(expandedKinds);
    if (!next.delete(kind)) next.add(kind);
    if (selectedSymptomId && !next.has(kind) && symptomById.get(selectedSymptomId)?.kind === kind) onActiveChange(null);
    setExpandedKinds(next);
  };

  const expandAllKinds = () => {
    setExpandedKinds(new Set(visibleKinds));
  };

  const collapseAllKinds = () => {
    onActiveChange(null);
    setExpandedKinds(new Set());
  };

  const expandAll = () => {
    setExpandedKinds(new Set(visibleKinds));
    setExpandedSymptomIds(new Set(visibleSymptomIds));
  };

  const collapseAll = () => {
    collapseAllKinds();
    setExpandedSymptomIds(new Set());
  };

  const toggleSymptomEntry = (entry: SymptomEntry) => {
    if (!expandedSymptomIds.has(entry.id)) {
      onActiveChange(entry.id);
    } else if (entry.id === selectedSymptomId) {
      onActiveChange(null);
    }
    setExpandedSymptomIds((current) => {
      const next = new Set(current);
      if (next.has(entry.id)) {
        next.delete(entry.id);
      } else {
        next.add(entry.id);
      }
      return next;
    });
  };

  return (
    <main className="bg-clinical-surface">
      <section className="border-b border-clinical-line bg-white">
        <div className="mx-auto grid max-w-7xl gap-3 px-3 py-3 sm:px-5 lg:grid-cols-[minmax(360px,0.8fr)_minmax(0,1fr)] lg:px-6">
          <div>
            <h1 className="text-2xl font-bold text-clinical-ink">Symptome & Befunde</h1>
            <p className="mt-1 max-w-3xl text-sm leading-6 text-clinical-muted">
              Mögliche Ursachen für Beschwerden, Laborwerte und Befunde. Die Auswahl ist
              unvollständig und muss fachlich geprüft werden.
            </p>
            <p className="mt-1 text-xs leading-5 text-clinical-muted">
              Was häufig, wichtig oder selten ist, hängt vom klinischen Kontext ab.
            </p>
          </div>
          <SearchBar
            onQueryChange={changeQuery}
            onSuggestionSelect={submitSearch}
            onSubmit={() => submitSearch(query)}
            query={query}
            resultCount={visibleSymptoms.length}
            suggestions={query === deferredQuery ? suggestions : []}
          />
        </div>
      </section>

      <section
        className="mx-auto grid max-w-7xl gap-3 px-3 py-3 sm:px-5 lg:px-6"
        id="symptom-results"
        tabIndex={-1}
      >
        {visibleKinds.length > 0 ? (
          <div className="flex flex-wrap items-start gap-2">
            {!query && (
              <details className="mr-auto basis-full sm:basis-auto sm:flex-1">
                <summary className="w-fit cursor-pointer py-2 text-sm font-semibold text-clinical-accentDark hover:underline">
                  Symptome und Befunde A–Z
                </summary>
                <ul className="mt-1 columns-1 rounded-lg border border-clinical-line bg-white px-3 py-2 text-sm sm:columns-2 xl:columns-3">
                  {alphabetical.map(entry => (
                    <li key={entry.id} className="break-inside-avoid">
                      <SiteLink page="symptoms" symptomId={entry.id} onNavigate={() => onSelectSymptom(entry)}
                        className="flex min-h-10 items-center py-1 font-medium text-clinical-accentDark hover:underline">
                        {entry.title}
                      </SiteLink>
                    </li>
                  ))}
                </ul>
              </details>
            )}
            <button
              className="requires-js rounded-md border border-clinical-line bg-white px-3 py-2 text-sm font-semibold text-clinical-text shadow-sm hover:border-clinical-accent hover:text-clinical-accent"
              onClick={hasExpandedKinds ? collapseAllKinds : expandAllKinds}
              type="button"
            >
              {hasExpandedKinds ? "Oberthemen einklappen" : "Oberthemen ausklappen"}
            </button>
            <button
              className="requires-js rounded-md border border-clinical-line bg-white px-3 py-2 text-sm font-semibold text-clinical-text shadow-sm hover:border-clinical-accent hover:text-clinical-accent"
              onClick={hasAnyExpandedContent ? collapseAll : expandAll}
              type="button"
            >
              {hasAnyExpandedContent ? "Alles einklappen" : "Alles ausklappen"}
            </button>
          </div>
        ) : null}

        {visibleKinds.length === 0 && query === deferredQuery && (
          <NoSearchResults query={query} alternatives={alternatives} onSelect={submitSearch}
            action={causeCount ? {
              label: `${causeCount} ${causeCount === 1 ? "Ursache" : "Ursachen"} in der App anzeigen`,
              onClick: () => onSearchCauses(query)
            } : undefined} />
        )}
        {orderedKinds.map((group) => {
          const entries = grouped.get(group.kind) ?? [];
          if (entries.length === 0) {
            return null;
          }

          const isExpanded = expandedKinds.has(group.kind);
          const contentId = `symptom-kind-${group.kind}`;

          return (
            <section className="requires-js rounded-lg border border-clinical-line bg-white p-2.5 shadow-sm" key={group.kind}>
              <header className="flex items-start justify-between gap-2">
                <button
                  aria-controls={contentId}
                  aria-expanded={isExpanded}
                  className="group flex min-w-0 flex-1 items-center gap-2 text-left"
                  onClick={() => toggleKind(group.kind)}
                  type="button"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-clinical-surface text-clinical-ink transition group-hover:bg-teal-50 group-hover:text-clinical-accent">
                    {isExpanded ? (
                      <ChevronDown aria-hidden="true" size={18} />
                    ) : (
                      <ChevronRight aria-hidden="true" size={18} />
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-lg font-bold text-clinical-ink">{group.title}</span>

                  </span>
                </button>
                <button
                  className="shrink-0 rounded-full bg-clinical-surface px-2.5 py-1 text-xs font-semibold text-clinical-muted hover:bg-teal-50 hover:text-clinical-accent"
                  onClick={() => toggleKind(group.kind)}
                  type="button"
                >
                  {entries.length} {entries.length === 1 ? "Eintrag" : "Einträge"}
                </button>
              </header>

              {isExpanded ? (
                <div className="clinical-expand-content" id={contentId}>
                  <div className="mt-2 grid gap-2 border-t border-clinical-line pt-2">
                    {entries.map((entry) => (
                      <SymptomMatrixCard
                        entry={entry}
                        matchLabel={labels.get(entry)}
                        isExpanded={expandedSymptomIds.has(entry.id)}
                        isActive={entry.id === selectedSymptomId}
                        key={entry.id}
                        onSelectCategory={onSelectCategory}
                        onSelectCause={onSelectCause}
                        onSelectSymptom={onSelectSymptom}
                        onToggle={toggleSymptomEntry}
                      />
                    ))}
                  </div>
                </div>
              ) : null}
            </section>
          );
        })}
      </section>
    </main>
  );
}

const SymptomMatrixCard = memo(function SymptomMatrixCard({
  entry,
  matchLabel,
  isExpanded,
  isActive,
  onSelectCause,
  onSelectCategory,
  onSelectSymptom,
  onToggle
}: {
  entry: SymptomEntry;
  matchLabel?: string;
  isExpanded: boolean;
  isActive: boolean;
  onSelectCause: (cause: Cause) => void;
  onSelectCategory: (category: CauseCategory, symptomId?: string) => void;
  onSelectSymptom: (entry: SymptomEntry) => void;
  onToggle?: (entry: SymptomEntry) => void;
}) {
  const contentId = `symptom-${entry.id}-content`;
  const jumpToCategory = (category: CauseCategory) => onSelectCategory(category, entry.id);

  return (
    <article
      className={`scroll-mt-40 rounded-lg border bg-white p-2.5 shadow-sm ${
        isActive ? "border-clinical-accent ring-2 ring-teal-100" : "border-clinical-line"
      }`}
      id={`symptom-${entry.id}`}
    >
      {onToggle && <header className="flex items-start justify-between gap-2">
        <button
          aria-controls={contentId}
          aria-expanded={isExpanded}
          className="group flex min-w-0 flex-1 items-start gap-2 text-left"
          onClick={() => onToggle(entry)}
          type="button"
        >
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-clinical-surface text-clinical-ink transition group-hover:bg-teal-50 group-hover:text-clinical-accent">
            {isExpanded ? (
              <ChevronDown aria-hidden="true" size={16} />
            ) : (
              <ChevronRight aria-hidden="true" size={16} />
            )}
          </span>
          <span className="min-w-0">
            <span className="block text-xs font-semibold uppercase tracking-wide text-clinical-accent">
              {entry.kind}
            </span>
            <span className="mt-0.5 block break-words text-base font-bold leading-5 text-clinical-ink">
              {entry.title}
              {matchLabel && <span className="text-xs font-medium text-clinical-accent"> · {matchLabel}</span>}
            </span>
            <span className="mt-1 line-clamp-2 block text-sm leading-5 text-clinical-muted">
              {entry.shortDescription}
            </span>
          </span>
        </button>
        <SiteLink page="symptoms" symptomId={entry.id}
          className="shrink-0 rounded-full bg-clinical-surface px-2.5 py-1 text-xs font-semibold text-clinical-muted hover:bg-teal-50 hover:text-clinical-accent"
          onNavigate={() => onSelectSymptom(entry)}
          aria-label={`Fokus: ${entry.title}`}
        >
          Fokus
        </SiteLink>
      </header>}

      {isExpanded ? (
        <div className={onToggle ? "clinical-expand-content" : undefined} id={contentId}>
          <div className={`grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(300px,0.6fr)] ${onToggle ? "mt-3" : ""}`}>
            <p className="text-sm leading-6 text-clinical-muted">{entry.shortDescription}</p>
            <aside className="rounded-md border border-red-100 bg-red-50 p-2.5">
              <h2 className="text-xs font-semibold uppercase tracking-wide text-red-800">
                Warnzeichen (Red Flags)
              </h2>
              <p className="mt-1 text-xs leading-5 text-red-900">
                {entry.redFlags.join(" · ")}
              </p>
            </aside>
          </div>

          <PodcastLinks kind="symptom" id={entry.id} />

          <div className="mt-3 grid gap-2 lg:grid-cols-3">
            <CauseColumn
              causeIds={entry.commonCauseIds}
              onSelectCategory={jumpToCategory}
              onSelectCause={onSelectCause}
              title="häufig"
            />
            <CauseColumn
              causeIds={entry.importantCauseIds}
              onSelectCategory={jumpToCategory}
              onSelectCause={onSelectCause}
              title="wichtig / nicht verpassen"
            />
            <CauseColumn
              causeIds={entry.rareButImportantCauseIds}
              onSelectCategory={jumpToCategory}
              onSelectCause={onSelectCause}
              title="seltener, aber wichtig"
            />
          </div>
          {entry.mimicCauseIds?.length ? (
            <CauseColumn causeIds={entry.mimicCauseIds} title="Abgrenzen: ähnliche Krankheitsbilder"
              onSelectCause={onSelectCause} onSelectCategory={onSelectCategory} />
          ) : null}

          <div className="mt-3 grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(260px,0.32fr)]">
            <section className="rounded-md border border-clinical-line bg-clinical-surface p-2.5">
              <h2 className="text-sm font-semibold text-clinical-ink">
                Mögliche erste Orientierung
              </h2>
              <p className="mt-1 text-xs leading-5 text-clinical-muted">
                Kontextabhängig und unvollständig; keine individuelle Diagnostikempfehlung.
              </p>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm leading-6 text-clinical-muted">
                {entry.suggestedBasicWorkup.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <section className="rounded-md border border-clinical-line p-2.5">
              <h2 className="text-sm font-semibold text-clinical-ink">TANTE-PIAV-Bezug</h2>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {entry.piavCategories.map((category) => (
                  <button
                    className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-semibold text-clinical-accent hover:bg-teal-100"
                    key={category}
                    onClick={() => jumpToCategory(category)}
                    type="button"
                  >
                    {getCategoryLabel(category)}
                  </button>
                ))}
              </div>
              <h2 className="mt-3 text-sm font-semibold text-clinical-ink">Quellen und Datenstand</h2>
              <p className="mt-1 text-xs text-clinical-muted">Version {entry.contentVersion}
                {entry.lastSourceReview && ` · Quellenabgleich: ${entry.lastSourceReview}`} · {entry.reviewStatus === "clinician-reviewed" && entry.clinicalReview
                  ? `Fachprüfung: ${entry.clinicalReview.reviewer} (${entry.clinicalReview.reviewedAt})` : "Fachprüfung ausstehend"}</p>
              {entry.evidenceNotes?.length ? (
                <p className="mt-1 text-xs text-clinical-muted">Prüfschwerpunkt: {entry.evidenceNotes.join(" · ")}</p>
              ) : null}
              <div className="mt-2 flex flex-wrap gap-2">
                {entry.sources.map((source) => (
                  <a
                    className="inline-flex items-center gap-1 rounded-md border border-clinical-line px-2 py-1 text-xs font-medium text-clinical-accent hover:border-clinical-accent"
                    href={source.url}
                    key={`${source.title}-${source.url}`}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {source.title}
                    <ExternalLink aria-hidden="true" size={12} />
                  </a>
                ))}
              </div>
            </section>
          </div>
        </div>
      ) : null}
    </article>
  );
});

function CauseColumn({
  causeIds,
  onSelectCause,
  onSelectCategory,
  title
}: {
  causeIds: string[];
  onSelectCause: (cause: Cause) => void;
  onSelectCategory: (category: CauseCategory) => void;
  title: string;
}) {
  const { items, note } = causeSelection(causeIds);
  return (
    <section className="rounded-md border border-clinical-line p-2.5">
      <h2 className="text-xs font-semibold uppercase tracking-wide text-clinical-muted">
        {title}
      </h2>
      <div className="mt-2 grid gap-1.5">
        {note && <p className="text-sm text-clinical-muted">{note}</p>}
        {items.map((cause) => {
          return (
            <div className="rounded-md bg-clinical-surface p-2" key={cause.id}>
              <button
                className="block text-left text-sm font-semibold leading-5 text-clinical-ink hover:text-clinical-accent"
                onClick={() => onSelectCause(cause)}
                type="button"
              >
                {cause.title}
              </button>
              <button
                className="mt-1 rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-clinical-accent hover:bg-teal-50"
                onClick={() => onSelectCategory(cause.category)}
                type="button"
              >
                {getCategoryLabel(cause.category)}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
