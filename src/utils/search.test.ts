import { describe, expect, it } from "vitest";
import { defaultFilters, filterCauses } from "./filterCauses";
import { getSearchSuggestions } from "./searchSuggestions";
import { causes } from "../data/causes";
import { symptomEntries } from "../data/symptoms";
import { normalizeSearchTerm } from "./normalizeSearchTerm";
import { searchCauses } from "./searchCauses";
import { searchSymptoms } from "./searchSymptoms";

describe("deutsche Suche", () => {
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
    ["Bewusstlosigkeit", "Synkope"], ["Palpitationen", "Tachykardie"]])(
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
    expect(causes.find(c => c.id === "diabetes-mellitus-entgleisung")?.urgency).toBe("zeitnah");
  });
});
