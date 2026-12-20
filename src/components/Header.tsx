import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChartNoAxesCombined, ChevronDown } from "lucide-react";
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

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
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

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: Event) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const close = () => setOpen(false);
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    };
    document.addEventListener("click", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    window.addEventListener("hashchange", close);
    window.addEventListener("pageshow", close);
    return () => {
      document.removeEventListener("click", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("hashchange", close);
      window.removeEventListener("pageshow", close);
    };
  }, [open]);

  function go(id: PageId) {
    if (open) toggle.current?.focus();
    setOpen(false);
    if (id === currentPage) window.scrollTo({ top: 0, behavior: "instant" });
    else onNavigate(id);
  }

  const currentLabel = navItems.find(item => item.id === currentPage)?.label;
  return (
    <header className="site-header ready z-[45]" data-tool="piav" ref={headerRef}>
      <nav aria-label="Hauptnavigation">
        <button type="button" className="site-home" aria-label="TANTE PIAV" title="Zur Startseite"
          onClick={() => go("home")}>
          <img alt="" src={`${import.meta.env.BASE_URL}favicon.svg`} width="38" height="38" />
          <span><small>Klinisch denken</small>TANTE PIAV</span>
        </button>
        <button type="button" className="site-menu" aria-controls="sitePanel" aria-expanded={open}
          aria-label={`Navigation: ${currentLabel}`} ref={toggle} onClick={() => setOpen(!open)}>
          {currentLabel}<ChevronDown size={18} aria-hidden="true" />
        </button>
        <div className="site-panel" id="sitePanel">
          <div id="siteLinks">
            {navItems.map(item => (
              <button
                aria-current={currentPage === item.id ? "page" : undefined}
                key={item.id}
                onClick={() => go(item.id)}
                type="button"
              >
                {item.label}
              </button>
            ))}
          </div>
          <a className="site-partner" href="https://likelihood.engert.me/" title="Verdachtsdiagnose prüfen: Was ändert ein Befund?"
            referrerPolicy="no-referrer" onClick={() => setOpen(false)}>
            <ChartNoAxesCombined size={18} aria-hidden="true" /> LikelihoodMD <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </nav>
    </header>
  );
}
