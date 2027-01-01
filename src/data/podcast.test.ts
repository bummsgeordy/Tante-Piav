import { causeById } from "./causes";
import { podcastCauses } from "./podcastCauses";
import { podcastFindings } from "./podcastSymptoms";
import { causeEpisodes, symptomEpisodes } from "./podcastLinks";
import { describe, expect, it } from "vitest";
import { categories, causeGroups } from "./categories";
import { episodes, notes, contextNotes, reasoningSteps } from "./podcast";
import { comparisons } from "./podcastComparisons";
import { findEpisodes, podcastSymptoms } from "../utils/podcastSearch";

const seconds = (value: string) => value.split(":").reduce((s, v) => 60*s + Number(v), 0);

describe("Denkfabrik Medizin", () => {
  it("zeigt beim Öffnen und nach dem Leeren alle Folgen einschließlich Trailer", () => {
    for (const query of ["", "  ", "…"]) {
      expect(findEpisodes(query)).toEqual(episodes);
      expect(findEpisodes(query, "TANTE PIAV")).toEqual(episodes.filter(e => e.format === "TANTE PIAV"));
    }
    expect(findEpisodes("xyzkeinTreffer")).toEqual([]);
    expect(findEpisodes("Folge 0")[0].format).toBe("Trailer");
  });

  it("hat pro Folge einschließlich Trailer genau eine redaktionelle Notiz", () => {
    expect(episodes.map(e => e.number)).toEqual(Array.from({ length: episodes.length }, (_, i) => i));
    expect(episodes.map(e => e.number)).toEqual(Object.keys(notes).map(Number));
    expect(new Set(episodes.map(e => e.url)).size).toBe(episodes.length);
    for (const e of episodes) {
      expect(e.url).toMatch(/^https:\/\/podcasters\.spotify\.com\//);
      expect(e.summary && e.topic && e.outcome).toBeTruthy();
      expect(e.at).toMatch(/^(\d\d:)?\d\d:[0-5]\d$/);
      expect(seconds(e.at)).toBeLessThan(seconds(e.duration));
      if (e.followUp) {
        expect(e.followUp.number).toBeGreaterThan(e.number);
        const next = episodes[e.followUp.number];
        expect(next.number).toBe(e.followUp.number);
        expect(seconds(e.followUp.at)).toBeLessThan(seconds(next.duration));
      }
      expect(Number.isFinite(Date.parse(e.date))).toBe(true);
    }
  });

  it("trennt Fallhypothesen, Fachhinweise und Methoden und verlinkt nur bekannte Ziele", () => {
    const ids = causeGroups.map(category => category.id);
    for (const e of episodes) {
      expect(Object.keys(e.axes).length > 0).toBe(["Fall", "TANTE PIAV"].includes(e.format));
      for (const key of Object.keys(e.axes)) expect(ids).toContain(key);
      for (const id of e.symptoms) expect(podcastSymptoms.has(id), id).toBe(true);
      if (e.primarySymptom) expect(e.symptoms[0]).toBe(e.primarySymptom);
      if (e.number > 0 && !Object.keys(e.axes).length) {
        expect(reasoningSteps.some(step => step.refs.includes(e.number)), e.title).toBe(true);
      }
    }
    for (const step of reasoningSteps) for (const n of step.refs) expect(notes[n]).toBeDefined();
    for (const [n, note] of Object.entries(contextNotes)) {
      expect(notes[Number(n)]).toBeDefined();
      expect(new URL(note.url).protocol).toBe("https:");
    }
  });

  it("verbindet alle Fallfolgen in beiden Richtungen, ohne Trailer oder Tiermedizin zuzuordnen", () => {
    const byNumber = new Map(episodes.map(episode => [episode.number, episode]));
    for (const [type, links] of [["causeIds", causeEpisodes], ["symptoms", symptomEpisodes]] as const) {
      for (const [id, numbers] of Object.entries(links)) {
        expect(type === "causeIds" ? causeById.has(id) : podcastSymptoms.has(id), id).toBe(true);
        expect(numbers.length, id).toBeGreaterThan(0);
        expect(new Set(numbers).size, id).toBe(numbers.length);
        for (const n of numbers) expect(byNumber.get(n)?.[type], id).toContain(id);
      }
      for (const episode of episodes) {
        if (episode.number === 0 || episode.number === 32) expect(episode[type]).toEqual([]);
        if (["Fall", "TANTE PIAV"].includes(episode.format)) expect(episode[type].length, episode.topic).toBeGreaterThan(0);
      }
    }
  });

  it("verwendet für neue Podcastkarten nur veröffentlichte Ziele und separate Fachquellen", () => {
    for (const card of [...podcastFindings, ...podcastCauses]) {
      const links = "kind" in card ? symptomEpisodes : causeEpisodes;
      expect(links[card.id]?.length, card.title).toBeGreaterThan(0);
      expect(card.redFlags.length, card.title).toBeGreaterThan(0);
      expect(card.sources.some(source => source.accessedAt && !/spotify|podigee|denkfabrik/.test(source.url)), card.title).toBe(true);
    }
    for (const entry of podcastFindings) {
      const ids = [...entry.commonCauseIds, ...entry.importantCauseIds, ...entry.rareButImportantCauseIds];
      expect(ids.length, entry.title).toBeGreaterThan(0);
      for (const id of ids) expect(causeById.has(id), id).toBe(true);
    }
  });

  it("findet Krankheitsbilder und Symptomvarianten auch über die Karten", () => {
    for (const term of ["Mikrohaematurie", "Blut im Urin", "IgA-Nephropathie"]) {
      expect(findEpisodes(term).map(e => e.number)).toEqual(expect.arrayContaining([5, 33]));
    }
    expect(findEpisodes("Pseudogicht").map(e => e.number)).toContain(20);
    expect(findEpisodes("Knotenrose").map(e => e.number)).toContain(4);
    expect(findEpisodes("Pankreopriver Diabetes").map(e => e.number)).toContain(51);
  });

  it("trennt in Folge 53 Neurologie und Neoplasien und verknüpft den Synkopenfall", () => {
    const [episode] = findEpisodes("Folge 53", "TANTE PIAV");
    expect(episode.symptoms[0]).toBe("synkope-kollaps");
    for (const { id } of categories) expect(episode.axes[id]).toBeTruthy();
    expect(episode.axes.neoplastisch).toContain("Vorhofmyxom");
    expect(episode.axes.zusatz).toContain("Neurologie");
    expect(episode.causeIds).toEqual(expect.arrayContaining([
      "orthostatische-hypotonie", "tachyarrhythmie-bradyarrhythmie", "epileptischer-anfall",
      "borreliose", "vorhofmyxom", "long-qt-syndrom", "brugada-syndrom"
    ]));
    expect(podcastSymptoms.get("synkope-kollaps")?.rareButImportantCauseIds).toContain("vorhofmyxom");
    expect(notes[51].followUp?.number).toBe(episode.number);
    for (const term of ["#53", "Ohnmacht", "kurz bewusstlos", "Orthostase", "Neurologie", "Vorhofmyxom", "Lyme-Karditis"]) {
      expect(findEpisodes(term), term).toContain(episode);
    }
  });

  it("vergleicht mindestens zwei verschiedene Fallfolgen pro Thema und macht sie auffindbar", () => {
    for (const group of comparisons) {
      const results = findEpisodes(group.title);
      const ids = group.cases.map(item => item.number);
      expect(new Set(ids).size).toBe(ids.length);
      expect(ids.length).toBeGreaterThan(1);
      for (const number of ids) {
        expect(["TANTE PIAV", "Fall"]).toContain(notes[number].format);
        expect(results.some(item => item.number === number)).toBe(true);
      }
    }
  });

  it("unterscheidet Folgen, Umlaute und wiederkehrende Leitsymptome", () => {
    expect(findEpisodes("Folge 2").map(e => e.number)).toEqual([2]);
    expect(findEpisodes("Oedeme")).toEqual(findEpisodes("Ödeme"));
    expect(findEpisodes("Nachtschweiß").map(e => e.number)).toEqual(expect.arrayContaining([7,41,43]));
    expect(findEpisodes("Atemnot", "TANTE PIAV").map(e => e.number)).toContain(35);
    expect(findEpisodes("Pseudohyperkaliämie").map(e => e.number)).toContain(37);
    expect(findEpisodes("Chronische Diarrhö").map(e => e.number)).toContain(51);
    expect(findEpisodes("GLP-1-Rezeptoragonist").map(e => e.number)).toContain(47);
  });
});
