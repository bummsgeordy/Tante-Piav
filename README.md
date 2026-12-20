# tante-piav

Statische, schnelle und übersichtliche Web-App als medizinische Gedankenstütze für Differentialdiagnosen anhand des Akronyms **TANTE PIAV**.

Die App richtet sich an Ärztinnen, Ärzte und medizinisch Lernende. Sie ist kein Lehrbuch, sondern eine klinisch nutzbare Denkhilfe: Ursachen werden entlang der ätiologischen Hauptstruktur sortiert, können lokal durchsucht und nach Fachgebiet, Häufigkeit und Dringlichkeit gefiltert werden. Zusätzlich gibt es eine eigene Seite für die symptom- und befundorientierte Einstiegsebene.

## Würdigung und Attribution

Das Akronym TANTE PIAV wurde durch Dres. Ingo Krenz und Andreas Klinge im Podcast Denkfabrik Medizin bekannt gemacht und didaktisch ausgearbeitet. Dieses Projekt versteht sich als ergänzende, offene Gedankenstütze und als Dank an die Kollegen und ihren Podcast. Es ist ein unabhängiges Open-Source-Projekt und kein offizielles Angebot, kein Auftrag und keine Veröffentlichung des Podcasts. Es ersetzt keine ärztliche Beurteilung, keine Leitlinie und keine individuelle Diagnostik- oder Therapieentscheidung.

- Podcast: [Denkfabrik Medizin](https://denkfabrikmedizin.de/)
- Einordnung: unabhängiges, nicht-kommerzielles Open-Source-Projekt
- Der Begriff TANTE PIAV wird nicht als eigene Erfindung dieses Projekts dargestellt.
- Logos oder geschützte Grafiken des Podcasts werden nicht verwendet.

## Podcast und Gesamtliste

Stand 19.12.2026: Der [RSS-Feed von Denkfabrik Medizin](https://denkfabrik-medizin.podigee.io/feed/mp3)
enthielt die Folgen 1 bis 52 und einen Trailer. Unter **Podcast → Folgen** gibt es zu jedem Eintrag
eine eigene Lernnotiz, einen Link zum Original und eine ausklappbare Fallauflösung bzw. ein Fazit.
Die Suche berücksichtigt auch die Auflösung. Zeitmarken sind Näherungen und können je nach
Ausgabe der Audiodatei abweichen.

- **TANTE PIAV**: 19 Folgen mit ausdrücklichem Durchgang. Aufgeführt ist eine Auswahl der diskutierten Möglichkeiten, kein wörtliches Protokoll.
- **Fall**: 11 weitere Fallfolgen mit eigener redaktioneller Zuordnung zum Schema.
- **Übrige 22 Folgen und Trailer**: Methoden, Studien, Beobachtungen und Gespräche ohne erfundene Fallauflösung oder nachträglich unterstellten Akronym-Durchgang.

**Podcast → Gesamtliste** ordnet die Beispiele aus der aktuellen Auswahl den neun Kategorien zu.
Jeder Eintrag führt zur betreffenden Folge. Die Anzahl der Diskussionen sagt nichts über die
medizinische Wahrscheinlichkeit aus. Die Fragen zum Denkweg beziehen auch die Methodenfolgen ein.
Ein Beispiel zum Vergleichen: nach `Nachtschweiß` suchen und die Folgen 7, 41 und 43 öffnen.

Grundlage sind die Folgenbeschreibungen und lokal automatisch erstellte deutsche Transkripte.
Die betreffenden Gesprächsstellen wurden gezielt ausgewertet, nicht vollständig gegen das Audio
abgehört. Fehler bei Verneinungen, Fachbegriffen und der Zuordnung bleiben möglich. Fallhypothesen,
Ausgang und ergänzende Fachhinweise sind getrennt. Weder die Notizen noch die Synthese sind vom
Podcast autorisiert oder klinisch freigegeben.

### Abgleich mit den medizinischen Karten

Der ursprüngliche Podcastabgleich ergänzte 217 Ursachen und 47 Symptome bzw. Befunde.
Mit dem [redaktionellen Abgleich vom 20.12.2026](docs/medizinische-pruefung.md) stehen
insgesamt 365 Ursachen und 68 Symptome, Befunde und Syndrome zur Verfügung.
51 Folgen haben redaktionelle Kartenbezüge. Der Trailer und der tiermedizinische Fall
in Folge 32 bleiben als Lernnotizen erhalten, ohne Zuordnung zu humanmedizinischen Karten.

- **Folge → Karte:** In der geöffneten Folge führen „Symptome & Befunde“ und „Ursachenkarten“ zu den verknüpften Einträgen. Auch Vergleichsdiagnosen und verworfene Hypothesen sind enthalten.
- **Karte → Folge:** In der Detailansicht unter „Denkfabrik Medizin“ führen nummerierte Links zur Originalfolge. Die Audiowiedergabe ist extern und benötigt eine Internetverbindung.
- **Beispiel:** „Blut im Urin“ führt unter anderem zu Folge 5 und zur IgA-Nephropathie. Diese war im ersten Fall eine Vermutung, keine histologisch gesicherte Diagnose.
- **Grenzen:** Zuordnungen sind thematisch, kein vollständiger Wortindex. Eine Karte kann breiter sein als die konkrete Erwähnung. Mitbesprochene Erkrankungen werden nicht automatisch Ursachen eines Symptoms. Der Podcast ersetzt keine medizinische Quelle. Fachquellen stehen gesondert an der Karte.

Die neun Buchstaben bleiben unverändert. „Weitere Perspektiven“ bündelt Differenzialdiagnosen ohne eindeutige Zuordnung, etwa neurologische und funktionelle Krankheitsbilder. Reihenfolge und Gruppierung sind Lernhilfen, keine verbindliche Klassifikation.

### Lokaler Redaktionsablauf

Für den Web-Build sind weder Audio noch MacWhisper nötig. Optional auf macOS mit Python 3,
`curl`, `ffprobe` und der MacWhisper-CLI mit lokalem Parakeet-v3-Modell:

```bash
python3 scripts/podcast.py --refresh 52
python3 scripts/podcast.py --check 52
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

Voraussetzung: Node.js `>=20.19.0`.

```bash
npm install
```

## Entwicklung

```bash
npm run dev
```

Danach die lokale Vite-Adresse im Browser öffnen.

## Build

```bash
npm run build
```

Der Build erzeugt `dist/`. Dieser Ordner wird nicht versioniert, weil GitHub Pages aus GitHub Actions deployt.

## Qualitätsprüfungen

```bash
npm run validate:data
npm run lint
npm run test
npm run check
npm run audit
```

`npm run check` führt Linting, Tests, TypeScript-Prüfung und Produktionsbuild aus.
GitHub Actions führt vor jeder Veröffentlichung zusätzlich den Sicherheits-Audit aus.

## PWA und Offline-Nutzung

Phase 1 der Roadmap ist umgesetzt: Die App enthält ein Web App Manifest,
PWA-Icons, einen Service Worker und einen kompakten Offline-Hinweis in der UI.
Nach dem ersten erfolgreichen Online-Laden bleiben die gespeicherten statischen
Inhalte auch offline nutzbar. Die Offline-Funktion ersetzt keine fachliche
Aktualitätsprüfung der medizinischen Inhalte. Liegt eine neue App-Version vor,
erscheint ein Aktualisierungshinweis; der Service Worker verwaltet ausschließlich
Cache-Einträge mit dem projektspezifischen Präfix `tante-piav-pwa-`.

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
- `src/data/podcastFeed.json`: lokaler Stand der Folgennummern, Titel, Daten, Laufzeiten und Originallinks
- `src/data/podcast.ts`: Lernnotizen, Fallausgänge, Kategorien, Fachhinweise und Synthese
- `src/data/podcastComparisons.ts`: direkte Vergleiche von Fällen mit ähnlichen Leitsymptomen
- `src/data/podcastCauses.ts`, `podcastSymptoms.ts`: klinische Ergänzungen, getrennt von den Episodennotizen
- `src/data/podcastSources.ts`: medizinische Literatur und Abrufstand, keine kopierten Volltexte
- `src/data/podcastLinks.ts`: getrennte Zuordnungen für Ursachen und Befunde, in beiden Richtungen verwendet
- `src/utils/podcastSearch.ts`: lokale Suche in Lernnotizen, Krankheitsbildern, Symptomen und Suchvarianten
- `src/data/sourceRegistry.ts`: zentrale, wiederverwendbare Quellenlinks
- `src/data/specialties.ts`: Fachgebietsfilter
- `src/data/roadmap.ts`: Roadmap-Daten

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

Ein Quellenlink allein belegt keine Prüfung. Ohne individuell dokumentierten Abgleich
weisen die ausgearbeiteten Karten auf die ausstehende Fachprüfung hin und erhalten
kein pauschales Prüfdatum. Die Inhaltsversion ist kein Freigabedatum. Noch nicht ausgearbeitete Referenzen bleiben im Entwurfsinventar und sind nicht als Karten sichtbar. Die Tests prüfen IDs, Quellenangaben und Rückverweise, nicht die klinische Richtigkeit.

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
`synonyms`; Kontextbegriffe in `tags`. Verwandte Karten, reine Quellenfunde und
ähnliche Schreibweisen werden gekennzeichnet.

Die Seite `Symptome` gruppiert Einträge nach Symptom, Labor, Vitalparameter, Syndrom und Befund. Jeder Eintrag zeigt Ursachen in drei Spalten: häufig, wichtig / nicht verpassen und seltener, aber wichtig. Verknüpfte Causes öffnen die Cause-Detailkarte; TANTE-PIAV-Kategorien springen zurück in die App-Übersicht.

## Quellen

Quellen werden nur verlinkt. Es werden keine geschützten Inhalte aus Leitlinien, Handbüchern oder kommerziellen Quellen kopiert.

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

## Roadmap

### Phase 1: PWA-Modus / offline nutzbar ✅

- Service Worker
- Web App Manifest
- Offline-Caching der statischen Inhalte
- Installierbarkeit auf Smartphone/Desktop
- Offline-Hinweis in der UI
- keine externen Laufzeit-Abhängigkeiten, damit Offline-Modus sinnvoll funktioniert

### Phase 2: Mehr Symptome, Befunde und Erkrankungen einpflegen

- neue Podcastfälle mit den Symptomkarten verknüpfen und Fallauflösungen gegenhören
- weitere häufige Beratungsanlässe und Leitsymptome einpflegen
- mehr krankheits- und befundbezogene Suchbegriffe ergänzen
- Synonyme, Umgangssprache und deutsche Schreibvarianten ausbauen
- medizinische Inhalte quellenbasiert fachlich prüfen

### Phase 3: Red-Flags-Filter

- eigener Filter für Ursachen mit Red Flags
- zusätzliche Notfallkonstellationen fachlich prüfen und im bestehenden Filter ergänzen
- visuelle Hervorhebung gefährlicher Konstellationen
- optional eigene Red-Flags-Übersichtsseite
- Möglichkeit, Red Flags fachgebietsübergreifend zu durchsuchen

### Phase 4: Export als PDF/Markdown

- Export einzelner Kategorien als Markdown
- Export einzelner Ursachen als Markdown
- Export der aktuellen Such-/Filteransicht als Markdown
- später PDF-Export über Browser-Print oder Library
- saubere Druckansicht per CSS
- möglichst keine schwere PDF-Library im MVP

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
- `add roadmap`
- `add symptom and findings data layer`

## Lizenz

MIT License. Siehe `LICENSE`.
