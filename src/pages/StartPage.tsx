import { ArrowRight, ArrowUpRight, ChevronRight, GitFork, Layers, MessageSquare, Podcast, Search } from "lucide-react";
import type { PageId } from "../types/navigation";
import "../diagnostic-start.css";

interface StartPageProps {
  onNavigate: (page: PageId) => void;
  onExplore: (symptomId: string) => void;
}

const examples = [
  ["dyspnoe-luftnot", "Atemnot", "Welche Ursachen kommen für plötzlich einsetzende Luftnot infrage?"],
  ["muedigkeit-leistungsknick", "Müdigkeit", "Die Leistungsfähigkeit lässt seit Wochen nach. In welche Richtungen kann ich weiterdenken?"],
  ["gewichtszunahme-oedeme", "Geschwollene Beine", "Welche Ursachen kommen bei einseitigen, welche bei beidseitigen Ödemen infrage?"],
  ["brustschmerz", "Brustschmerz", "Welche gefährlichen Ursachen darf ich bei der ersten Einschätzung nicht übersehen?"]
];

export function StartPage({ onNavigate, onExplore }: StartPageProps) {
  return (
    <main className="diagnostic-start" data-tool="piav">
      <div className="start-lead">
        <div className="start-wrap">
          <div className="start-intro">
            <div className="start-subject"><GitFork size={19} aria-hidden />Differenzialdiagnosen</div>
            <h1>Welche Ursachen kommen infrage?</h1>
            <p>Als Internist, Endokrinologe und Diabetologe frage ich mich oft: Was könnte die Beschwerden noch erklären? Gerade wenn eine Diagnose naheliegt, hilft mir ein zweiter Blick.</p>
            <p>Im Podcast <a href="https://denkfabrikmedizin.de/">Denkfabrik Medizin</a> stellen Dr. Ingo Krenz und Dr. Andreas Klinge mit <strong>TANTE PIAV</strong> neun Ursachengruppen vor. Daraus habe ich diese unabhängige Kartensammlung entwickelt.</p>
            <button type="button" className="start-action" onClick={() => onNavigate("symptoms")}>
              <Search size={19} aria-hidden /> Symptome und Befunde
            </button>
          </div>
          <div className="start-visual">
            <img src={`${import.meta.env.BASE_URL}tante-piav-header.png`} width={1773} height={406}
              alt="TANTE PIAV: Die neun Buchstaben stehen für neun Ursachengruppen." />
            <button type="button" className="start-preview" onClick={() => onNavigate("app")}>
              Alle neun Gruppen erkunden <ArrowRight size={19} aria-hidden />
            </button>
          </div>
        </div>
      </div>
      <div className="start-wrap">
        <section className="start-section" aria-labelledby="examples">
          <h2 id="examples">Vier Fragen aus der Praxis</h2>
          <div className="start-lines">
            {examples.map(([id, title, question]) => (
              <button type="button" key={id} onClick={() => onExplore(id)}>
                <strong>{title}</strong><span>{question}</span><ChevronRight size={19} aria-hidden />
              </button>
            ))}
          </div>
        </section>
        <section className="start-section" aria-labelledby="explore">
          <h2 id="explore">Zum Vertiefen und Vergleichen</h2>
          <div className="start-lines">
            <button type="button" onClick={() => onNavigate("app")}>
              <strong><Layers size={19} aria-hidden /> App</strong>
              <span>Gehe TANTE PIAV Buchstabe für Buchstabe durch oder stöbere in den Ursachenkarten.</span>
              <ChevronRight size={19} aria-hidden />
            </button>
            <button type="button" onClick={() => onNavigate("podcast")}>
              <strong><Podcast size={19} aria-hidden /> Podcast</strong>
              <span>Vergleiche Fälle aus der Denkfabrik Medizin. Die passenden Folgen findest du auch bei den Symptomen.</span>
              <ChevronRight size={19} aria-hidden />
            </button>
          </div>
        </section>
        <p className="start-note">Wie verändert ein Befund die Wahrscheinlichkeit einer Diagnose?{" "}
          <a href="https://likelihood.engert.me/" referrerPolicy="no-referrer">
            Testgüte mit LikelihoodMD erkunden <ArrowUpRight size={19} aria-hidden />
          </a>
        </p>
        <p className="mb-6 border-t border-clinical-line pt-4 text-sm leading-6">
          Fehler entdeckt oder eine Idee zur Verbesserung?{" "}
          <a href="https://github.com/bummsgeordy/Tante-Piav/issues/new" className="inline-flex items-center gap-1">
            <MessageSquare size={15} aria-hidden /> Schreib mir auf GitHub.
          </a>{" "}
          Bitte ohne Patientendaten.
        </p>
      </div>
    </main>
  );
}
