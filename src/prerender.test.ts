import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { documents, legacyRedirects, sitemapUrl } from "./prerender";
import { symptomEntries } from "./data/symptoms";
import { legacyPage, pagePath, pages, parseRoute, siteOrigin } from "./utils/routes";

describe("Statische Seiten und Navigation", () => {
  const byPath = new Map(documents.map(doc => [doc.path, doc]));

  it("erhält Umlaute in langen HTML-Seiten ohne Null- oder Ersatzzeichen", () => {
    for (const { path, head, markup } of documents) {
      expect((head + markup).includes("\0"), path).toBe(false);
      expect((head + markup).includes("\uFFFD"), path).toBe(false);
    }
    expect(byPath.get("podcast/")!.markup).toContain("Hyperkaliämie");
  });

  it("verwendet eindeutige Titel und kanonische URLs auf der Pages-Domain", () => {
    expect(siteOrigin).toBe("https://" + readFileSync("public/CNAME", "utf8").trim());
    expect(sitemapUrl).toBe(siteOrigin + "/sitemap.xml");
    expect(byPath.size).toBe(pages.length + symptomEntries.length);
    const titles = new Set<string>();
    for (const { path, head, markup, canonical } of documents) {
      expect(canonical).toBe(siteOrigin + "/" + path);
      expect(head).toContain(`rel="canonical" href="${canonical}"`);
      expect(head).toContain(`property="og:url" content="${canonical}"`);
      expect(head).toMatch(/name="description" content="[^"]+"/);
      const title = head.match(/<title>(.+?)<\/title>/)?.[1];
      expect(title).toBeTruthy();
      titles.add(title!);
      expect(markup.match(/<h1[ >]/g), path).toHaveLength(1);
      expect(markup).not.toContain("Ansicht wird geladen");
    }
    expect(titles.size).toBe(documents.length);
  });

  it("löst interne Links direkt von jeder Unterseite ohne HTML-Basispfad auf", () => {
    for (const { canonical, markup } of documents) {
      for (const [, href] of markup.matchAll(/<a [^>]*href="([^"]*)"/g)) {
        const target = new URL(href, canonical);
        if (target.origin !== siteOrigin) continue;
        expect(href, canonical).toBe(target.pathname);
        expect(byPath.has(target.pathname.slice(1)), `${canonical} → ${href}`).toBe(true);
      }
    }
  });

  it("leitet alte verschachtelte Pfade direkt um und überschreibt keine Seiten", () => {
    expect(legacyRedirects.get("symptome/symptome/dyspnoe/")).toBe("symptome/dyspnoe/");
    expect(legacyRedirects.get("podcast/symptome/muedigkeit/")).toBe("symptome/muedigkeit/");
    expect(legacyRedirects.get("symptome/oedeme/schema/")).toBe("schema/");
    expect(legacyRedirects.get("ueber/ueber/")).toBe("ueber/");
    expect(legacyRedirects.get("schema/symptome/")).toBe("symptome/");
    for (const [from, to] of legacyRedirects) {
      expect(byPath.has(from)).toBe(false);
      expect(byPath.has(to)).toBe(true);
    }
  });

  it("verlinkt jede sichtbare Karte und rendert Inhalte vor dem ersten Skriptaufruf", () => {
    const overview = byPath.get("symptome/")!.markup;
    for (const entry of symptomEntries) {
      const path = pagePath("symptoms", entry.id);
      expect(parseRoute(path)).toEqual({ page: "symptoms", symptomId: entry.id });
      expect(parseRoute(path + "index.html")).toEqual(parseRoute(path));
      expect(overview).toContain(`href="/${path}"`);
      const { markup } = byPath.get(path)!;
      expect(markup).toContain(`id="symptom-${entry.id}-content"`);
      expect(markup).toContain("Quellenabgleich:");
      expect(markup).toContain("Warnzeichen");
      expect(markup).toContain("nicht verpassen");
    }
  });

  it("erhält die vier Praxisbeispiele und die bisherigen Lesezeichen", () => {
    const home = byPath.get("")!.markup;
    for (const slug of ["dyspnoe", "muedigkeit", "brustschmerz", "oedeme"]) {
      expect(home).toContain(`href="/symptome/${slug}/"`);
    }
    for (const page of pages) {
      expect(legacyPage("#" + page)).toBe(page);
      expect(parseRoute(pagePath(page))).toEqual({ page, symptomId: null });
    }
    expect(legacyPage("#examples")).toBeUndefined();
    expect(parseRoute("symptome/../")).toBeNull();
  });

  it("veröffentlicht neutrale, auch ohne Skript lesbare Vergleichsfälle", () => {
    const preview = byPath.get("symptome/dyspnoe/")!.head;
    expect(preview).toContain("länger bestehender Atemnot");
    expect(preview).not.toContain("Welche Ursachen kommen für plötzlich");
    for (const entry of symptomEntries.filter(s => s.guide)) {
      const { markup } = byPath.get(pagePath("symptoms", entry.id))!;
      expect(markup).toContain('class="only-static"');
      expect(markup.match(/aria-pressed="true"/g)).toHaveLength(1);
      expect(markup).toMatch(/aria-pressed="true"[^>]*>Unklar</);
      for (const presentation of entry.guide!.presentations) {
        expect(markup).toContain(presentation.reasoning);
        expect(markup).toContain(presentation.next);
      }
    }
    expect(byPath.get("schema/")!.markup).not.toContain('id="app-orientation"');
  });
});
