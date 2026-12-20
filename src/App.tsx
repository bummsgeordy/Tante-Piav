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

function pageFromHash(): PageId {
  const id = window.location.hash.slice(1);
  return id === "podcast" || id === "symptoms" || id === "about" || id === "app" ? id : "home";
}

export default function App() {
  const [page, setPage] = useState<PageId>(pageFromHash);
  const [comparison, setComparison] = useState("");
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<CauseFilters>(defaultFilters);
  const [selectedCause, setSelectedCause] = useState<Cause | null>(null);
  const [selectedSymptomId, setSelectedSymptomId] = useState<string | null>(null);
  const [targetCategory, setTargetCategory] = useState<CauseCategory | null>(null);
  const returnScrollY = useRef(0);
  const returnFocusElement = useRef<HTMLElement | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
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

  const navigate = useCallback((nextPage: PageId) => {
    const keepSymptom = (nextPage === "app" || nextPage === "symptoms") && selectedSymptomId !== null;
    if (nextPage === "home" || (nextPage !== page && keepSymptom)) setQuery("");
    if (nextPage === "home" || (nextPage !== page && nextPage === "app")) setFilters(defaultFilters);
    setSelectedCause(null);
    setTargetCategory(null);
    if (!keepSymptom) setSelectedSymptomId(null);
    setComparison("");
    setPage(nextPage);
  }, [page, selectedSymptomId]);

  useEffect(() => {
    const handleHash = () => navigate(pageFromHash());
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, [navigate]);

  useEffect(() => {
    if (page !== pageFromHash()) {
      window.history.pushState(null, "", page === "home" ? window.location.pathname : `#${page}`);
    }
  }, [page]);

  const compareCases = (topic: string) => {
    navigate("podcast");
    setComparison(topic);
  };

  const selectCause = useCallback((cause: Cause) => {
    if (!selectedCause) {
      returnScrollY.current = window.scrollY;
      returnFocusElement.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    setSelectedCause(cause);
  }, [selectedCause]);

  const selectSymptom = useCallback((entry: SymptomEntry) => {
    setSelectedCause(null);
    setQuery("");
    setSelectedSymptomId(entry.id);
    setPage("symptoms");
  }, []);

  const selectCategory = useCallback((category: CauseCategory, symptomId?: string) => {
    setSelectedCause(null);
    setSelectedSymptomId(symptomId ?? null);
    setQuery("");
    setFilters(defaultFilters);
    setTargetCategory(category);
    setPage("app");
  }, []);

  const closeCauseDetail = useCallback(() => {
    setSelectedCause(null);
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: returnScrollY.current, behavior: "instant" });
      returnFocusElement.current?.focus({ preventScroll: true });
    });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white text-clinical-text">
      <Header currentPage={page} onNavigate={navigate} />
      <InstallHelp />
      <OfflineBanner />
      <UpdateBanner />
      {(page === "home" || (page === "app" && !selectedSymptomId)) && (
        <div className={page === "home" ? "comic-strip" : "comic-strip compact"}>
          <img src={`${import.meta.env.BASE_URL}tante-piav-header.png`} width={1773} height={406}
            alt="TANTE PIAV: Die neun Buchstaben stehen für neun Ursachengruppen." />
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
              onExplore={(symptomId) => {
                navigate("symptoms");
                setSelectedSymptomId(symptomId);
              }}
            />
          ) : page === "symptoms" ? (
            <SymptomsPage
              onActiveChange={setSelectedSymptomId}
              onSearchCauses={(term) => {
                navigate("app");
                setSelectedSymptomId(null);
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
              symptomId={selectedSymptomId}
              onClearSymptom={() => setSelectedSymptomId(null)}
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
        </Suspense>
      </div>
      {selectedCause ? (
        <Suspense fallback={null}>
          <CauseDetailPage
            cause={selectedCause}
            onSelectSymptom={selectSymptom}
            onClose={closeCauseDetail}
            onSelectCause={selectCause}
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
