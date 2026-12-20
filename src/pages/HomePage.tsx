import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { categories, causeGroups } from "../data/categories";
import { ChevronRight, Headphones } from "lucide-react";
import { comparisons } from "../data/podcastComparisons";
import { causes } from "../data/causes";
import { symptomById } from "../data/symptoms";
import { symptomCauses } from "../utils/causeSelection";
import { NoSearchResults } from "../components/NoSearchResults";
import type { Cause, CauseFilters, CauseCategory, PiavCategory } from "../types/medical";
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
  const navigationTargetRef = useRef<PiavCategory | null>(null);
  const navigationUnlockTimerRef = useRef<number | null>(null);
  const deferredQuery = useDeferredValue(query);
  const activeFilterCount = getActiveFilterCount(filters);
  const symptom = symptomId ? symptomById.get(symptomId) : undefined;
  const hasActiveSearchContext = !!symptom || deferredQuery.trim().length > 0 || activeFilterCount > 0;
  const scope = useMemo(() => symptom ? symptomCauses(symptom) : causes, [symptom]);
  const filtered = useMemo(() => activeFilterCount ? filterCauses(scope, filters) : scope, [activeFilterCount, scope, filters]);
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

  useEffect(() => {
    if (!targetCategory) return;
    const frame = requestAnimationFrame(() => {
      const section = document.getElementById(`section-${targetCategory}`);
      section?.scrollIntoView({ block: "start" });
      section?.querySelector("button")?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [targetCategory]);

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
    const observer = new IntersectionObserver(
      (entries) => {
        if (navigationTargetRef.current) {
          setActiveCategory(navigationTargetRef.current);
          return;
        }

        const isAtDocumentEnd =
          window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
        if (isAtDocumentEnd && resultGroups.length) {
          setActiveCategory(resultGroups[resultGroups.length - 1].id);
          return;
        }

        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        const category = visibleEntries[0]?.target.getAttribute("data-category-id");
        if (category) {
          setActiveCategory(category as CauseCategory);
        }
      },
      {
        root: null,
        rootMargin: `-${headerHeight + 72}px 0px -45% 0px`,
        threshold: [0, 0.08, 0.2, 0.45]
      }
    );

    resultGroups.forEach((category) => {
      const section = document.getElementById(`section-${category.id}`);
      if (section) {
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, [headerHeight, resultGroups]);

  useEffect(() => {
    let observer: IntersectionObserver | null = null;

    const observeSentinel = () => {
      observer?.disconnect();
      const sentinel = document.getElementById("acronym-nav-collapse-sentinel");
      if (!sentinel) {
        return;
      }

      observer = new IntersectionObserver(
        ([entry]) => {
          setIsAcronymCollapsed(!entry.isIntersecting);
        },
        {
          root: null,
          rootMargin: `-${headerHeight + 8}px 0px 100000px 0px`,
          threshold: 0
        }
      );
      observer.observe(sentinel);
    };

    observeSentinel();
    return () => {
      observer?.disconnect();
    };
  }, [headerHeight]);

  const scrollToCategory = (category: PiavCategory) => {
    navigationTargetRef.current = category;
    setActiveCategory(category);
    setOpenIds(new Set([...openIds, category]));
    window.setTimeout(() => {
      document
        .getElementById(`section-${category}`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
    if (navigationUnlockTimerRef.current) {
      window.clearTimeout(navigationUnlockTimerRef.current);
    }
    navigationUnlockTimerRef.current = window.setTimeout(() => {
      setActiveCategory(category);
      navigationTargetRef.current = null;
      navigationUnlockTimerRef.current = null;
    }, 700);
  };

  useEffect(
    () => () => {
      if (navigationUnlockTimerRef.current) {
        window.clearTimeout(navigationUnlockTimerRef.current);
      }
    },
    []
  );

  const toggleCategory = (category: string) => {
    const next = new Set(openIds);
    const id = category as CauseCategory;
    if (!next.delete(id)) next.add(id);
    setOpenIds(next);
  };

  const expandAllCategories = () => {
    setOpenIds(available);
  };

  const collapseAllCategories = () => {
    setOpenIds(new Set());
  };

  const focusResults = () => {
    window.setTimeout(() => {
      const results = document.getElementById("causes");
      results?.scrollIntoView({ behavior: "smooth", block: "start" });
      results?.focus({ preventScroll: true });
    }, 0);
  };

  const clearSearchAndFilters = () => {
    onClearSymptom();
    onQueryChange("");
    onFiltersChange(defaultFilters);
    window.setTimeout(() => {
      document.getElementById("app-start")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
  };

  const selectSuggestion = (suggestion: string) => {
    setSearchExpansion(null);
    onQueryChange(suggestion);
    focusResults();
  };

  return (
    <main>
      <section
        className="overflow-hidden border-b border-clinical-line bg-clinical-surface"
        id="app-start"
      >
        <div className={`mx-auto grid max-w-7xl gap-3 px-3 py-3 sm:px-5 lg:grid-cols-[minmax(0,1fr)_minmax(420px,0.8fr)] lg:items-start lg:pr-6 ${symptom ? "lg:pl-28" : "lg:pl-6"}`}>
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
            {!symptom && resultGroups.length > 0 && <CollapsibleAcronymNav
              activeCategory={currentCategory}
              available={available}
              categories={categories}
              onSelect={scrollToCategory}
            />}
          </div>

          <div className="requires-js grid min-w-0 gap-5">
            <FilterPanel filters={filters} onFiltersChange={onFiltersChange} />
            {!symptom && resultGroups.length > 0 && <section className="hidden px-1 lg:block">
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
        <div aria-hidden="true" className="h-px" id="acronym-nav-collapse-sentinel" />
      </section>

      <section
        aria-live="polite"
        className="requires-js mx-auto grid max-w-7xl grid-cols-1 gap-3 px-3 py-3 sm:px-5 lg:grid-cols-[4.5rem_minmax(0,1fr)] lg:gap-4 lg:px-6"
        id="causes"
        tabIndex={-1}
      >
        <div className="relative hidden lg:block">
          <CollapsedAcronymRail
            activeCategory={currentCategory}
            available={available}
            categories={categories}
            isVisible={available.size > 0 && (!!symptom || isAcronymCollapsed)}
            onSelect={scrollToCategory}
            variant="desktop"
          />
        </div>

        <div className="min-w-0 flex-1">
          <CollapsedAcronymRail
            activeCategory={currentCategory}
            available={available}
            categories={categories}
            isVisible={available.size > 0 && isAcronymCollapsed}
            onSelect={scrollToCategory}
            variant="mobile"
          />

          <SearchContextBar
            symptom={symptom?.title}
            activeFilterCount={activeFilterCount}
            onClear={clearSearchAndFilters}
            query={query}
            resultCount={visibleCauses.length}
            totalCount={scope.length}
          />

          {!visibleCauses.length && query === deferredQuery && (
            <NoSearchResults query={query} alternatives={alternatives} onSelect={selectSuggestion}
              filtered={!!symptom || activeFilterCount > 0}
              action={activeFilterCount ? {
                label: "Filter zurücksetzen",
                onClick: () => onFiltersChange(defaultFilters)
              } : symptom && findCauses(causes, deferredQuery).results.length ? {
                label: "In allen Ursachen suchen",
                onClick: onClearSymptom
              } : undefined} />
          )}
          <GroupedCauseList
            compact={!!symptom}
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

function getActiveFilterCount(filters: CauseFilters) {
  return [
    filters.specialty !== "all",
    filters.frequency !== "all",
    filters.urgency !== "all"
  ].filter(Boolean).length;
}

function getHeaderHeight() {
  const value = window
    .getComputedStyle(document.documentElement)
    .getPropertyValue("--app-header-height");
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 96;
}
