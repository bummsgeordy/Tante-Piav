import { describe, expect, it } from "vitest";
import { causeById } from "./causes";
import { likelihoodLinks, topicsByCause } from "./likelihoodLinks";

describe("Themenwechsel zu LikelihoodMD", () => {
  it("verknüpft sichtbare Karten mit eindeutigen, festen Katalogzielen ohne Abfrageparameter", () => {
    for (const id of topicsByCause.keys()) {
      expect(causeById.has(id), id).toBe(true);
      const links = likelihoodLinks(id);
      expect(links.length).toBeGreaterThan(0);
      expect(new Set(links.map(link => link.href)).size).toBe(links.length);
      for (const { href, label } of links) {
        expect(label.trim()).not.toBe("");
        expect(href).toMatch(/^https:\/\/likelihood\.engert\.me\/rechner\/#(erkrankung|frage|untersuchung)=[a-z0-9-]+$/);
      }
    }
  });

  it("trennt Tests, körperliche Befunde und Teilfragen", () => {
    const hashes = (id: string) => likelihoodLinks(id).map(link => new URL(link.href).hash);
    expect(hashes("herzinsuffizienz")).toEqual(["#erkrankung=herzinsuffizienz", "#untersuchung=herzinsuffizienz"]);
    expect(hashes("nebenniereninsuffizienz-cushing")).toEqual([
      "#frage=primary-ai", "#frage=central-ai", "#erkrankung=cushing-syndrom-hyperkortisolismus"
    ]);
    expect(hashes("steroid-nebenniereninsuffizienz")).toEqual(["#frage=steroid-recovery"]);
    expect(hashes("appendizitis")).toEqual(["#untersuchung=appendizitis"]);
    expect(hashes("schilddruesenfunktionsstoerungen")).toEqual([
      "#untersuchung=hypothyreose", "#untersuchung=hyperthyreose", "#erkrankung=schilddrusenfunktionsstorung"
    ]);
    expect(hashes("diabetischer-fussinfekt")).toEqual(["#untersuchung=diabetischer-fuss"]);
    expect(likelihoodLinks("diabetischer-fussinfekt")[0].label).toContain("Osteomyelitis");
    expect(hashes("avp-defizienz-zentraler-diabetes-insipidus")).toEqual([]);
    expect(hashes("unbekannt")).toEqual([]);
  });
});
