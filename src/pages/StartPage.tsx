import { ArrowRight, ChartNoAxesCombined, ChevronRight, ExternalLink, Layers, MessageSquare, Podcast, Search } from "lucide-react";
import type { PageId } from "../types/navigation";

interface StartPageProps {
  onNavigate: (page: PageId) => void;
  onExplore: (symptomId: string) => void;
}

const examples = [
  ["dyspnoe-luftnot", "Atemnot"],
  ["muedigkeit-leistungsknick", "Müdigkeit"],
  ["gewichtszunahme-oedeme", "Geschwollene Beine"],
  ["brustschmerz", "Brustschmerz"]
];

export function StartPage({ onNavigate, onExplore }: StartPageProps) {
  return (
    <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <h1 className="text-2xl font-bold text-clinical-ink sm:text-3xl">Vom Symptom zur Differenzialdiagnose</h1>
      <p className="mt-3 max-w-3xl leading-7">
        Als Internist, Diabetologe und Endokrinologe finde ich an der Medizin besonders spannend,
        wie aus einzelnen Hinweisen eine Diagnose entsteht. Inspiriert hat mich der Podcast{" "}
        <a className="font-semibold text-clinical-accentDark underline underline-offset-2" href="https://denkfabrikmedizin.de/">Denkfabrik Medizin</a>{" "}
        von Dres. Ingo Krenz und Andreas Klinge. Ihr Akronym <strong>TANTE PIAV</strong> ordnet mögliche
        Ursachen in neun Gruppen. Daraus habe ich diese unabhängige Kartensammlung entwickelt.
      </p>
      <div className="my-6 grid gap-5 border-y border-clinical-line py-5 sm:grid-cols-[3fr_2fr] sm:gap-10">
        <div>
          <h2 className="text-lg font-bold text-clinical-ink">Mein Tipp: mit einem Symptom beginnen</h2>
          <p className="mb-4 mt-1 leading-6">
            Folge den verknüpften Karten von der Beschwerde zu den Erkrankungen, die infrage kommen.
          </p>
          <button type="button" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-clinical-accent px-4 font-semibold text-white hover:bg-clinical-accentDark"
            onClick={() => onNavigate("symptoms")}>
            <Search size={18} aria-hidden="true" /> Symptome und Befunde
          </button>
        </div>
        <div className="grid grid-cols-2 content-center gap-x-4 sm:grid-cols-1">
          {examples.map(([id, title]) => (
            <button type="button" key={id} onClick={() => onExplore(id)}
              className="flex min-h-11 items-center justify-between gap-1 border-b border-clinical-line text-left text-sm font-semibold text-clinical-accentDark hover:underline sm:last:border-b-0">
              {title}<ChevronRight size={16} aria-hidden="true" className="shrink-0" />
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-3 sm:gap-8">
        <section>
          <h2>
            <button type="button" onClick={() => onNavigate("app")} className="flex min-h-11 items-center gap-2 font-bold text-clinical-accentDark hover:underline">
              <Layers size={19} aria-hidden="true" /> App <ArrowRight size={16} aria-hidden="true" />
            </button>
          </h2>
          <p className="text-sm leading-6">Gehe anschließend TANTE PIAV Buchstabe für Buchstabe durch: Welche Ursache fehlt noch? Auch ohne konkrete Frage kannst du hier stöbern.</p>
        </section>
        <section>
          <h2>
            <button type="button" onClick={() => onNavigate("podcast")} className="flex min-h-11 items-center gap-2 font-bold text-clinical-accentDark hover:underline">
              <Podcast size={19} aria-hidden="true" /> Podcast <ArrowRight size={16} aria-hidden="true" />
            </button>
          </h2>
          <p className="text-sm leading-6">Ich habe alle bis zum 20. Dezember 2026 veröffentlichten Folgen durchgearbeitet. Bei den passenden Symptomen findest du Links zu den jeweiligen Folgen.</p>
        </section>
        <section>
          <h2>
            <a href="https://likelihood.engert.me/" className="flex min-h-11 items-center gap-2 font-bold text-clinical-accentDark hover:underline">
              <ChartNoAxesCombined size={19} aria-hidden="true" /> Testgüte <ExternalLink size={16} aria-hidden="true" />
            </a>
          </h2>
          <p className="text-sm leading-6">Wie verändert ein Testergebnis die Wahrscheinlichkeit einer Diagnose? Auf likelihood.engert.me kannst du das mit Likelihood-Ratios selbst durchrechnen.</p>
        </section>
      </div>
      <p className="mt-6 border-t border-clinical-line pt-4 text-sm leading-6">
        Fehler entdeckt oder eine Idee zur Verbesserung?{" "}
        <a href="https://github.com/bummsgeordy/Tante-Piav/issues/new" className="inline-flex items-center gap-1 font-semibold text-clinical-accentDark hover:underline">
          <MessageSquare size={15} aria-hidden="true" /> Schreib mir auf GitHub.
        </a>{" "}
        Bitte ohne Patientendaten.
      </p>
    </main>
  );
}
