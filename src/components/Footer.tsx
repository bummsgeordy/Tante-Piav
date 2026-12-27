import { ExternalLink, MessageSquare } from "lucide-react";
import type { PageId } from "../types/navigation";
import { SiteLink } from "./SiteLink";

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  function onAbout() {
    onNavigate("about");
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  return (
    <footer className="project-footer" data-tool="piav">
      <div className="project-feedback">
        <p>Fehler entdeckt oder eine Idee zur Verbesserung?</p>
        <a href="https://github.com/bummsgeordy/Tante-Piav/issues/new" target="_blank" rel="noopener noreferrer"><MessageSquare size={16} aria-hidden />Schreib mir auf GitHub</a>
        <small>Bitte keine Patientendaten veröffentlichen.</small>
      </div>
      <div className="project-links">
        <strong>TANTE PIAV</strong>
        <SiteLink page="about" onNavigate={onAbout}>Über das Projekt</SiteLink>
        <a href="https://engert.me/" referrerPolicy="no-referrer">Weitere Projekte auf engert.me <ExternalLink size={16} aria-hidden /></a>
        <a href="https://denkfabrikmedizin.de/" target="_blank" rel="noopener noreferrer">Denkfabrik Medizin <ExternalLink size={16} aria-hidden /></a>
        <a href="https://github.com/bummsgeordy/Tante-Piav" target="_blank" rel="noopener noreferrer">Open Source auf GitHub <ExternalLink size={16} aria-hidden /></a>
        <a href="https://github.com/bummsgeordy/Tante-Piav/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">MIT-Lizenz</a>
      </div>
    </footer>
  );
}
