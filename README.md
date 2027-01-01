# tante-piav

Statische Web-App als medizinische Gedankenstütze für Differenzialdiagnosen anhand des Akronyms **TANTE PIAV**.

Die App richtet sich an Ärztinnen, Ärzte und medizinisch Lernende. Sie ist kein Lehrbuch, sondern eine klinisch nutzbare Denkhilfe: Ursachen werden entlang der ätiologischen Hauptstruktur sortiert, können lokal durchsucht und nach Fachgebiet, Häufigkeit und Dringlichkeit gefiltert werden. Zusätzlich gibt es eine eigene Seite für die symptom- und befundorientierte Einstiegsebene.

Die [Startseite](https://piav.engert.me/) bietet eine lokale Suche, vier Beispiele und direkte Wege zu
[Symptomen und Befunden](https://piav.engert.me/symptome/) oder zum [Schema](https://piav.engert.me/schema/).
Ein eindeutiger Symptomname wie „Luftnot“ öffnet die zugehörige Karte. Bei mehrdeutigen
Begriffen bleibt die Auswahl beim Nutzer. Nach der Auswahl eines Symptoms führt **App** zu
den passenden Ursachen nach TANTE PIAV. Freie Suchbegriffe stehen nicht in der URL.
[Podcast](https://piav.engert.me/podcast/) und [Über](https://piav.engert.me/ueber/) ergänzen die Navigation.

Unter **Klinisch denken** ergänzen sich zwei Werkzeuge: TANTE PIAV führt vom Symptom zur Verdachtsdiagnose. [LikelihoodMD](https://likelihood.engert.me/) zeigt, wie stark Befunde den Verdacht stützen oder entkräften. Ob das zur Diagnose oder zum Ausschluss reicht, ist klinisch zu beurteilen. Beim Projektwechsel werden keine Eingaben übertragen.

## Würdigung und Attribution

Das Akronym TANTE PIAV wurde durch Dres. Ingo Krenz und Andreas Klinge im Podcast Denkfabrik Medizin bekannt gemacht und didaktisch ausgearbeitet. Dieses Projekt versteht sich als ergänzende, offene Gedankenstütze und als Dank an die Kollegen und ihren Podcast. Es ist ein unabhängiges Open-Source-Projekt und kein offizielles Angebot, kein Auftrag und keine Veröffentlichung des Podcasts. Es ersetzt keine ärztliche Beurteilung, keine Leitlinie und keine individuelle Diagnostik- oder Therapieentscheidung.

- Podcast: [Denkfabrik Medizin](https://denkfabrikmedizin.de/)
- Einordnung: unabhängiges, nicht-kommerzielles Open-Source-Projekt
- Der Begriff TANTE PIAV wird nicht als eigene Erfindung dieses Projekts dargestellt.
- Logos oder geschützte Grafiken des Podcasts werden nicht verwendet.

## Podcast und Gesamtliste

Stand 01.01.2027: Der [RSS-Feed von Denkfabrik Medizin](https://denkfabrik-medizin.podigee.io/feed/mp3)
enthielt die Folgen 1 bis 53 und einen Trailer. Unter **Podcast → Folgen** gibt es zu jedem Eintrag
Thema, Format und einen direkten Link zum Anhören. Wo vorhanden, stehen Symptome und Zahl der
Ursachengruppen in der Übersicht. Die ausklappbaren Lernnotizen enthalten den Denkweg und die Fallauflösung bzw. ein Fazit.
Die Suche berücksichtigt auch die Auflösung. Zeitmarken sind Näherungen und können je nach
Ausgabe der Audiodatei abweichen.

- **TANTE PIAV**: 20 Folgen mit ausdrücklichem Durchgang. Aufgeführt ist eine Auswahl der diskutierten Möglichkeiten, kein wörtliches Protokoll.
- **Fall**: 11 weitere Fallfolgen mit eigener redaktioneller Zuordnung zum Schema.
- **Übrige 22 Folgen und Trailer**: Methoden, Studien, Beobachtungen und Gespräche ohne erfundene Fallauflösung oder nachträglich unterstellten Akronym-Durchgang.

**Podcast → Gesamtliste** ordnet die Beispiele aus der aktuellen Auswahl den neun Kategorien zu.
Jeder Eintrag führt zur betreffenden Folge. Die Anzahl der Diskussionen sagt nichts über die
medizinische Wahrscheinlichkeit aus. Die Fragen zum Denkweg beziehen auch die Methodenfolgen ein.
Ein Beispiel zum Vergleichen: nach `Nachtschweiß` suchen und die Folgen 7, 41 und 43 öffnen.

Die neueste Folge steht oben. Ein Link wie [Folge 53](https://piav.engert.me/podcast/#episode-53)
öffnet direkt die Lernnotiz, ohne die Fallauflösung vorwegzunehmen. Hier ergänzen neurologische
Überlegungen die neun Gruppen. Die orthostatische Synkope bleibt eine Arbeitshypothese.
Der Nachtrag zur weiterhin ungeklärten Diarrhö ist bei Folge 51 verknüpft.

Grundlage sind die Folgenbeschreibungen und lokal automatisch erstellte deutsche Transkripte.
Die betreffenden Gesprächsstellen wurden gezielt ausgewertet, nicht vollständig gegen das Audio
abgehört. Fehler bei Verneinungen, Fachbegriffen und der Zuordnung bleiben möglich. Fallhypothesen,
Ausgang und ergänzende Fachhinweise sind getrennt. Weder die Notizen noch die Synthese sind vom
Podcast autorisiert oder klinisch freigegeben.

### Abgleich mit den medizinischen Karten

Der ursprüngliche Podcastabgleich ergänzte 217 Ursachen und 47 Symptome bzw. Befunde.
Zum [redaktionellen Abgleich vom 20.12.2026](docs/medizinische-pruefung.md) lagen
365 Ursachen und 68 Symptome, Befunde und Syndrome vor. Die
[Projektprüfung vom 27.12.2026](docs/projektpruefung-2026-12-27.md) ergänzt 13
Ursachenkarten. Zwei weitere Karten zu den Atemwegen aus dem
[Praxisabgleich vom 31.12.2026](docs/praxisfragen-2026-12-31.md) und die neue Karte
zum Vorhofmyxom aus Folge 53 ergeben **381 Ursachen und 68 Symptom- und Befundkarten**.
52 Folgen haben redaktionelle Kartenbezüge. Der Trailer und der tiermedizinische Fall
in Folge 32 bleiben als Lernnotizen erhalten, ohne Zuordnung zu humanmedizinischen Karten.

Quellenabgleich zu Folge 53 (01.01.2027, klinische Freigabe ausstehend):
[NICE CG109](https://www.nice.org.uk/guidance/cg109), die [Synkopenkohorte von de Ruiter et al.](https://pubmed.ncbi.nlm.nih.gov/28520944/),
die [Fallserie zum Vorhofmyxom](https://pubmed.ncbi.nlm.nih.gov/11388092/) und
[CDC zur Lyme-Karditis](https://www.cdc.gov/lyme/hcp/clinical-care/lyme-carditis.html).
Lokal mit StatPearls abgeglichen: [Syncope](https://www.ncbi.nlm.nih.gov/books/NBK442006/),
[Orthostatic Hypotension](https://www.ncbi.nlm.nih.gov/books/NBK448192/),
[Atrial Myxoma](https://www.ncbi.nlm.nih.gov/books/NBK556040/) und
[Lyme Carditis](https://www.ncbi.nlm.nih.gov/books/NBK546587/).

- **Folge → Karte:** In der geöffneten Folge führen „Symptome & Befunde“ und „Ursachenkarten“ zu den verknüpften Einträgen. Auch Vergleichsdiagnosen und verworfene Hypothesen sind enthalten.
- **Karte → Folge:** In der Detailansicht unter „Denkfabrik Medizin“ führen nummerierte Links zur Originalfolge. Die Audiowiedergabe ist extern und benötigt eine Internetverbindung.
- **Beispiel:** „Blut im Urin“ führt unter anderem zu Folge 5 und zur IgA-Nephropathie. Diese war im ersten Fall eine Vermutung, keine histologisch gesicherte Diagnose.
- **Grenzen:** Zuordnungen sind thematisch, kein vollständiger Wortindex. Eine Karte kann breiter sein als die konkrete Erwähnung. Mitbesprochene Erkrankungen werden nicht automatisch Ursachen eines Symptoms. Der Podcast ersetzt keine medizinische Quelle. Fachquellen stehen gesondert an der Karte.

Die neun Buchstaben bleiben unverändert. „Weitere Perspektiven“ bündelt Differenzialdiagnosen ohne eindeutige Zuordnung, etwa neurologische und funktionelle Krankheitsbilder. Reihenfolge und Gruppierung sind Lernhilfen, keine verbindliche Klassifikation.

### Praxisfragen

Auf der Startseite das Beispiel mit **plötzlich einsetzender Luftnot** öffnen oder
„Luftnot beim Treppensteigen“ suchen. Auf der Symptomkarte jeweils mit „Unklar“
oder einem anderen Verlauf vergleichen. Unter **App** erscheinen die Ursachen zum
Symptom nach TANTE PIAV. Die Wahl der Frage hebt nur Beispiele hervor. Erst Suche
und Filter grenzen die Liste ein. Warnzeichen zum Symptom bleiben über den Filtern.
Fachgebiete sind optional, darunter Angiologie, Hämatologie und Ernährungsmedizin.

14 bestehende Karten bieten 39 Varianten für zwölf Praxisfragen. Nur hinterlegte
Formulierungen wählen eine Variante vor. Das ist keine Interpretation einer
Krankengeschichte. Keine personenbezogenen Angaben eingeben. Die Auswahl lebt
nur im Arbeitsspeicher der Seite. Die öffentliche Adresse enthält das Thema,
keine Variante oder Suchanfrage. Teilen oder Neuladen öffnet die neutrale Ansicht.
Die [Prüftabelle](docs/praxisfragen-2026-12-31.md) trennt Quellenabgleich,
redaktionelle Beispiele und noch ausstehende klinische Prüfung.

### Lokaler Redaktionsablauf

Für den Web-Build sind weder Audio noch MacWhisper nötig. Optional auf macOS mit Python 3,
`curl`, `ffprobe` und der MacWhisper-CLI mit lokalem Parakeet-v3-Modell:

```bash
python3 scripts/podcast.py --refresh 53
python3 scripts/podcast.py --check 53
```

Ohne Folgennummern verarbeitet das Skript alle Einträge im lokalen Feed (0 = Trailer).
`--refresh` lädt den Feed neu. Bereits vorliegende Aufnahmen und Transkripte werden geprüft
und weiterverwendet. `--check` prüft offline die Laufzeit sowie das Transkriptende, nicht den Inhalt.
Bei einem Fehler die genannte Datei prüfen und nur bei Bedarf lokal ersetzen.
Arbeitsdateien verbleiben in `.cache/denkfabrik/`. Niemals Audiodateien oder Volltranskripte
in Git, `public/` oder Deployment-Artefakte aufnehmen. Die Projektlizenz gilt nicht für fremde
Podcastinhalte. Es gibt keinen automatischen Upload und keine Live-Abfrage des Feeds in der App.

Für neue Folgen zuerst die Originalquelle und Passagen prüfen, dann Metadaten und eigene
Lernnotizen und explizite Karten-IDs in `src/data/podcastLinks.ts` zusammen ergänzen, den Datenstand aktualisieren und `npm run check` ausführen.

## Disclaimer

Diese App ist eine Gedankenstütze.

- Sie ist kein Medizinprodukt.
- Sie ersetzt keine ärztliche Beurteilung.
- Sie ersetzt keine Leitlinien.
- Sie gibt keine individuelle Diagnostik- oder Therapieempfehlung.
- Inhalte können unvollständig oder veraltet sein und müssen fachlich geprüft werden.
- Bei Notfallsymptomen ist unmittelbare medizinische Abklärung erforderlich.

## Technologie

- React
- Vite
- TypeScript
- Tailwind CSS
- Fuse.js
- lucide-react
- GitHub Actions / GitHub Pages

## Installation

Empfohlen: Node.js 24 LTS wie in GitHub Actions. Unterstützt sind Node.js
`^22.13.0 || >=24.0.0`. Bei vorhandener Sperrdatei stellt `npm ci` den getesteten Stand wieder her.

```bash
npm install
```

## Entwicklung

Seitenkopf (`src/diagnostic-brand.css`) und Installationshilfe (`src/installGuide*`,
`src/installHelp*`) mit [LikelihoodMD](https://github.com/bummsgeordy/LikelihoodMD/tree/main/src)
abgleichen. Die Startseiten teilen Gestaltungsprinzipien, nicht die Fachlogik:
`src/diagnostic-start.css` enthält auch die PIAV-Suche. Die Projekte bleiben unabhängig ausführbar.

```bash
npm run dev
```

Danach die lokale Vite-Adresse im Browser öffnen.

## Build

```bash
npm run build
```

Der Build erzeugt `dist/`. Dieser Ordner wird nicht versioniert, weil GitHub Pages aus GitHub Actions deployt.

### Direktlinks und Auffindbarkeit

Für die Hauptseiten und alle veröffentlichten Symptom- und Befundkarten erstellt der Build
jeweils eine eigene `index.html`. Beispiel: [Atemnot](https://piav.engert.me/symptome/dyspnoe/).
Die Übersicht „Symptome und Befunde A–Z“ verlinkt alle Karten. Wer die Adresse einer
aufgeklappten Karte teilt, öffnet beim Empfänger direkt die Einzelansicht. Die App übernimmt
das ausgewählte Symptom beim Ansichtswechsel. Freitext und Filter werden nicht in die URL geschrieben.
Alte Lesezeichen wie `#app`, `#symptoms`, `#podcast` und `#about` bleiben mit JavaScript nutzbar.

Interne Links beginnen am Stamm der Website und funktionieren auch ohne `<base>` und JavaScript.
Für die früher von Bing gemeldeten verschachtelten Pfade (z. B. `/symptome/symptome/dyspnoe/`)
erzeugt der Build statische HTML-Sofortweiterleitungen auf die jeweilige Originalseite.
Diese Weiterleitungen gehören weder zur Sitemap noch zum Offline-Paket.

- `src/utils/routes.ts`: stabile Pfade, Titel, Beschreibungen und kanonische Domain. Veröffentlichte IDs und Kurzpfade beibehalten, auch wenn sich der Kartentitel ändert.
- `src/prerender.tsx`: rendert dieselben React-Ansichten wie im Browser. Karten benötigen Quellen und ein dokumentiertes Abgleichdatum. Das ist keine ärztliche Freigabe.
- `vite.config.ts`: schreibt die Seiten, `sitemap.xml` und `robots.txt` und nimmt die HTML-Dateien in die Offline-Version auf. Kein Serverprozess auf GitHub Pages erforderlich.

Mit `npm run build` und `npm run preview` die statischen Seiten testen, auch direkt
und ohne JavaScript. Der Entwicklungsserver rendert die Seiten erst im Browser.
Nach dem Deployment die [Sitemap](https://piav.engert.me/sitemap.xml) in der
[Google Search Console](https://search.google.com/search-console/) einreichen und
einzelne Direktlinks über die URL-Prüfung kontrollieren.

## Qualitätsprüfungen

```bash
npm run validate:data
npm run lint
npm run test
npm run check
npm run audit
```

`npm run check` führt Linting, Tests, TypeScript-Prüfung und Produktionsbuild aus.
GitHub Actions führt vor jeder Veröffentlichung zusätzlich `npm audit --audit-level=high` aus.
Der lokale Produktionsbuild lässt sich mit `npm run preview` einschließlich Offline-Funktion prüfen.

Ergänzende Browserprüfung des fertigen Builds in Chromium und WebKit, optional
mit eigener lokaler Playwright-Installation außerhalb der App-Abhängigkeiten:

```bash
npm install --prefix .cache/browser --no-save --no-package-lock playwright@1.61.1
.cache/browser/node_modules/.bin/playwright install chromium webkit
node scripts/check_practice.mjs
```

Das Skript stellt `dist/` vorübergehend nur auf der lokalen Schnittstelle bereit.
Es prüft die Praxisfragen, Rückwege, Tastatur, schmale Ansichten, statisches HTML,
Ladefehler und den Wechsel zwischen Offline-Versionen in isolierten Browserprofilen.

## PWA und Offline-Nutzung

Beim ersten Besuch von [TANTE PIAV](https://piav.engert.me/) zeigt **Als App speichern** die passende Anleitung oder eine direkte Installationsoption. Die Geräteauswahl lässt sich korrigieren. Auch nach dem Ausblenden bleibt die Installation über das Browsermenü möglich, etwa in Safari über „Teilen“ auf dem iPhone oder „Ablage“ auf dem Mac.

Auf dem iPhone **jede App über ihr eigenes Symbol einmal online vollständig laden**. Safari und die installierten Apps haben getrennte Speicher. Wer Querverweise auch in Safari nutzen möchte, öffnet beide Seiten dort ebenfalls einmal online. Zum Testen WLAN ausschalten, Flugmodus aktivieren und die App über das Symbol neu öffnen.

Suche, Karten und Episodenübersicht funktionieren offline. Externe Quellen und Podcast-Audio benötigen Internet. Die öffentlichen App-Dateien werden je Version zusätzlich in IndexedDB gesichert. Nach dem Löschen der Websitedaten die App erneut online laden. Die Offline-Funktion ersetzt keine fachliche
Aktualitätsprüfung der medizinischen Inhalte. Liegt eine neue App-Version vor,
erscheint ein Aktualisierungshinweis; der Service Worker verwaltet ausschließlich
Cache-Einträge mit dem projektspezifischen Präfix `tante-piav-pwa-`. Beim Installieren
gleicht er die Dateien mit den beim Build berechneten SHA-256-Prüfsummen ab. Ein
unvollständiges Update oder eine HTML-Fehlerseite statt eines Skripts darf die
funktionierende Offline-Version nicht ersetzen.

## Datenmodell

Medizinische Inhalte liegen getrennt vom UI-Code in `src/data/`.

- `src/data/categories.ts`: TANTE-PIAV-Hauptstruktur
- `src/data/causes.ts`: strukturierte Ursachen
- `src/data/additionalCauses.ts`: ergänzende Causes und Erweiterungen bestehender Causes
- `src/data/clinicalCauses.ts`: individuell ausgearbeitete Ergänzungen mit Fachquellen
- `src/data/evidence.ts`: Leitlinien, Konsenspapiere und StatPearls-Kapitel mit Stand
- `src/data/criticalCauseSeeds.ts`: individuell ausgearbeitete, zeitkritische Ergänzungen
- `src/data/contentReview.ts`: Version und Prüfstatus medizinischer Inhalte
- `src/data/contentAudit.ts`: maschinenlesbares Inventar sichtbarer und ausgeblendeter Inhalte
- `src/data/referencedCauseCompletions.ts`: Inventar der früheren Referenz-IDs, kein Kartengenerator
- `src/data/symptoms.ts`: symptom-, befund- und labororientierte Einstiegsebene
- `src/data/practiceGuides.ts`: optionale Praxisfragen, eindeutige Formulierungen, Einordnung, Gegenfragen und Beispiel-IDs aus den verknüpften Ursachen. Warnzeichen und Quellen stehen weiterhin auf der Symptomkarte.
- `src/data/practiceGuides.test.ts`: Abnahme der Fragepaare, Suchwege, Verweise und Dringlichkeitsfilter
- `src/data/podcastFeed.json`: lokaler Stand der Folgennummern, Titel, Daten, Laufzeiten und Originallinks
- `src/data/podcast.ts`: Lernnotizen, Fallausgänge, Kategorien, Fachhinweise und Synthese
- `src/data/podcastComparisons.ts`: direkte Vergleiche von Fällen mit ähnlichen Leitsymptomen
- `src/data/podcastCauses.ts`, `podcastSymptoms.ts`: klinische Ergänzungen, getrennt von den Episodennotizen
- `src/data/podcastSources.ts`: medizinische Literatur und Abrufstand, keine kopierten Volltexte
- `src/data/podcastLinks.ts`: getrennte Zuordnungen für Ursachen und Befunde, in beiden Richtungen verwendet
- `src/utils/podcastSearch.ts`: lokale Suche in Lernnotizen, Krankheitsbildern, Symptomen und Suchvarianten
- `src/data/sourceRegistry.ts`: zentrale, wiederverwendbare Quellenlinks
- `src/data/specialties.ts`: Fachgebietsfilter

Zentrale Typen liegen in `src/types/medical.ts` und `src/types/symptom.ts`.

```ts
export type PiavCategory =
  | "trauma"
  | "autoimmun"
  | "neoplastisch"
  | "toxisch-medikamentoes"
  | "endokrin-metabolisch"
  | "psychosomatisch-psychiatrisch"
  | "infektion"
  | "angeboren"
  | "vaskulaer-kardiovaskulaer";

export type CauseCategory = PiavCategory | "zusatz";
export type Frequency = "haeufig" | "relevant" | "selten";
export type Urgency = "ambulant" | "zeitnah" | "notfall";
```

Im Filter **Notfall** erscheinen Einträge mit `urgency: "notfall"` und ausdrücklich
gepflegte Notfallverläufe (`emergencyWhen`). Bei letzteren steht „Notfall bei Warnzeichen“;
die Detailkarte nennt die Konstellation. Der Filter ist keine Triage und kein Ausschlusstest.
Aus dem bloßen Vorhandensein einer Red Flag wird keine Dringlichkeit abgeleitet.

`relatedSymptoms`, `tags`, `searchBoostTerms`, `symptomEntryIds`, `practicalNotes` und `mdxSlug` sind bewusst vorbereitet, damit Ursachen datenbasiert suchbar bleiben und später ausführlichere MDX-Detailseiten ergänzt werden können.

### Prüfstatus medizinischer Inhalte

Cause- und Symptom-Datensätze können folgende Prüfstatus tragen:

- `draft`: nicht individuell geprüft; in App, Suche und Trefferzahlen ausgeblendet
- `source-checked`: Quellen redaktionell abgeglichen
- `clinical-review-pending`: klinische Fachprüfung steht aus
- `clinician-reviewed`: nur nach dokumentierter Prüfung durch medizinisch qualifizierte Personen

Für den früheren Stand von 433 Karten ist ein redaktioneller Abgleich dokumentiert. In der
zweiten Runde wurden 224 Ursachen und 49 Symptom- und Befundkarten mit ausgewählten
Abschnitten aus StatPearls und thematisch passenden Leitlinien bzw. Fachquellen
abgeglichen. Im [Abgleich vom 28.12.2026](docs/kartenabgleich-2026-12-28.md)
wurden die 282 nach der Projektprüfung noch offenen Karten bearbeitet
(246 Ursachen und 36 Symptome bzw. Befunde). Bei 118 davon wurden auch Texte
oder Warnhinweise angepasst. Das Einzelprotokoll nennt die verwendeten
StatPearls-Abschnitte, `evidenceNotes` den jeweiligen Schwerpunkt. Leitlinien
und weitere Quellen sind direkt an den Karten verlinkt. Nicht für jede
Fragestellung lag eine eigene Leitlinie vor.

Der Abgleich ist weder eine Vollprüfung jeder Einzelaussage noch eine ärztliche
Freigabe. Die Tests prüfen IDs, Quellenangaben, Rückverweise und ausgewählte
Warnhinweise, nicht die klinische Richtigkeit.

Bei inhaltlichen Änderungen Abgleich und Freigabe erneut bewerten. `lastSourceReview`
bezeichnet den redaktionellen Quellenabgleich, `accessedAt` den Zugriff auf eine
Quelle oder ihre lokale Ausgabe. Für `clinician-reviewed` sind Name, Datum und
übereinstimmende Inhaltsversion in `clinicalReview` Pflicht. Eine klinische Freigabe
liegt für diesen Stand nicht vor.

### Symptomorientierte Datenebene

`SymptomEntry` beschreibt häufige Symptome, Befunde, Laborwerte und Vitalparameter. Ein Eintrag enthält Synonyme, Red Flags, eine mögliche erste Orientierung, verknüpfte TANTE-PIAV-Kategorien und drei Ursache-Gruppen:

- häufige Ursachen
- wichtige Ursachen
- selten, aber nicht verpassen

Ähnlich wirkende Krankheitsbilder lassen sich mit `mimicCauseIds` getrennt
verknüpfen. Eine leere Spalte schließt keine Erkrankung aus. Ein Verweis auf einen
Entwurf in einer veröffentlichten Auswahl lässt die Datenprüfung fehlschlagen.

Die Suche durchsucht Causes und SymptomEntries. Umlaute, Bindestriche, Groß-/Kleinschreibung und einfache deutsche Schreibvarianten werden über `normalizeSearchTerm.ts`, `synonymDictionary.ts`, SymptomEntry-Synonyme, Tags und `searchBoostTerms` abgefangen, z. B. `Hypertonie / hoher Blutdruck`, `Dyspnoe / Luftnot / Atemnot`, `Ödeme / Oedeme / Wassereinlagerung`, `Übelkeit / Uebelkeit / Nausea`.

Kürzel wie `TIA`, `AKI`, `LE` und `HHS` werden als vollständige Wörter oder über
ihre Langform gesucht. Die Treffer sind nach Suchbezug gruppiert, nicht nach
Erkrankungswahrscheinlichkeit. Nur echte Benennungsvarianten gehören in
`synonyms`; Kontextbegriffe in `tags`. Verwandte Karten und reine Quellenfunde werden
gekennzeichnet. Bei Fragen wie „Welche DD bei Luftnot?“ und Tippfehlern bietet
„Meintest du …?“ passende Suchbegriffe zur Auswahl an. Ähnliche Schreibweisen
werden nicht automatisch als Treffer gewertet. Vorschläge werden gegen den jeweiligen
Kartenbestand einschließlich aktiver Filter geprüft. Gibt es nur Ursachentreffer,
führt ein Link von der Symptomseite in die App.

Die Seite **Symptome** gruppiert Einträge nach Symptom, Labor, Vitalparameter,
Syndrom und Befund. Mit „Öffnen“ lässt sich eine Karte direkt aufrufen.
**App** zeigt danach genau die Ursachen der drei Gruppen
„häufig“, „wichtig / nicht verpassen“ und „seltener, aber wichtig“ in TANTE-PIAV-Reihenfolge.
Kategorien in der Karte führen direkt zum jeweiligen Abschnitt. Abgrenzungen
(`mimicCauseIds`) bleiben getrennt. „Alle Ursachen“ hebt die Auswahl auf.

## Quellen

In der Detailansicht zeigt „Quellen und Prüfstand“ die Fachlinks und, sofern dokumentiert, den Prüfschwerpunkt.
Der Status der klinischen Prüfung bleibt auch bei geschlossener Quellenliste sichtbar.
Jede sichtbare Karte benötigt mindestens zwei unterschiedliche, datierte Fachbelege.
Zwei Sprungmarken desselben Dokuments zählen nicht als zwei Quellen. Dies ist eine
redaktionelle Mindestanforderung, kein Beweis für Vollständigkeit oder Evidenzstärke.

Quellen werden nach Möglichkeit krankheitsspezifisch und frei zugänglich gewählt.
Links mit eingeschränkten Nachnutzungsrechten werden als `link-only` behandelt:
Sie dienen als externer Verweis, ihre Inhalte werden nicht in App-Texte übernommen
oder für die Software transformiert. Abstracts können zur Einordnung dienen;
sämtliche Formulierungen im Datensatz werden eigenständig und knapp erstellt.

Geeignete offene Quellen und Orientierungen:

- [AWMF Leitlinienregister](https://register.awmf.org/)
- [NICE CKS](https://cks.nice.org.uk/)
- [MSD Manual Professional](https://www.msdmanuals.com/professional)
- [RKI](https://www.rki.de/)
- [WHO](https://www.who.int/)
- [ECDC](https://www.ecdc.europa.eu/)
- [ESC Guidelines](https://www.escardio.org/Guidelines)
- [ADA Standards of Care](https://diabetesjournals.org/care/issue)
- [Endocrine Society Guidelines](https://www.endocrine.org/clinical-practice-guidelines)
- [DDG](https://www.deutsche-diabetes-gesellschaft.de/)
- [DGE](https://www.endokrinologie.net/)
- [DGK](https://dgk.org/)
- [DGN](https://dgn.org/)

AMBOSS, UpToDate und andere geschützte Quellen sollen nicht als Datenquelle kopiert werden. Sie können höchstens als nicht-verlinkte fachliche Orientierung für Autorinnen und Autoren dienen.

Medizinische Aussagen in `src/data/` sind knapp gehalten und müssen vor produktiver Nutzung fachlich geprüft, aktualisiert und quellenbasiert erweitert werden.

Automatische Datenprüfungen sichern eindeutige IDs, vollständige Referenzen,
HTTPS-Quellen, Prüfmetadaten und den Ausschluss generischer Entwürfe aus der
Produktionsansicht. Sie ersetzen keine inhaltliche Prüfung durch Fachpersonen.

## Contributions

Beiträge sind willkommen, sollten aber medizinisch sorgfältig und quellenbasiert erfolgen.

- Medizinische Inhalte fachlich prüfen lassen.
- Prüfstatus und Datum des Quellenabgleichs pflegen.
- Quellenlinks angeben.
- Keine Inhalte aus geschützten Quellen kopieren.
- Red Flags klar und knapp benennen.
- Psychosomatisch/psychiatrisch als gleichwertige Perspektive behandeln, nicht als Restekategorie.
- Daten in `src/data/` pflegen, UI-Komponenten nicht mit medizinischen Inhalten füllen.

## Arbeiten mit GitHub Desktop

1. Repository in GitHub Desktop öffnen
2. Änderungen prüfen
3. aussagekräftige Commit Message schreiben
4. Commit to main
5. Push origin
6. GitHub Actions prüfen
7. veröffentlichte GitHub-Pages-Seite öffnen

Empfohlene Commit Messages:

- `initial project scaffold`
- `add TANTE PIAV data model`
- `add search and filters`
- `add attribution and disclaimer`
- `add GitHub Pages deployment`
- `add symptom and findings data layer`

## Lizenz

MIT License. Siehe `LICENSE`.
