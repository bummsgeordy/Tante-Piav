import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { categories, causeGroups } from "../data/categories";
import { ChevronRight, Headphones } from "lucide-react";
import { comparisons } from "../data/podcastComparisons";
import { causes } from "../data/causes";
import { symptomById } from "../data/symptoms";
import { symptomCauses } from "../utils/causeSelection";
import { NoSearchResults } from "../components/NoSearchResults";
import type { Cause, CauseFilters, CauseCategory } from "../types/medical";
import type { SymptomEntry } from "../types/symptom";
import {
  CollapsedAcronymRail,
  CollapsibleAcronymNav
} from "../components/CollapsibleAcronymNav";
import { FilterPanel } from "../components/FilterPanel";
import { GroupedCauseList } from "../components/GroupedCauseList";
import { SearchBar } from "../components/SearchBar";
import { SearchContextBar } from "../components/SearchContextBar";
import { defaultFilters, filterCauses } from "../utils/filterCauses";
import { getFrequencyLabel, getSpecialtyLabel, getUrgencyLabel } from "../utils/getCategoryLabel";
import { getAlternatives, getSearchSuggestions } from "../utils/searchSuggestions";
import { findCauses } from "../utils/searchCauses";

interface HomePageProps {
  symptomId: string | null;
  onClearSymptom: () => void;
  onCompare: (topic: string) => void;
  targetCategory: CauseCategory | null;
  query: string;
  filters: CauseFilters;
  onQueryChange: (query: string) => void;
  onFiltersChange: (filters: CauseFilters) => void;
  onSelectCause: (cause: Cause) => void;
  onSelectSymptom: (entry: SymptomEntry) => void;
}

export function HomePage({
  symptomId,
  onClearSymptom,
  onCompare,
  targetCategory,
  query,
  filters,
  onQueryChange,
  onFiltersChange,
  onSelectCause,
  onSelectSymptom
}: HomePageProps) {
  const [activeCategory, setActiveCategory] = useState<CauseCategory>(categories[0].id);
  const [isAcronymCollapsed, setIsAcronymCollapsed] = useState(false);
  const [expandedCategoryIds, setExpandedCategoryIds] = useState<Set<CauseCategory>>(
    () => new Set(targetCategory ? [targetCategory] : [])
  );
  const [searchExpansion, setSearchExpansion] = useState<{key: string; ids: Set<CauseCategory>} | null>(null);
  const [headerHeight, setHeaderHeight] = useState(68);
  const deferredQuery = useDeferredValue(query);
  const activeFilters = [
    filters.specialty !== "all" && getSpecialtyLabel(filters.specialty),
    filters.frequency !== "all" && getFrequencyLabel(filters.frequency),
    filters.urgency !== "all" && getUrgencyLabel(filters.urgency)
  ].filter(Boolean).join(" · ");
  const symptom = symptomId ? symptomById.get(symptomId) : undefined;
  const hasActiveSearchContext = !!symptom || deferredQuery.trim().length > 0 || !!activeFilters;
  const scope = useMemo(() => symptom ? symptomCauses(symptom) : causes, [symptom]);
  const filtered = useMemo(() => activeFilters ? filterCauses(scope, filters) : scope, [activeFilters, scope, filters]);
  const search = useMemo(() => findCauses(filtered, deferredQuery), [filtered, deferredQuery]);
  const visibleCauses = useMemo(() => {
    return deferredQuery.trim() || symptom ? search.results : sortByClinicalPriority(search.results);
  }, [deferredQuery, symptom, search]);

  const resultGroups = useMemo(() => {
    if (!hasActiveSearchContext) return causeGroups;
    const ids = [...new Set(visibleCauses.map(cause => cause.category))];
    const groups = causeGroups.filter(group => ids.includes(group.id));
    return deferredQuery.trim() && !symptom ? groups.sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id)) : groups;
  }, [visibleCauses, hasActiveSearchContext, deferredQuery, symptom]);
  const available = useMemo(() => new Set(resultGroups.map(group => group.id)), [resultGroups]);
  const showRail = available.size > 1;

  const currentCategory = available.has(activeCategory) ? activeCategory : resultGroups[0]?.id;
  const causesByCategory = useMemo(() => {
    const grouped = new Map<CauseCategory, Cause[]>();
    causeGroups.forEach((category) => grouped.set(category.id, []));
    visibleCauses.forEach((cause) => {
      grouped.get(cause.category)?.push(cause);
    });
    return grouped;
  }, [visibleCauses]);

  const suggestions = useMemo(() => getSearchSuggestions(deferredQuery, 8, filtered), [deferredQuery, filtered]);
  const alternatives = useMemo(() => visibleCauses.length ? [] : getAlternatives(deferredQuery, filtered), [visibleCauses, deferredQuery, filtered]);
  const expansionKey = JSON.stringify([symptomId, deferredQuery, filters]);
  const openIds = hasActiveSearchContext
    ? searchExpansion?.key === expansionKey ? searchExpansion.ids
      : new Set(visibleCauses.map(cause => cause.category))
    : expandedCategoryIds;
  const setOpenIds = (ids: Set<CauseCategory>) => {
    if (hasActiveSearchContext) setSearchExpansion({key: expansionKey, ids});
    else setExpandedCategoryIds(ids);
  };

  // Only an incoming search jumps on mount. Typing in this page keeps the field in place.
  const [jump, setJump] = useState<{ id: string; instant?: boolean } | null>(() => {
    if (targetCategory) return { id: `section-${targetCategory}`, instant: true };
    return query.trim() ? { id: "causes", instant: true } : null;
  });
  useEffect(() => {
    if (!jump || query !== deferredQuery) return;
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(jump.id);
      if (!target) return;
      const focus = jump.id.startsWith("section-") ? target.querySelector("button") : target;
      focus?.focus({ preventScroll: true });
      const longJump = Math.abs(target.getBoundingClientRect().top) > window.innerHeight * 2;
      // When all results fit, show the complete controls instead of a clipped filter row.
      const shortList = jump.id === "causes" && target.offsetHeight + getHeaderHeight() < window.innerHeight;
      const anchor = shortList ? document.getElementById("app-start") : target;
      anchor?.scrollIntoView({ block: "start", behavior: jump.instant || longJump ? "instant" : "auto" });
      setJump(null);
    });
    return () => cancelAnimationFrame(frame);
  }, [jump, deferredQuery, query]);
  useEffect(() => {
    const updateHeaderHeight = (event: Event) => {
      const measured = (event as CustomEvent<number>).detail ?? getHeaderHeight();
      setHeaderHeight((current) => (current === measured ? current : measured));
    };
    window.addEventListener("tante-piav-header-resize", updateHeaderHeight);
    const frame = window.requestAnimationFrame(() => setHeaderHeight(getHeaderHeight()));
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("tante-piav-header-resize", updateHeaderHeight);
    };
  }, []);

  useEffect(() => {
    const sections = resultGroups.map(group => document.getElementById(`section-${group.id}`))
      .filter((node): node is HTMLElement => node !== null);
    if (!sections.length) return;
    let observer: IntersectionObserver;
    function observe() {
      observer?.disconnect();
      // A section becomes current when its heading reaches the unobscured reading area.
      // Keep all intersecting sections: an observer callback contains only changes.
      const offset = parseFloat(getComputedStyle(sections[0]).scrollMarginTop) + 12;
      const bottom = Math.max(0, document.documentElement.clientHeight - offset);
      const visible = new Set<Element>();
      observer = new IntersectionObserver((entries, current) => {
        if (observer !== current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        const active = sections.filter(section => visible.has(section)).at(-1);
        setActiveCategory((active?.dataset.categoryId as CauseCategory | undefined) ?? resultGroups[0].id);
      }, { rootMargin: `0px 0px -${bottom}px 0px` });
      sections.forEach(section => observer.observe(section));
    }
    observe();
    window.addEventListener("resize", observe);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", observe);
    };
  }, [headerHeight, resultGroups, hasActiveSearchContext]);

  useEffect(() => {
    // Observe the whole in-flow area. A one-pixel sentinel can be skipped on a jump.
    const sentinel = document.getElementById("app-start");
    if (!sentinel) return;
    const observer = new IntersectionObserver(([entry]) => {
      setIsAcronymCollapsed(entry.boundingClientRect.bottom < headerHeight + 8);
    }, { rootMargin: `-${headerHeight + 8}px 0px 0px 0px` });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [headerHeight]);

  const scrollToCategory = (category: CauseCategory) => {
    setOpenIds(new Set([...openIds, category]));
    setJump({ id: `section-${category}` });
  };
  const toggleCategory = (id: CauseCategory) => {
    const next = new Set(openIds);
    if (!next.delete(id)) next.add(id);
    setOpenIds(next);
  };

  const expandAllCategories = () => {
    setOpenIds(available);
  };

  const collapseAllCategories = () => {
    setOpenIds(new Set());
  };

  const clearSearchAndFilters = () => {
    onClearSymptom();
    onQueryChange("");
    onFiltersChange(defaultFilters);
    setJump({ id: "app-start" });
  };

  const selectSuggestion = (suggestion: string) => {
    setSearchExpansion(null);
    onQueryChange(suggestion);
    setJump({ id: "causes" });
  };
  return (
    <main>
      <section
        className="overflow-hidden border-b border-clinical-line bg-clinical-surface"
        id="app-start"
        tabIndex={-1}
      >
        <div className="mx-auto grid max-w-7xl gap-3 px-3 py-3 sm:px-5 lg:grid-cols-[minmax(0,1fr)_minmax(420px,0.8fr)] lg:items-start lg:px-6">
          <div className="grid gap-3 lg:relative">
            {symptom ? <h1 className="sr-only">{symptom.title}: Ursachen nach TANTE PIAV</h1> : <div>
              <h1 className="text-xl font-bold text-clinical-ink">Das TANTE-PIAV-Schema</h1>
              <p className="mt-1 text-sm leading-5 text-clinical-muted">
                Jeder Buchstabe steht für eine Ursachengruppe. Gehe die neun Gruppen
                für ein Symptom durch, um weitere Differenzialdiagnosen zu finden.
              </p>
            </div>}
            <SearchBar
              onQueryChange={onQueryChange}
              onSuggestionSelect={selectSuggestion}
              onSubmit={() => selectSuggestion(query)}
              query={query}
              resultCount={visibleCauses.length}
              suggestions={query === deferredQuery ? suggestions : []}
              label={symptom ? "In der Auswahl suchen" : "Suche"}
            />
            {!hasActiveSearchContext && <CollapsibleAcronymNav
              activeCategory={currentCategory}
              available={available}
              categories={causeGroups}
              onSelect={scrollToCategory}
            />}
          </div>

          <div className="requires-js grid min-w-0 gap-5">
            <FilterPanel filters={filters} onFiltersChange={onFiltersChange} />
            {!hasActiveSearchContext && <section className="hidden px-1 lg:block">
              <h2 className="flex items-center gap-2 pb-2 text-base font-semibold text-clinical-ink">
                <Headphones size={18} aria-hidden className="text-clinical-accent" />
                Fälle aus dem Podcast vergleichen
              </h2>
              <div className="divide-y divide-clinical-line border-y border-clinical-line">
                {comparisons.map(group => (
                  <button type="button" key={group.title} onClick={() => onCompare(group.title)}
                    className="flex w-full items-center gap-3 py-2.5 text-left hover:bg-teal-50">
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold text-clinical-accentDark">{group.title}</span>
                      <span className="block text-sm leading-5 text-clinical-muted">{group.question}</span>
                    </span>
                    <ChevronRight size={17} aria-hidden className="text-clinical-muted" />
                  </button>
                ))}
              </div>
            </section>}
          </div>
        </div>
      </section>

      <section
        className={`requires-js mx-auto grid max-w-7xl grid-cols-1 gap-3 px-3 py-3 sm:px-5 lg:gap-4 lg:px-6 ${showRail ? "lg:grid-cols-[4.5rem_minmax(0,1fr)]" : ""}`}
        id="causes"
        data-scoped={hasActiveSearchContext}
        tabIndex={-1}
      >
        {showRail && <div className="relative hidden lg:block">
          <CollapsedAcronymRail
            activeCategory={currentCategory}
            available={available}
            categories={causeGroups}
            scoped={hasActiveSearchContext}
            isVisible={hasActiveSearchContext || isAcronymCollapsed}
            onSelect={scrollToCategory}
            variant="desktop"
          />
        </div>}

        <div className="min-w-0 flex-1">
          {showRail && <CollapsedAcronymRail
            activeCategory={currentCategory}
            available={available}
            categories={causeGroups}
            scoped={hasActiveSearchContext}
            isVisible={hasActiveSearchContext || isAcronymCollapsed}
            onSelect={scrollToCategory}
            variant="mobile"
          />}

          <SearchContextBar
            hasRail={showRail}
            symptom={symptom?.title}
            activeFilters={activeFilters}
            onClear={clearSearchAndFilters}
            query={query}
            resultCount={visibleCauses.length}
            totalCount={scope.length}
          />

          {!visibleCauses.length && query === deferredQuery && (
            <NoSearchResults query={query} alternatives={alternatives} onSelect={selectSuggestion}
              filtered={!!symptom || !!activeFilters}
              action={activeFilters ? {
                label: "Filter zurücksetzen",
                onClick: () => onFiltersChange(defaultFilters)
              } : symptom && findCauses(causes, deferredQuery).results.length ? {
                label: "In allen Ursachen suchen",
                onClick: onClearSymptom
              } : undefined} />
          )}
          <GroupedCauseList
            hasContext={hasActiveSearchContext}
            categories={resultGroups}
            labels={search.labels}
            emergencies={filters.urgency === "notfall"}
            causesByCategory={causesByCategory}
            expandedCategoryIds={openIds}
            onCollapseAll={collapseAllCategories}
            onExpandAll={expandAllCategories}
            onSelectCause={onSelectCause}
            onSelectSymptom={onSelectSymptom}
            onToggleCategory={toggleCategory}
          />
        </div>
      </section>
    </main>
  );
}

const frequencyRank = {
  haeufig: 0,
  relevant: 1,
  selten: 2
};

function sortByClinicalPriority(items: Cause[]) {
  return items
    .map((cause, index) => ({ cause, index }))
    .sort((a, b) => {
      const frequencyDelta = frequencyRank[a.cause.frequency] - frequencyRank[b.cause.frequency];
      if (frequencyDelta !== 0) {
        return frequencyDelta;
      }
      return a.index - b.index;
    })
    .map((item) => item.cause);
}

function getHeaderHeight() {
  const value = window
    .getComputedStyle(document.documentElement)
    .getPropertyValue("--app-header-height");
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 96;
}
