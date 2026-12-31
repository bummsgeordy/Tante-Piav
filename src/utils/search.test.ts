import { describe, expect, it } from "vitest";
import { defaultFilters, filterCauses } from "./filterCauses";
import { getAlternatives, getSearchSuggestions } from "./searchSuggestions";
import { abbreviations } from "./synonymDictionary";
import { symptomCauses } from "./causeSelection";
import { causes } from "../data/causes";
import { symptomEntries } from "../data/symptoms";
import { normalizeSearchTerm } from "./normalizeSearchTerm";
import { findCauses, searchCauses } from "./searchCauses";
import { exactSymptom, searchSymptoms } from "./searchSymptoms";
import { startDestination, startSuggestions } from "./startSearch";

describe("Direkteinstieg von der Startseite", () => {
  it.each([
    ["Atemnot", "dyspnoe-luftnot"], ["Muedigkeit", "muedigkeit-leistungsknick"],
    ["Wasser in den Beinen", "gewichtszunahme-oedeme"], ["Beinschwäche", "muskelschwaeche"],
    ["Fieber", "fieber-akut"], ["Fieber ohne Fokus", "fieber-akut"],
    ["Akuter Durchfall", "diarrhoe-akut"], ["Chronische Diarrhö", "chronische-diarrhoe"]
  ])("öffnet bei %s die richtige Karte", (term, symptomId) => {
    expect(startDestination(term)).toEqual({ page: "symptoms", symptomId });
    expect(searchSymptoms(symptomEntries, term)[0]?.id).toBe(symptomId);
  });

  it.each(["Durchfall", "Diarrhoe", "Schwäche", "B-Symptomatik", "Bewusstlosigkeit", "Schnarchen", "Schüttelfrost"])(
    "zeigt für %s eine Auswahl statt einer vermeintlich eindeutigen Karte", term => {
      expect(exactSymptom(symptomEntries, term)).toBeUndefined();
      const target = startDestination(term);
      expect(target.symptomId).toBeNull();
      const options = target.page === "app" ? searchCauses(causes, term) : searchSymptoms(symptomEntries, term);
      expect(options.length).toBeGreaterThan(1);
    }
  );

  it("unterscheidet typische Hinweise von Treffern nur im Warnhinweis", () => {
    const { results, labels } = findCauses(causes, "Schüttelfrost");
    const warning = results.findIndex(entry => entry.id === "cholangiokarzinom");
    expect(warning).toBeGreaterThan(0);
    expect(labels.get(results[warning])).toBe("Warnzeichen");
    expect(results.slice(0, warning).map(entry => entry.id)).toEqual(expect.arrayContaining([
      "pyelonephritis-harnwegsinfekt", "atemwegsinfekt-pneumonie", "sepsis"
    ]));
  });

  it.each([
    ["Herzinfarkt", "akutes-koronarsyndrom"], ["VHF", "vorhofflimmern"], ["GBS", "guillain-barre"],
    ["CVST", "zerebrale-venenthrombose"], ["Rußregen", "netzhautabloesung"], ["ME/CFS", "me-cfs"]
  ])("öffnet die passende Ursachenauswahl für %s", (term, id) => {
    expect(startDestination(term)).toEqual({ page: "app", symptomId: null });
    expect(searchCauses(causes, term)[0]?.id).toBe(id);
  });

  it("liefert für die gemeinsame Vorschlagsliste eindeutige und erreichbare Ziele", () => {
    expect(startSuggestions(" ")).toEqual([]);
    expect(startSuggestions("xyzunbekannt")).toEqual([]);
    for (const card of symptomEntries) expect(startDestination(card.title).symptomId).toBe(card.id);
    for (const query of ["mü", "hype", "Oed", "herz", "AKI", "VHF", "brust", "hno", "Hypo", "post", "Hb", "Schwäche"]) {
      const items = startSuggestions(query);
      expect(items.length, query).toBeGreaterThan(0);
      expect(items.length).toBeLessThanOrEqual(4);
      expect(new Set(items.map(item => normalizeSearchTerm(item.term))).size).toBe(items.length);
      for (const { term } of items) {
        const target = startDestination(term);
        const matches = target.page === "app" ? searchCauses(causes, term) : searchSymptoms(symptomEntries, term);
        expect(matches.length, term).toBeGreaterThan(0);
        if (target.symptomId) expect(matches.map(card => card.id)).toContain(target.symptomId);
      }
    }
  });
});

describe("deutsche Suche", () => {
  it.each([
    ["Muskelschwäche", "muskelschwaeche"], ["Muskelschwaeche", "muskelschwaeche"],
    ["Schwäche / Kraftverlust", "muskelschwaeche"], ["Herzrhythmusstörungen", "palpitationen-tachykardie"],
    ["Herzrhythmusstoerung", "palpitationen-tachykardie"], ["Herzstolpern", "palpitationen-tachykardie"],
    ["Kalium zu hoch", "hyperkaliaemie"], ["Kalium zu niedrig", "kalium-niedrig"],
    ["Kreatinin steigt", "nierenschwaeche-egfr-abfall"], ["Hb erniedrigt", "anaemie"],
    ["Schmerzen in der Brust", "brustschmerz"], ["Blutdruck niedrig", "hypotonie"],
    ["Blutdruck hoch", "hoher-blutdruck"]
  ])("ordnet %s dem passenden Einstieg zu", (query, id) => {
    expect(searchSymptoms(symptomEntries, query)[0]?.id).toBe(id);
    expect(searchCauses(causes, query).length).toBeGreaterThan(0);
  });

  it.each([
    ["Welche DD bei Luftnot?", "dyspnoe-luftnot"],
    ["Müdigkeit seit Wochen", "muedigkeit-leistungsknick"],
    ["Welche Ursachen für erhöhtes Kreatinin?", "nierenschwaeche-egfr-abfall"],
    ["Warum schwellen die Beine an?", "gewichtszunahme-oedeme"],
    ["Herzrhytmusstörungen", "palpitationen-tachykardie"],
    ["Muskelschwäche proximal", "muskelschwaeche"]
  ])("bietet für %s eine bestätigbare Alternative", (query, id) => {
    const [option] = getAlternatives(query, symptomEntries);
    expect(searchSymptoms(symptomEntries, option.term)[0]?.id).toBe(id);
  });

  it("zerlegt die kombinierte Warnung statt sie als Symptom anzubieten", () => {
    const query = "Muskelschwäche oder Herzrhythmusstörungen";
    expect(startDestination(query)).toEqual({ page: "symptoms", symptomId: null });
    expect(searchCauses(causes, query)).toEqual([]);
    expect(getSearchSuggestions(query, 8, symptomEntries)).toEqual([]);
    const options = getAlternatives(query, symptomEntries);
    expect(options.map(o => searchSymptoms(symptomEntries, o.term)[0]?.id).sort())
      .toEqual(["muskelschwaeche", "palpitationen-tachykardie"]);
    expect(getAlternatives("xyzxyzxyz", symptomEntries)).toEqual([]);
  });

  it.each([["Luftn", "Luftnot"], ["Atemn", "Atemnot"], ["Blutho", "Bluthochdruck"], ["Ohnm", "Ohnmacht"], ["Naus", "Nausea"]])(
    "ergänzt %s auch bei abweichendem medizinischem Suchwort", (prefix, name) => {
      expect(startSuggestions(prefix)[0].term).toBe(name);
      expect(getAlternatives(prefix, symptomEntries)[0].term).toBe(name);
      for (const scope of [symptomEntries, causes]) {
        const options = getSearchSuggestions(prefix, 8, scope);
        expect(options[0].term).toBe(name);
        expect(new Set(options.map(item => normalizeSearchTerm(item.term))).size).toBe(options.length);
      }
    }
  );

  it("findet keine zufälligen Kürzel in Vitamin, Amiodaron oder Kalium", () => {
    expect(searchCauses(causes, "AMI").map(c => c.id)).not.toContain("hypothyreose");
    expect(searchCauses(causes, "AMI").map(c => c.id)).not.toContain("vitamin-d-intoxikation");
    expect(searchCauses(causes, "ALI").map(c => c.id)).not.toContain("hyperkaliaemie");
    expect(searchSymptoms(symptomEntries, "Mü")[0].id).toBe("muedigkeit-leistungsknick");
  });

  it("findet Praxisbegriffe und verwechselt Kürzel nicht mit Wortteilen", () => {
    expect(searchCauses(causes, "HWI")[0]?.id).toBe("pyelonephritis-harnwegsinfekt");
    expect(searchSymptoms(symptomEntries, "HWI").map(s => s.id)).not.toContain("schwindel-vertigo");
    expect(searchCauses(causes, "DM").map(c => c.id)).not.toContain("mdma-intoxikation");
    expect(searchCauses(causes, "Brennen beim Wasserlassen")[0]?.id).toBe("pyelonephritis-harnwegsinfekt");
    expect(searchSymptoms(symptomEntries, "VHF")[0]?.id).toBe("palpitationen-tachykardie");
    expect(searchCauses(causes, "Schilddrüsenunterfunktion")[0]?.id).toBe("hypothyreose");
    expect(searchCauses(causes, "Schilddrüsenüberfunktion")[0]?.id).toBe("hyperthyreose");
  });

  it("findet alle Kartentitel und liefert für jeden angebotenen Begriff Treffer im richtigen Bestand", () => {
    const prefixes = [..."abcdefghijklmnopqrstuvwxyz0123456789", ...abbreviations.keys()];
    for (const scope of [symptomEntries, causes]) {
      const terms = new Set(prefixes.flatMap(q =>
        getSearchSuggestions(q, Infinity, scope).map(option => option.term)
      ));
      const search = (term: string) => scope === causes ? searchCauses(causes, term) : searchSymptoms(symptomEntries, term);
      const normalized = new Set([...terms].map(normalizeSearchTerm));
      for (const card of scope) {
        expect(normalized.has(normalizeSearchTerm(card.title)), card.id).toBe(true);
        for (const term of [card.title, ...(card.synonyms ?? [])]) {
          expect(search(term).some(result => result.id === card.id), term).toBe(true);
        }
      }
      for (const term of terms) expect(search(term).length, term).toBeGreaterThan(0);
    }
  });

  it("prüft auch Vorschläge innerhalb einer gefilterten Symptomauswahl", () => {
    const entry = symptomEntries.find(s => s.id === "muskelschwaeche")!;
    const scope = filterCauses(symptomCauses(entry), { ...defaultFilters, frequency: "selten" });
    const suggestions = getSearchSuggestions("my", 8, scope);
    expect(suggestions.map(s => s.term)).toContain("Myasthenia gravis");
    for (const { term } of suggestions) expect(searchCauses(scope, term).length, term).toBeGreaterThan(0);
    expect(getSearchSuggestions("LE", 8, scope)).toEqual([]);
    expect(getSearchSuggestions("sch", 8, [])).toEqual([]);
  });

  it.each([
    ["Müdigkeit", "Muedigkeit"],
    ["Ödeme", "Oedeme"],
    ["Übelkeit", "Uebelkeit"],
    ["Schilddrüse", "Schilddruese"]
  ])("normalisiert %s und %s identisch", (umlaut, transcription) => {
    expect(normalizeSearchTerm(umlaut)).toBe(normalizeSearchTerm(transcription));
  });

  it.each(["Muedigkeit", "Oedeme", "Luftnot", "hoher Blutdruck", "Schilddruese"])(
    "findet Cause-Treffer für %s",
    (query) => {
      const results = searchCauses(causes, query);
      expect(results.length).toBeGreaterThan(0);
      expect(results.length).toBeLessThan(causes.length / 2);
    }
  );

  it.each(["Muedigkeit", "Oedeme", "Atemnot", "Bluthochdruck", "Nausea"])(
    "findet Symptom-/Befundtreffer für %s",
    (query) => {
      const results = searchSymptoms(symptomEntries, query);
      expect(results.length).toBeGreaterThan(0);
      expect(results.length).toBeLessThan(symptomEntries.length);
    }
  );

  it.each([["Nachtschweiß", "Fieber"], ["AKI", "CKD"], ["Präsynkope", "Synkope"],
    ["Bewusstlosigkeit", "Synkope"], ["Palpitationen", "Tachykardie"], ["Kreatinin steigt", "Kreatinin erhöht"]])(
    "setzt %s nicht mit %s gleich", (a, b) => {
      expect(normalizeSearchTerm(a)).not.toBe(normalizeSearchTerm(b));
    }
  );

  it.each([
    ["Blut im Urin", "iga-nephropathie", "haematurie"],
    ["Nachtschweiss", "lymphom", "nachtschweiss"],
    ["Knotenrose", "sarkoidose-granulomatoese-erkrankung", "erythema-nodosum"],
    ["Stuhl-Elastase", "exokrine-pankreasinsuffizienz", "stuhl-elastase"]
  ])("verknüpft %s mit Ursache und Befund", (query, causeId, symptomId) => {
    expect(searchCauses(causes, query).some(item => item.id === causeId)).toBe(true);
    expect(searchSymptoms(symptomEntries, query).some(item => item.id === symptomId)).toBe(true);
  });

  it("findet die ausgearbeitete Castleman-Karte, aber keine Entwürfe", () => {
    expect(searchCauses(causes, "Castleman")[0].id).toBe("castleman-erkrankung");
    expect(searchSymptoms(symptomEntries, "Castleman").map(s => s.id)).toContain("fieber-unklarer-genese");
    expect(searchCauses([{...causes[0], title: "Testentwurf", reviewStatus: "draft"}], "Testentwurf")).toEqual([]);
    expect(searchSymptoms([{...symptomEntries[0], reviewStatus: "draft"}], "")).toEqual([]);
  });

  it.each([
    ["Akute Cholangitis", "akute-cholangitis"], ["HHS", "hhs"], ["DKA", "diabetische-ketoazidose"],
    ["Eileiterschwangerschaft", "ektopische-schwangerschaft"], ["Praeeklampsie", "praeeklampsie"],
    ["Bauchaortenaneurysma", "rupturiertes-aortenaneurysma"], ["Hörsturz", "hoersturz"],
    ["Kohlenmonoxidvergiftung", "kohlenmonoxidvergiftung"], ["TIA", "schlaganfall-tia"],
    ["LE", "lungenembolie"], ["AKI", "akutes-nierenversagen"], ["ACS", "akutes-koronarsyndrom"],
    ["SIADH", "siadh"], ["Hypoglykämie", "hypoglykaemie"], ["Hyponatriämie", "hyponatriaemie"],
    ["Hyperkaliämie", "hyperkaliaemie"], ["Hypokaliämie", "hypokaliaemie"],
    ["Ventrikuläre Tachykardie", "ventrikulaere-tachykardie"]
  ])("priorisiert %s auch mit Notfallfilter und findet die Befunde", (query, causeId) => {
    const results = searchCauses(causes, query);
    expect(filterCauses(results, { ...defaultFilters, urgency: "notfall" })[0]?.id).toBe(causeId);
    expect(searchSymptoms(symptomEntries, query).length).toBeGreaterThan(0);
  });

  it("trennt Kürzel, Teilwörter, ähnliche Diagnosen und Verknüpfungen", () => {
    const ids = (term: string) => searchCauses(causes, term).map(c => c.id);
    expect(ids("TIA")).toEqual(["schlaganfall-tia"]);
    expect(ids("AKI")).not.toContain("zoeliakie");
    expect(ids("LE")).toEqual(ids("Lungenembolie"));
    expect(getSearchSuggestions("LE").map(s => s.term)).toContain("Lungenembolie");
    expect(ids("ventrikuläre Tachykardie")).not.toContain("supraventrikulaere-tachykardie");
    expect(ids("AVS")).toEqual(expect.arrayContaining(["vestibularisneuritis", "schlaganfall-tia"]));
    expect(ids("SIADH")).not.toContain("primaere-polydipsie");
    expect(ids("Migräne")[0]).toBe("migraene");
    expect(ids("Brustwandsyndrom")[0]).toBe("muskuloskelettaler-thoraxschmerz");
    expect(ids("Cholangitis")[0]).toBe("akute-cholangitis");
  });

  it("stuft nicht jede Red Flag automatisch als Notfall ein", () => {
    const ids = filterCauses(causes, { ...defaultFilters, urgency: "notfall" }).map(c => c.id);
    expect(ids).not.toContain("gallensteine-cholezystitis");
    expect(ids).not.toContain("choledocholithiasis");
    expect(ids).toContain("gastrointestinale-blutung");
    expect(causes.find(c => c.id === "gastrointestinale-blutung")?.emergencyWhen).toMatch(/Teerstuhl/);
    expect(causes.find(c => c.id === "diabetes-mellitus-entgleisung")?.urgency).toBe("zeitnah");
  });
});
