import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { InstallHelp } from "./components/InstallHelp";
import { OfflineBanner } from "./components/OfflineBanner";
import { UpdateBanner } from "./components/UpdateBanner";
import { defaultFilters } from "./utils/filterCauses";
import type { Cause, CauseFilters, CauseCategory } from "./types/medical";
import type { SymptomEntry } from "./types/symptom";
import type { PageId } from "./types/navigation";
import { StartPage } from "./pages/StartPage";
import { legacyPage, pageMeta, type Route } from "./utils/routes";
import { readRoute, setPageMeta, writeRoute } from "./utils/navigation";

const HomePage = lazy(() =>
  import("./pages/HomePage").then((module) => ({ default: module.HomePage }))
);
const PodcastPage = lazy(() => import("./pages/PodcastPage"));

const AboutPage = lazy(() =>
  import("./pages/AboutPage").then((module) => ({ default: module.AboutPage }))
);
const CauseDetailPage = lazy(() =>
  import("./pages/CauseDetailPage").then((module) => ({ default: module.CauseDetailPage }))
);
const SymptomsPage = lazy(() =>
  import("./pages/SymptomsPage").then((module) => ({ default: module.SymptomsPage }))
);

// Mount inside Suspense: the surrounding shell can hydrate before the page.
function PageReady({ path }: { path: string }) {
  const previous = useRef(path);
  useEffect(() => {
    document.dispatchEvent(new Event("piav:interactive"));
  }, []);
  useEffect(() => {
    if (path === previous.current) return;
    previous.current = path;
    const heading = document.querySelector<HTMLElement>("main h1");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }, [path]);
  return null;
}

export default function App({ initialRoute }: { initialRoute: Route }) {
  const [route, setRoute] = useState(initialRoute);
  const { page, symptomId: selectedSymptomId } = route;
  const [inline, setInline] = useState(false);
  const focusedId = page === "symptoms" && !inline ? selectedSymptomId : null;
  const [comparison, setComparison] = useState("");
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<CauseFilters>(defaultFilters);
  const [selectedCause, setSelectedCause] = useState<Cause | null>(null);
  const [targetCategory, setTargetCategory] = useState<CauseCategory | null>(null);
  const returnScrollY = useRef(0);
  const returnFocusElement = useRef<HTMLElement | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [page, focusedId]);

  useEffect(() => {
    // The lazy SymptomsPage supplies its own card titles from the medical dataset.
    if (page !== "symptoms") setPageMeta(pageMeta(page));
  }, [page]);

  useEffect(() => {
    if (!selectedCause) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedCause]);

  const showRoute = useCallback((next: Route) => {
    setRoute(next);
    setInline(false);
    setQuery("");
    setFilters(defaultFilters);
    setSelectedCause(null);
    setTargetCategory(null);
    setComparison("");
  }, []);

  const goTo = useCallback((page: PageId, symptomId: string | null = null, presentationId?: string) => {
    const sameSymptom = symptomId && symptomId === selectedSymptomId;
    const next = { page, symptomId, presentationId: sameSymptom ? presentationId ?? route.presentationId : presentationId };
    writeRoute(next);
    showRoute(next);
  }, [showRoute, selectedSymptomId, route.presentationId]);

  const navigate = (next: PageId) => {
    const switchView = (next === "app" && page === "symptoms") || (next === "symptoms" && page === "app");
    goTo(next, switchView ? selectedSymptomId : null);
    if (switchView && !selectedSymptomId) setQuery(query);
    if (next === page) window.scrollTo({ top: 0, behavior: "instant" });
  };

  const choosePresentation = (symptomId: string, presentationId?: string) => {
    const next = { page, symptomId, presentationId };
    writeRoute(next, true);
    setRoute(next);
  };

  const selectInline = (symptomId: string | null, presentationId?: string) => {
    if (symptomId === selectedSymptomId && presentationId === route.presentationId) return;
    const next = { page, symptomId, presentationId };
    // Accordion changes update the shareable address without filling the back stack.
    writeRoute(next, true);
    setInline(true);
    setRoute(next);
  };

  useEffect(() => {
    const restore = () => showRoute(readRoute());
    const handleHash = () => { if (legacyPage(location.hash)) restore(); };
    window.addEventListener("popstate", restore);
    window.addEventListener("hashchange", handleHash);
    return () => {
      window.removeEventListener("popstate", restore);
      window.removeEventListener("hashchange", handleHash);
    };
  }, [showRoute]);

  const compareCases = (topic: string) => {
    navigate("podcast");
    setComparison(topic);
  };

  const selectCause = useCallback((cause: Cause) => {
    // Only the list opener owns the return position, not links inside the dialog.
    returnScrollY.current = window.scrollY;
    returnFocusElement.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setSelectedCause(cause);
  }, []);

  const selectSymptom = useCallback((entry: SymptomEntry, presentationId?: string) => {
    goTo("symptoms", entry.id, presentationId);
  }, [goTo]);

  const selectCategory = useCallback((category: CauseCategory, symptomId?: string) => {
    goTo("app", symptomId);
    setTargetCategory(category);
  }, [goTo]);

  const closeCauseDetail = useCallback(() => {
    setSelectedCause(null);
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: returnScrollY.current, behavior: "instant" });
      returnFocusElement.current?.focus({ preventScroll: true });
    });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white text-clinical-text">
      <Header currentPage={page} symptomId={selectedSymptomId} onNavigate={navigate} />
      <InstallHelp />
      <OfflineBanner />
      <UpdateBanner />
      {(page === "home" || (page === "app" && !selectedSymptomId)) && (
        <div className={page === "home" ? "comic-strip" : "comic-strip compact"} role="region" aria-label="Das Merkwort">
          <img src={import.meta.env.BASE_URL + "tante-piav-header.png"} width={1773} height={406}
            alt="TANTE PIAV: Trauma, Autoimmun, Neoplastisch, Toxisch-medikamentös, Endokrin-metabolisch, Psychosomatisch/psychiatrisch, Infektion, Angeboren, Vaskulär/kardiovaskulär." />
        </div>
      )}
      <div className="flex-1">
        <Suspense fallback={<PageLoader />}>
          {page === "podcast" ? (
            <PodcastPage onSelectCause={selectCause} comparison={comparison} onSelectSymptom={selectSymptom} onSelectCategory={selectCategory} />
          ) : page === "about" ? (
            <AboutPage />
          ) : page === "home" ? (
            <StartPage
              onNavigate={navigate}
              onExplore={(symptomId, presentationId) => goTo("symptoms", symptomId, presentationId)}
              onSearch={(target, term) => {
                goTo(target.page, target.symptomId, target.presentationId);
                if (!target.symptomId) setQuery(term);
              }}
            />
          ) : page === "symptoms" ? (
            <SymptomsPage
              presentationId={route.presentationId}
              onPresentationChange={choosePresentation}
              focused={!!focusedId}
              onNavigate={navigate}
              onActiveChange={selectInline}
              onSearchCauses={(term) => {
                goTo("app");
                setQuery(term);
              }}
              onQueryChange={setQuery}
              onSelectCategory={selectCategory}
              onSelectCause={selectCause}
              onSelectSymptom={selectSymptom}
              query={query}
              selectedSymptomId={selectedSymptomId}
            />
          ) : (
            <HomePage
              presentationId={route.presentationId}
              onPresentationChange={choosePresentation}
              symptomId={selectedSymptomId}
              onClearSymptom={() => selectInline(null)}
              onCompare={compareCases}
              targetCategory={targetCategory}
              filters={filters}
              onFiltersChange={setFilters}
              onQueryChange={setQuery}
              onSelectCause={selectCause}
              onSelectSymptom={selectSymptom}
              query={query}
            />
          )}
          <PageReady path={page + (focusedId ?? "")} />
        </Suspense>
      </div>
      {selectedCause ? (
        <Suspense fallback={null}>
          <CauseDetailPage
            symptomId={selectedSymptomId}
            presentationId={route.presentationId}
            cause={selectedCause}
            onSelectSymptom={selectSymptom}
            onClose={closeCauseDetail}
            onSelectCause={setSelectedCause}
          />
        </Suspense>
      ) : null}
      <Footer onNavigate={navigate} />
    </div>
  );
}

function PageLoader() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 text-sm text-clinical-muted" role="status">
      Ansicht wird geladen ...
    </div>
  );
}
