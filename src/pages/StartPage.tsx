import { Activity, ArrowUpRight, ChevronRight, ClipboardCheck, HeartPulse, Layers, List, Podcast } from "lucide-react";
import type { PageId } from "../types/navigation";
import { SiteLink } from "../components/SiteLink";
import { StartSearch } from "../components/StartSearch";
import { examples, type Route } from "../utils/routes";

interface StartPageProps {
  onNavigate: (page: PageId) => void;
  onExplore: (symptomId: string, presentationId?: string) => void;
  onSearch: (route: Route, query: string) => void;
}

export function StartPage({ onNavigate, onExplore, onSearch }: StartPageProps) {
  return (
    <main className="diagnostic-start" data-tool="piav">
      <div className="start-lead">
        <div className="start-wrap">
          <div className="start-intro">
            <h1>Welche Ursachen kommen infrage?</h1>
            <p>Starte mit einem Symptom oder Befund. Die neun Buchstaben von <strong>TANTE PIAV</strong> helfen dir, mögliche Differenzialdiagnosen systematisch durchzugehen.</p>
            <div className="start-tools">
              <div className="min-w-0"><StartSearch onSearch={onSearch} /></div>
              <div className="start-actions">
                <SiteLink page="symptoms" onNavigate={() => onNavigate("symptoms")}>
                  <List size={19} aria-hidden /> Alle Symptome
                </SiteLink>
                <SiteLink page="app" onNavigate={() => onNavigate("app")}>
                  <Layers size={19} aria-hidden /> App: Schema
                </SiteLink>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="start-wrap">
        <section className="start-section" aria-labelledby="examples">
          <h2 id="examples">Vier Fragen aus der Praxis</h2>
          <div className="start-lines">
            {examples.map(({ id, label, question, presentationId }) => (
              <SiteLink page="symptoms" symptomId={id} key={id} data-context-link={presentationId ? "" : undefined}
                onNavigate={() => onExplore(id, presentationId)}>
                <strong>{label}</strong><span>{question}</span><ChevronRight size={19} aria-hidden />
              </SiteLink>
            ))}
          </div>
        </section>
        <section className="start-section path-section" aria-labelledby="path-title">
          <h2 id="path-title">Zwei Werkzeuge, ein Diagnoseweg</h2>
          <p className="path-example">Bei Atemnot ist Herzinsuffizienz eine mögliche Erklärung. Wie verändert ein Untersuchungsbefund oder ein Labortest die Wahrscheinlichkeit dieser Verdachtsdiagnose? Das zeigt LikelihoodMD.</p>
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
              <div><strong>Wahrscheinlichkeit danach</strong>Reichen die Befunde aus?</div>
            </div>
          </div>
        </section>
        <section className="start-section start-origin" aria-labelledby="origin">
          <h2 id="origin">Die Idee hinter den Karten</h2>
          <p>Als niedergelassener Internist, Endokrinologe und Diabetologe finde ich besonders spannend, was neben der ersten Verdachtsdiagnose noch infrage kommt. Das Schema TANTE PIAV von Dr. Ingo Krenz und Dr. Andreas Klinge aus dem Podcast <a href="https://denkfabrikmedizin.de/">Denkfabrik Medizin</a> hat mich zu dieser unabhängigen Kartensammlung inspiriert.</p>
          <div className="start-actions">
            <SiteLink page="podcast" onNavigate={() => onNavigate("podcast")}><Podcast size={19} aria-hidden /> Fälle aus dem Podcast</SiteLink>
            <SiteLink page="about" onNavigate={() => onNavigate("about")}>Über das Projekt <ChevronRight size={18} aria-hidden /></SiteLink>
          </div>
        </section>
      </div>
    </main>
  );
}
