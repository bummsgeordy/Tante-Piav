import { ChevronRight, Plus } from "lucide-react";
import type { CauseGroup } from "../data/categories";
import type { CauseCategory } from "../types/medical";

interface CollapsibleAcronymNavProps {
  activeCategory?: CauseCategory;
  available: Set<CauseCategory>;
  categories: CauseGroup[];
  onSelect: (category: CauseCategory) => void;
}

export function CollapsibleAcronymNav({
  activeCategory,
  available,
  categories,
  onSelect
}: CollapsibleAcronymNavProps) {
  return (
    <section
      aria-label="TANTE PIAV ausgeschrieben"
      className="rounded-lg border border-clinical-line bg-white shadow-sm"
      id="acronym-nav-expanded"
    >
      <div className="grid divide-y divide-clinical-line">
        {categories.map((category) => (
          <button
            className={`group disabled:opacity-50 grid min-w-0 grid-cols-[2.25rem_minmax(0,1fr)_auto] items-center gap-3 px-3 py-2 text-left transition hover:bg-teal-50 focus:outline-none focus:ring-4 focus:ring-inset focus:ring-teal-100 ${
              activeCategory === category.id ? "bg-teal-50" : "bg-white"
            }`}
            disabled={!available.has(category.id)}
            aria-current={activeCategory === category.id ? "location" : undefined}
            key={category.id}
            onClick={() => onSelect(category.id)}
            type="button"
          >
            <Letter active={activeCategory === category.id} category={category} compact={false} />
            <span className="min-w-0">
              <span className="block break-words font-bold text-clinical-ink">
                {category.title}
              </span>
              <span className="mt-0.5 block break-words text-xs leading-4 text-clinical-muted">
                {category.subtitle}
              </span>
            </span>
            <ChevronRight
              aria-hidden="true"
              className="shrink-0 text-clinical-muted transition group-hover:translate-x-0.5"
              size={17}
            />
          </button>
        ))}
      </div>
    </section>
  );
}

interface CollapsedAcronymRailProps extends CollapsibleAcronymNavProps {
  isVisible: boolean;
  scoped: boolean;
  variant: "desktop" | "mobile";
}

export function CollapsedAcronymRail({
  activeCategory,
  available,
  categories,
  isVisible,
  scoped,
  onSelect,
  variant
}: CollapsedAcronymRailProps) {
  const isDesktop = variant === "desktop";

  return (
    <nav
      aria-label="TANTE PIAV reduzierte Abschnittsnavigation"
      className={`${scoped ? "sticky" : "fixed"} ${isDesktop ? "hidden lg:z-40 lg:flex lg:w-14 lg:flex-col lg:gap-1 lg:max-h-[calc(100dvh-var(--app-header-height)-1.5rem)] lg:overflow-y-auto" : "left-0 right-0 z-30 grid grid-flow-col auto-cols-fr gap-0.5 border-y border-clinical-line bg-white/95 px-2 py-2 shadow-sm backdrop-blur sm:px-5 lg:hidden"} transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${
        isVisible
          ? "pointer-events-auto translate-x-0 translate-y-0 scale-100 opacity-100"
          : "pointer-events-none -translate-y-3 scale-95 opacity-0 lg:-translate-x-8 lg:translate-y-0"
      }`}
      aria-hidden={!isVisible}
      style={
        isDesktop
          ? {
              left: scoped ? undefined : "max(1rem, calc((100vw - 80rem) / 2 + 1.5rem))",
              top: "calc(var(--app-header-height) + 0.75rem)"
            }
          : { top: "calc(var(--app-header-height) - 1px)" }
      }
    >
      {categories.filter(category => category.acronym || available.has(category.id)).map((category, index) => (
        <button
          aria-label={`Zu ${category.title} springen`}
          aria-current={activeCategory === category.id ? "location" : undefined}
          className="min-w-0 shrink-0 rounded-lg disabled:opacity-40 focus-visible:outline-offset-[-3px] focus-visible:outline-white"
          disabled={!available.has(category.id)}
          key={category.id}
          onClick={() => onSelect(category.id)}
          style={{ transitionDelay: isVisible ? `${index * 18}ms` : "0ms" }}
          tabIndex={isVisible ? 0 : -1}
          title={category.title}
          type="button"
        >
          <Letter active={activeCategory === category.id} category={category} compact />
        </button>
      ))}
    </nav>
  );
}

function Letter({
  active,
  category,
  compact
}: {
  active: boolean;
  category: CauseGroup;
  compact: boolean;
}) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-lg font-black text-white transition ${
        compact ? "mx-auto h-9 w-full max-w-10 text-base sm:h-10 lg:h-[clamp(2rem,calc((100dvh-var(--app-header-height)-4rem)/10),3.5rem)] lg:max-w-14 lg:text-xl" : "h-9 w-9 text-lg"
      } ${active ? "bg-clinical-accent" : "bg-clinical-ink"}`}
    >
      {category.acronym ?? <Plus size={19} aria-hidden />}
    </span>
  );
}
