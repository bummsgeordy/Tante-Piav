import { AttributionBox } from "../components/AttributionBox";
import { DisclaimerBox } from "../components/DisclaimerBox";
import { CONTENT_VERSION } from "../data/contentReview";

export function AboutPage() {
  return (
    <main className="project-about" data-tool="piav">
      <h1>Über das Projekt</h1>
      <p>Ich bin niedergelassener Facharzt für Innere Medizin mit den Schwerpunkten Endokrinologie und Diabetologie. Wenn mir im Gespräch gleich eine Diagnose einfällt, frage ich mich: Was könnte die Beschwerden noch erklären? Was würde ich übersehen, wenn ich bei meiner ersten Idee bleibe?</p>
      <p>Für meinen Praxisalltag habe ich diese Kartensammlung zum <strong>TANTE-PIAV-Schema</strong> entwickelt. Die neun Ursachengruppen helfen mir, auch an Erklärungen zu denken, die mir nicht sofort einfallen.</p>
      <section>
        <h2>Vom Symptom zur Verdachtsdiagnose</h2>
        <p>Bei Atemnot gehe ich zum Beispiel verschiedene Ursachen durch. Welche davon zur Vorgeschichte und zu den Befunden passt, beurteile ich selbst. Die Reihenfolge der Karten sagt nichts darüber aus, welche Erkrankung im Einzelfall am wahrscheinlichsten ist.</p>
        <p>Wenn ich eine konkrete Erkrankung vermute, hilft mir <a href="https://likelihood.engert.me/" referrerPolicy="no-referrer">LikelihoodMD</a> beim nächsten Schritt: Wie stark spricht ein Befund für oder gegen meine Verdachtsdiagnose?</p>
      </section>
      <AttributionBox />
      <section>
        <h2>Wie die App entsteht</h2>
        <p>Ich gestalte die App und verantworte die Auswahl der Inhalte. Codex von OpenAI unterstützt mich bei der Programmierung, der Recherche und dem redaktionellen Quellenabgleich. Das ist keine ärztliche Fachfreigabe.</p>
      </section>
      <section>
        <h2>Warum ich das teile</h2>
        <p>Diese Kartensammlung ist mein privates, nicht kommerzielles Projekt. Hier teile ich meine Überlegungen und Arbeitsergebnisse mit allen, die sich für diagnostisches Denken interessieren. Die Seite ist kein journalistisches Angebot und bietet keine individuelle medizinische Beratung.</p>
        <p>Ich freue mich über Rückmeldungen, gerade wenn dir eine mögliche Ursache fehlt oder eine Karte missverständlich ist.</p>
      </section>
      <section>
        <h2>Datenstand und Prüfung</h2>
        <p>Inhaltsversion {CONTENT_VERSION}. Jede Karte nennt ihre Quellen und das Datum des letzten Quellenabgleichs. Die klinische Fachprüfung steht aus, sofern sie nicht ausdrücklich auf der Karte vermerkt ist. Entwürfe erscheinen weder in der Suche noch in der Übersicht.</p>
      </section>
      <DisclaimerBox />
    </main>
  );
}
