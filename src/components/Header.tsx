import { useEffect, useRef } from "react";
import { Layers, Podcast } from "lucide-react";
import type { PageId } from "../types/navigation";

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const navItems: Array<{ id: PageId; label: string }> = [
  { id: "home", label: "Startseite" },
  { id: "symptoms", label: "Symptome" },
  { id: "app", label: "App" },
  { id: "podcast", label: "Podcast" },
  { id: "about", label: "Über" }
];

const headerImageSrc = `${import.meta.env.BASE_URL}tante-piav-header.png`;

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) {
      return;
    }

    const updateHeaderHeight = () => {
      const nextHeight = Math.ceil(header.getBoundingClientRect().height);
      const currentHeight = Number.parseFloat(
        document.documentElement.style.getPropertyValue("--app-header-height")
      );
      document.documentElement.style.setProperty(
        "--app-header-height",
        `${nextHeight}px`
      );
      if (currentHeight !== nextHeight) {
        window.dispatchEvent(new CustomEvent("tante-piav-header-resize", { detail: nextHeight }));
      }
    };

    updateHeaderHeight();
    const observer = new ResizeObserver(updateHeaderHeight);
    observer.observe(header);
    window.addEventListener("resize", updateHeaderHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateHeaderHeight);
    };
  }, []);

  return (
    <header
      className="sticky top-0 z-30 border-b border-clinical-line bg-white"
      ref={headerRef}
    >
      <div className="mx-auto grid max-w-7xl gap-2 px-3 py-1 md:grid-cols-[minmax(0,1fr)_auto] md:items-center sm:px-5 lg:gap-4 lg:px-6">
        <button
          aria-label="Zur Startseite"
          className="min-w-0 justify-self-stretch md:justify-self-start"
          onClick={() => onNavigate("home")}
          type="button"
        >
          <img
            alt="Projektinterne TANTE-PIAV-Illustration"
            className="h-20 w-full object-contain object-center md:object-left sm:h-24 lg:h-28"
            src={headerImageSrc}
          />
        </button>

        <nav
          aria-label="Hauptnavigation"
          className="flex flex-wrap items-center justify-between gap-y-1 md:justify-end lg:gap-1"
        >
          {navItems.map((item) => (
            <button
              aria-current={currentPage === item.id ? "page" : undefined}
              className={`inline-flex min-h-11 items-center gap-1 rounded-md px-0.5 text-[13px] min-[370px]:px-1.5 sm:px-3 sm:text-sm font-medium transition ${
                currentPage === item.id
                  ? "bg-clinical-ink text-white"
                  : "text-clinical-text hover:bg-slate-100"
              }`}
              key={item.id}
              onClick={() => onNavigate(item.id)}
              type="button"
            >
              {item.id === "app" && <Layers aria-hidden="true" size={16} className="hidden sm:block" />}
              {item.id === "podcast" && <Podcast aria-hidden="true" size={16} className="hidden sm:block" />}
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
