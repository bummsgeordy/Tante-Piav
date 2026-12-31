import { describe, expect, it } from "vitest";
import { causes, causeById } from "./causes";
import { specialties } from "./specialties";
import { symptomById, symptomEntries } from "./symptoms";
import { symptomCauses } from "../utils/causeSelection";
import { defaultFilters, filterCauses } from "../utils/filterCauses";
import { normalizeSearchTerm } from "../utils/normalizeSearchTerm";
import { matchPresentation, presentationFor } from "../utils/practice";
import { searchCauses } from "../utils/searchCauses";
import { getAlternatives, getSearchSuggestions } from "../utils/searchSuggestions";
import { exactSymptom, searchSymptoms } from "../utils/searchSymptoms";
import { startDestination } from "../utils/startSearch";
import { examples } from "../utils/routes";
import type { Specialty } from "../types/medical";

const guided = symptomEntries.filter(s => s.guide);
const terms = (values: string[]) => new Set(values.map(normalizeSearchTerm));

describe("Ambulante Praxisfragen", () => {
  it.each([
    ["P01", "plötzlich Luftnot", "dyspnoe-luftnot", "akut", "lungenembolie"],
    ["P01", "akute Atemnot", "dyspnoe-luftnot", "akut", "pneumothorax"],
    ["P01", "zunehmende Atemnot seit Monaten", "dyspnoe-luftnot", "chronisch", "copd"],
    ["P01", "seit heute deutlich schlechter bei chronischer Dyspnoe", "dyspnoe-luftnot", "verschlechtert", "atemwegsinfekt-pneumonie"],
    ["P01", "Luftnot beim Treppensteigen", "dyspnoe-luftnot", "belastung", "asthma"],
    ["P01", "Husten mit Stridor", "husten", "atemweg", "fremdkoerper-atemwege"],
    ["P01", "Husten mit anhaltender Heiserkeit", "husten", "stimme", "larynxkarzinom"],
    ["P01", "Husten mit akutem Thoraxschmerz", "husten", "schmerz", "pneumothorax"],
    ["P01", "Bluthusten", "husten", "blut", "bronchialkarzinom"],
    ["P02", "Herzstolpern in Ruhe", "palpitationen-tachykardie", "ruhe", "extrasystolie"],
    ["P02", "Herzrasen mit Synkope", "palpitationen-tachykardie", "synkope", "ventrikulaere-tachykardie"],
    ["P02", "Herzrasen bei Belastung", "palpitationen-tachykardie", "belastung", "akutes-koronarsyndrom"],
    ["P03", "Neu hoher Blutdruck", "hoher-blutdruck", "neu", "essenzielle-hypertonie"],
    ["P03", "Blutdruck trotz Medikation erhöht, Kalium niedrig", "hoher-blutdruck", "kalium", "primaerer-hyperaldosteronismus"],
    ["P04", "Zufällig niedrige eGFR", "nierenschwaeche-egfr-abfall", "zufall", "chronische-niereninsuffizienz"],
    ["P04", "Rascher Kreatininanstieg bei fehlenden Vorwerten", "nierenschwaeche-egfr-abfall", "anstieg", "akutes-nierenversagen"],
    ["P05", "Akuter Durchfall nach Antibiotika", "diarrhoe-akut", "umstellung", "gastroenteritis-intraabdominelle-infektion"],
    ["P05", "Chronischer Durchfall mit Blut", "chronische-diarrhoe", "blut", "morbus-crohn"],
    ["P06", "Seit heute ein Bein geschwollen", "gewichtszunahme-oedeme", "einseitig", "tiefe-venenthrombose"],
    ["P06", "Seit Monaten beide Beine geschwollen", "gewichtszunahme-oedeme", "beidseitig", "venoeses-oedem"],
    ["P07", "Zufallsbefund Anaemie", "anaemie", "zufall", "eisenmangelanaemie"],
    ["P07", "Anämie und Blutung", "anaemie", "blutverlust", "gastrointestinale-blutung"],
    ["P08", "Plötzlich heißes geschwollenes Gelenk", "monoarthritis", "heiss", "septische-arthritis"],
    ["P08", "Wiederkehrende Morgensteifigkeit", "polyarthritis", "morgen", "rheumatoide-arthritis"],
    ["P09", "Ich bin dauernd muede", "muedigkeit-leistungsknick", "dauernd", "depression"],
    ["P09", "Müdigkeit mit Gewichtsverlust und Leistungseinbruch", "muedigkeit-leistungsknick", "abnahme", "anaemie"],
    ["P10", "Gewichtsabnahme beabsichtigt", "gewichtsabnahme", "geplant", "arzneimittelnebenwirkung"],
    ["P10", "Ungewollte Gewichtsabnahme bei geringer Nahrungsaufnahme", "gewichtsabnahme", "wenig", "mangelernaehrung"],
    ["P11", "Ältere Person mit Luftnot, Ödemen und neuer Medikation", "dyspnoe-luftnot", "oedeme", "herzinsuffizienz"],
    ["P11", "Ödeme nach neuer Medikation und Luftnot", "gewichtszunahme-oedeme", "luftnot", "medikamentoes-induzierte-oedeme"],
    ["P12", "Viel Durst und häufiges Wasserlassen", "polyurie-polydipsie", "menge", "diabetes-mellitus-entgleisung"],
    ["P12", "Viel Durst und häufiges Wasserlassen mit Erbrechen und auffälliger Atmung", "polyurie-polydipsie", "krise", "diabetische-ketoazidose"]
  ])("%s: %s", (_, query, symptomId, presentationId, cause) => {
    expect(startDestination(query)).toEqual({ page: "symptoms", symptomId, presentationId });
    const entry = exactSymptom(symptomEntries, query);
    expect(entry?.id).toBe(symptomId);
    expect(presentationFor(entry, presentationId)?.causeIds).toContain(cause);
    expect(searchCauses(causes, query).map(c => c.id)).toContain(cause);
  });

  it("verknüpft das Startbeispiel, aber nicht die allgemeine Symptomadresse mit dem Akutfall", () => {
    const example = examples.find(e => e.id === "dyspnoe-luftnot")!;
    expect(startDestination(example.question).presentationId).toBe(example.presentationId);
    for (const term of ["Atemnot", "Dyspnoe", "Luftnot", "Husten", "Husten mit Fieber", "Seit Monaten Durchfall",
      "Kreatininanstieg ohne Vorwerte", "Kreatinin steigt ohne Vorwerte", "Ödeme", "Oedeme", "Ein Bein dick", "Akut geschwollenes Gelenk"]) {
      expect(startDestination(term).symptomId).toBeTruthy();
      expect(startDestination(term).presentationId).toBeUndefined();
    }
  });

  it.each(["Durchfall nach Ernährungswechsel", "Durchfall mit Blut und Gewichtsverlust", "Durchfall nach Antibiotika", "Blutiger Durchfall", "Durchfall und Gewichtsverlust", "Blut im Stuhl und Durchfall"])(
    "lässt bei %s den Verlauf offen, bietet aber in beiden Karten eine passende Perspektive", query => {
      expect(startDestination(query)).toEqual({ page: "symptoms", symptomId: null });
      const entries = searchSymptoms(symptomEntries, query);
      expect(entries.map(s => s.id).sort()).toEqual(["chronische-diarrhoe", "diarrhoe-akut"]);
      entries.forEach(s => expect(matchPresentation(s, query)).toBeTruthy());
    }
  );

  it("behandelt verneinte, widersprüchliche und unbekannte Angaben nicht als bestätigte Auswahl", () => {
    for (const query of ["keine Luftnot", "Luftnot verneint", "weder Atemnot noch Husten", "ohne Fieber", "kein Ausschluss", "xqj589", ""]) {
      expect(startDestination(query).symptomId).toBeNull();
      if (query) {
        expect(searchSymptoms(symptomEntries, query)).toEqual([]);
        expect(searchCauses(causes, query)).toEqual([]);
      }
      for (const scope of [symptomEntries, causes]) {
        expect(getSearchSuggestions(query, 6, scope)).toEqual([]);
        expect(getAlternatives(query, scope)).toEqual([]);
      }
    }
    expect(startDestination("Luftnot oder Husten").symptomId).toBeNull();
    expect(startDestination("Plötzlich Luftnot seit Jahren unverändert").symptomId).toBeNull();
    expect(getAlternatives("Plötzlicher Stridor", symptomEntries).map(s => s.term)).toEqual(["Stridor"]);
    expect(presentationFor(undefined, "akut")).toBeUndefined();
    expect(presentationFor(symptomById.get("husten"), "unbekannt")).toBeUndefined();
    expect(matchPresentation(symptomById.get("husten")!, "Husten mit Stridor oder ohne?")).toBeUndefined();
    expect(searchSymptoms(symptomEntries, "Fieber ohne Fokus").map(s => s.id)).toContain("fieber-akut");
    expect(searchCauses(causes, "Fieber ohne Fokus").length).toBeGreaterThan(0);
    expect(startDestination("eGFR niedrig ohne Vorwerte").presentationId).toBe("zufall");
  });

  it("hält die neun Hustenwarnzeichen sichtbar und trennt Stimm- von Atemwegsproblemen", () => {
    const entry = symptomById.get("husten")!;
    for (const sign of ["Stridor", "Zyanose", "Tachypnoe", "Tachykardie", "Heiserkeit",
      "Thoraxschmerz", "Bluthusten", "Atemnot", "Instabilität"]) {
      expect(entry.redFlags.join(" ")).toContain(sign);
    }
    expect(presentationFor(entry, "stimme")?.next).toMatch(/vier Wochen.*früher.*Notfallversorgung/);
    const urgent = filterCauses(symptomCauses(entry), { ...defaultFilters, urgency: "notfall" });
    for (const id of ["fremdkoerper-atemwege", "larynxkarzinom"]) {
      const cause = causeById.get(id)!;
      expect(cause.urgency).toBe("zeitnah");
      expect(cause.emergencyWhen).toMatch(/Atemwegsverlegung/);
      expect(urgent).toContain(cause);
    }
  });

  it("zeigt nur überprüfbare Situationen mit funktionierenden Verbindungen und Quellen", () => {
    for (const entry of guided) {
      const { topic, question, presentations } = entry.guide!;
      expect(topic.trim() && question.trim(), entry.id).toBeTruthy();
      expect(presentations.length).toBeGreaterThan(1);
      expect(new Set(presentations.map(p => p.id)).size).toBe(presentations.length);
      expect(terms(presentations.map(p => p.label)).size).toBe(presentations.length);
      expect(entry.evidenceNotes?.length).toBeGreaterThan(0);
      expect(entry.sources.some(s => s.accessedAt === entry.lastSourceReview)).toBe(true);
      const selected = symptomCauses(entry);
      const queries = new Set<string>();
      for (const query of entry.guide!.neutralQueries ?? []) {
        expect(startDestination(query)).toEqual({ page: "symptoms", symptomId: entry.id });
        expect(searchCauses(selected, query)).toHaveLength(selected.length);
        queries.add(normalizeSearchTerm(query));
      }
      for (const p of presentations) {
        expect(p.id).toMatch(/^[a-z0-9-]+$/);
        expect(p.reasoning.trim() && p.next.trim()).toBeTruthy();
        expect(p.causeIds.length && p.queries.length).toBeGreaterThan(0);
        expect(new Set(p.causeIds).size).toEqual(p.causeIds.length);
        const related = p.relatedSymptomId ? symptomById.get(p.relatedSymptomId) : undefined;
        if (p.relatedSymptomId) expect(related, p.relatedSymptomId).toBeDefined();
        if (p.relatedPresentationId) expect(presentationFor(related, p.relatedPresentationId)).toBeDefined();
        for (const id of p.causeIds) expect(selected).toContain(causeById.get(id));
        for (const query of terms(p.queries)) {
          expect(queries.has(query), query).toBe(false);
          queries.add(query);
          expect(matchPresentation(entry, query)).toBe(p.id);
          expect(searchSymptoms(symptomEntries, query)).toContain(entry);
          expect(searchCauses(selected, query).map(c => c.id)).toEqual(expect.arrayContaining(p.causeIds));
        }
      }
    }
  });

  it("bietet für alle Fachfilter echte Treffer und keine doppelten Zuordnungen", () => {
    expect(new Set(specialties.map(s => s.id)).size).toBe(specialties.length);
    for (const s of specialties) {
      expect(filterCauses(causes, { ...defaultFilters, specialty: s.id }).length).toBeGreaterThan(0);
    }
    for (const cause of causes) {
      expect(new Set(cause.specialties).size, cause.id).toBe(cause.specialties.length);
    }
    const cases: [string, Specialty, string][] = [
      ["gewichtszunahme-oedeme", "angiologie", "tiefe-venenthrombose"],
      ["anaemie", "haematologie", "eisenmangelanaemie"],
      ["gewichtsabnahme", "ernaehrungsmedizin", "mangelernaehrung"],
      ["dyspnoe-luftnot", "innere-medizin", "lungenembolie"],
      ["muedigkeit-leistungsknick", "allgemeinmedizin", "depression"]
    ];
    for (const [symptom, specialty, id] of cases) {
      const subset = filterCauses(symptomCauses(symptomById.get(symptom)!), { ...defaultFilters, specialty });
      expect(subset.map(c => c.id)).toContain(id);
    }
  });
});
