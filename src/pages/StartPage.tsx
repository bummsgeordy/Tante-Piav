import { Activity, ArrowRight, ArrowUpRight, ChevronRight, ClipboardCheck, GitFork, HeartPulse, Layers, Podcast, Search } from "lucide-react";
import type { PageId } from "../types/navigation";
import { SiteLink } from "../components/SiteLink";
import { examples } from "../utils/routes";

interface StartPageProps {
  onNavigate: (page: PageId) => void;
  onExplore: (symptomId: string) => void;
}

export function StartPage({ onNavigate, onExplore }: StartPageProps) {
  return (
    <main className="diagnostic-start" data-tool="piav">
      <div className="start-lead">
        <div className="start-wrap">
          <div className="start-intro">
            <h1>Welche Ursachen kommen infrage?</h1>
            <p>Als niedergelassener Internist, Endokrinologe und Diabetologe frage ich mich oft: Was könnte die Beschwerden meiner Patientinnen und Patienten noch erklären? Gerade wenn eine Diagnose naheliegt, hilft mir ein zweiter Blick.</p>
            <p>Im Podcast <a href="https://denkfabrikmedizin.de/">Denkfabrik Medizin</a> stellen Dr. Ingo Krenz und Dr. Andreas Klinge mit TANTE PIAV neun Ursachengruppen vor. Um Differenzialdiagnosen in der Praxis systematisch durchzugehen, habe ich diese unabhängige Kartensammlung entwickelt. <SiteLink page="about" onNavigate={() => onNavigate("about")}>Mehr über das Projekt</SiteLink></p>
            <div className="start-subject"><GitFork size={19} aria-hidden />Schritt 1 · Vom Symptom zur Verdachtsdiagnose</div>
            <p>Du beginnst mit einem <strong>Symptom</strong> wie Atemnot. Welche Ursachen passen dazu? Welche Alternativen solltest du bedenken, bevor du dich auf eine Verdachtsdiagnose festlegst?</p>
            <p><strong>Schritt 2:</strong> Wie lässt sich dein Verdacht bestätigen oder die Erkrankung ausschließen? <a href="https://likelihood.engert.me/" referrerPolicy="no-referrer">LikelihoodMD</a> zeigt, was die körperliche Untersuchung und bei Bedarf ein weiterer Test zur Klärung beitragen.</p>
            <div className="start-actions">
              <SiteLink page="symptoms" className="start-action" onNavigate={() => onNavigate("symptoms")}>
                <Search size={19} aria-hidden /> Symptome und Befunde
              </SiteLink>
              <SiteLink page="app" className="start-preview" onNavigate={() => onNavigate("app")}>
                TANTE-PIAV-Schema erkunden <ArrowRight size={19} aria-hidden />
              </SiteLink>
            </div>
          </div>
        </div>
      </div>
      <div className="start-wrap">
        <section className="start-section" aria-labelledby="examples">
          <h2 id="examples">Vier Fragen aus der Praxis</h2>
          <div className="start-lines">
            {examples.map(({ id, label, question }) => (
              <SiteLink page="symptoms" symptomId={id} key={id} onNavigate={() => onExplore(id)}>
                <strong>{label}</strong><span>{question}</span><ChevronRight size={19} aria-hidden />
              </SiteLink>
            ))}
          </div>
        </section>
        <section className="start-section" aria-labelledby="explore">
          <h2 id="explore">Zum Vertiefen und Vergleichen</h2>
          <div className="start-lines">
            <SiteLink page="app" onNavigate={() => onNavigate("app")}>
              <strong><Layers size={19} aria-hidden /> App</strong>
              <span>Gehe TANTE PIAV Buchstabe für Buchstabe durch oder stöbere in den Ursachenkarten.</span>
              <ChevronRight size={19} aria-hidden />
            </SiteLink>
            <SiteLink page="podcast" onNavigate={() => onNavigate("podcast")}>
              <strong><Podcast size={19} aria-hidden /> Podcast</strong>
              <span>Vergleiche Fälle aus der Denkfabrik Medizin. Die passenden Folgen findest du auch bei den Symptomen.</span>
              <ChevronRight size={19} aria-hidden />
            </SiteLink>
          </div>
        </section>
        <section className="start-section path-section" aria-labelledby="path-title">
          <h2 id="path-title">Zwei Werkzeuge, ein Diagnoseweg</h2>
          <p className="path-example">Bei Atemnot vermute ich zum Beispiel eine Herzinsuffizienz. Was höre ich beim Abhören des Herzens? Welche Frage könnte ein zusätzlicher Labortest noch klären?</p>
          <div className="diagnostic-path">
            <div className="path-stop">
              <Activity size={19} aria-hidden />
              <div><strong>Symptom</strong>Atemnot</div>
            </div>
            <div className="path-step" data-tool="piav" aria-current="step">
              <span><img src={import.meta.env.BASE_URL + "favicon.svg"} alt="" width="20" height="20" />TANTE PIAV</span><small>Hier bist du</small>
            </div>
            <div className="path-stop">
              <HeartPulse size={19} aria-hidden />
              <div><strong>Verdachtsdiagnose</strong>Herzinsuffizienz?</div>
            </div>
            <a className="path-step" data-tool="likelihood" href="https://likelihood.engert.me/" referrerPolicy="no-referrer">
              <span><img src={import.meta.env.BASE_URL + "likelihood.svg"} alt="" width="20" height="20" />LikelihoodMD <ArrowUpRight size={19} aria-hidden /></span>
            </a>
            <div className="path-stop">
              <ClipboardCheck size={19} aria-hidden />
              <div><strong>Diagnose oder Ausschluss</strong>Reichen die Befunde aus?</div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
