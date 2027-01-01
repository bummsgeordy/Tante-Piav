/* global document, window, getComputedStyle, history, localStorage, sessionStorage, navigator, caches */
/** Optional production smoke test. Playwright and its browsers stay outside the app. */
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { extname } from "node:path";
import { Buffer } from "node:buffer";
import { URL } from "node:url";
import { once } from "node:events";
import process from "node:process";
import console from "node:console";

const require = createRequire(import.meta.url);
const { chromium, webkit } = require(require.resolve("playwright", { paths: [process.cwd(), ".cache/browser"] }));
const types = { ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".svg": "image/svg+xml", ".ico": "image/x-icon",
  ".html": "text/html; charset=utf-8", ".webmanifest": "application/manifest+json", ".woff2": "font/woff2" };
const dist = new Map(readdirSync("dist", { recursive: true })
  .filter(name => types[extname(name)]).map(name => [name, readFileSync("dist/" + name)]));
const sha = body => createHash("sha256").update(body).digest("base64");
const current = dist.get("index.html");
const prior = Buffer.from(current.toString().replace("<head>", '<head><meta name="test-release" content="prior">'));
const oldWorker = dist.get("service-worker.js").toString()
  .replace('CACHE_NAME = CACHE_PREFIX + "', 'CACHE_NAME = CACHE_PREFIX + "prior-')
  .replace(sha(current), sha(prior));
assert(oldWorker.includes(sha(prior)) && !prior.equals(current));

// Two releases on a disposable origin. Never edit dist or touch a user's browser profile.
let old = false;
let unreachable = false;
let incomplete = false;
const server = createServer((req, res) => {
  if (unreachable) return req.socket.destroy();
  const name = req.url.slice(1).replace(/(^|\/)$/, "$1index.html");
  if (incomplete && name.endsWith(".ico")) return res.writeHead(404).end();
  if (!dist.has(name)) return res.writeHead(404).end();
  res.setHeader("Content-Type", types[extname(name)]);
  res.setHeader("Cache-Control", "no-store");
  res.end(old && name === "service-worker.js" ? oldWorker : old && name === "index.html" ? prior : dist.get(name));
});
server.listen(0, "127.0.0.1");
await once(server, "listening");
const origin = "http://127.0.0.1:" + server.address().port;
const button = (p, name) => p.getByRole("button", { name, exact: true });
const active = p => p.locator("fieldset [aria-pressed=true]");
const warnings = p => p.locator("aside[aria-label=Warnzeichen]");
const scope = p => p.locator("#app-orientation select");
const shortcut = p => p.locator("main nav a").last();
const input = p => p.locator("main input").first();
const ready = p => p.waitForFunction(() => window.testReady);
const open = async (p, path = "/") => {
  await p.goto(origin + path);
  await ready(p);
};
const checkWidth = async (p, label) => {
  const spill = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  assert(spill <= 1, label + ": Überbreite " + spill);
};
const search = async (p, query) => {
  await input(p).fill(query);
  await input(p).press("Enter");
};
async function nav(p, name) {
  const menu = p.locator(".site-menu");
  if (await menu.isVisible()) await menu.click();
  await p.locator("#siteLinks").getByRole("link", { name, exact: true }).click();
}

async function checkDialog(p, trigger, label, escape = false) {
  await trigger.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
  const y = await p.evaluate(() => window.scrollY);
  await trigger.focus();
  await p.keyboard.press("Enter");
  const modal = p.locator("dialog[open]");
  await modal.waitFor();
  await p.waitForFunction(() => document.activeElement?.textContent?.trim() === "Zurück");
  assert((await modal.locator("header").innerText()).includes(label), label);
  await checkWidth(p, "Detail");
  if (escape) await p.keyboard.press("Escape");
  else await button(modal, "Zurück").click();
  await modal.waitFor({ state: "hidden" });
  await p.waitForFunction(({ pos, el }) => Math.abs(window.scrollY - pos) <= 2 &&
    document.activeElement === el, { pos: y, el: await trigger.elementHandle() });
}

async function checkPath(p, touch) {
  await open(p);
  const example = p.locator(".start-lines a").first();
  if (touch) await example.tap();
  else {
    await example.focus();
    await p.keyboard.press("Tab");
    await p.keyboard.press("Shift+Tab");
    assert(await example.evaluate(el => document.activeElement === el && getComputedStyle(el).outlineStyle !== "none"));
    await p.keyboard.press("Enter");
  }
  await active(p).waitFor();
  assert.equal(await active(p).innerText(), "Plötzlich / neu");
  assert.equal(p.url(), origin + "/symptome/dyspnoe/");
  assert.match(await warnings(p).innerText(), /Stridor/);
  await checkWidth(p, "Symptom");
  await checkDialog(p, button(p, "Lungenembolie").first(), "Plötzlich / neu", true);
  await nav(p, "App");
  await scope(p).waitFor();
  assert.equal(await scope(p).inputValue(), "akut");
  assert.equal(await p.locator("#causes article").count(), 23);
  await checkWidth(p, "Schema");
  await checkDialog(p, button(p, "Details: Lungenembolie"), "Plötzlich / neu");
  await scope(p).selectOption("belastung");
  assert((await p.locator("#causes .sticky").last().innerText()).includes("Bei Belastung"));
  await p.goBack();
  assert.equal(await active(p).innerText(), "Plötzlich / neu");
  await p.goForward();
  assert.equal(await scope(p).inputValue(), "belastung");
  await p.locator("main aside select").nth(1).selectOption("selten");
  await p.getByText(/blenden alle Beispiele/).waitFor();
  assert((await p.locator("#causes article").count()) > 0);
  assert(await warnings(p).isVisible());
  await button(p, "Filter zurücksetzen").click();
  assert.equal(await scope(p).inputValue(), "belastung");
  await p.locator("main aside select").first().selectOption("dermatologie");
  await button(p, "Filter zurücksetzen").waitFor();
  assert(await warnings(p).isVisible());
  await checkWidth(p, "Leerer Filter");
  await button(p, "Filter zurücksetzen").click();
  assert.equal(await p.locator("#causes article").count(), 23);
  await p.locator("main aside select").first().selectOption("innere-medizin");
  await p.locator("#causes nav:visible").getByRole("button", { name: "Zu Autoimmun springen" }).click();
  await p.waitForFunction(() => {
    const heading = document.querySelector("#section-autoimmun h2").getBoundingClientRect();
    const bar = document.querySelector("#causes .sticky:not(nav)").getBoundingClientRect();
    return heading.top >= bar.bottom + 5 && heading.bottom < window.innerHeight;
  });
  await button(p, "Zurücksetzen").click();
  await button(p, "Alle Ursachen").click();
  assert.equal(await scope(p).count(), 0);
  assert.equal(await p.locator("#causes article").count(), 0);
  await open(p, "/symptome/dyspnoe/");
  assert.equal(await active(p).innerText(), "Unklar");
  await button(p, "Akut schlechter").click();
  await shortcut(p).click();
  assert.equal(await scope(p).inputValue(), "verschlechtert");
  await p.reload();
  await ready(p);
  assert.equal(await scope(p).count(), 0);
  await open(p, "/symptome/husten/");
  await button(p, "Heiserkeit").click();
  assert.match(await p.locator("main").innerText(), /vier Wochen/);
  await shortcut(p).click();
  await p.locator("main aside select").last().selectOption("notfall");
  assert.equal(await p.locator("#causes article").count(), 13);
  assert(await warnings(p).isVisible());
  await checkWidth(p, "Husten");
  await open(p);
  await search(p, "keine Luftnot");
  await p.getByText(/Verneinungen/).waitFor();
  assert.equal(await active(p).count(), 0);
  assert.equal(new URL(p.url()).search, "");
  assert(!await p.evaluate(() => JSON.stringify([localStorage, sessionStorage, history.state]).includes("Luftnot")));
  await open(p);
  await search(p, "xqj589");
  await p.getByText(/Ein fehlender Treffer/).waitFor();
  await open(p);
  await input(p).fill("Luftn");
  await p.getByRole("group", { name: "Suchvorschläge" }).getByRole("button", { name: /^Luftnot Symptom$/ }).click();
  assert.equal(await active(p).innerText(), "Unklar");
  await open(p);
  await search(p, "Muskelschwäche oder Herzrhythmusstörungen");
  await button(p, "Muskelschwäche").click();
  await p.locator("#symptom-muskelschwaeche-content").waitFor();
  await nav(p, "App");
  await p.locator("#app-orientation").waitFor();
  assert(await warnings(p).isVisible());
  assert((await p.locator("#causes article").count()) > 0);
  await open(p);
  await search(p, "Ältere Person mit Luftnot, Ödemen und neuer Medikation");
  assert.equal(await active(p).innerText(), "Mit Ödemen");
  await p.getByRole("link", { name: /Auch prüfen:/ }).click();
  assert.equal(await active(p).innerText(), "Mit Luftnot");
  await p.getByRole("link", { name: /Auch prüfen:/ }).click();
  assert.equal(await active(p).innerText(), "Mit Ödemen");
}

async function checkQuestions(p) {
  const examples = [
    ["plötzlich Luftnot", "Plötzlich / neu"], ["zunehmende Atemnot seit Monaten", "Seit Monaten"],
    ["Luftnot beim Treppensteigen", "Bei Belastung"], ["seit heute deutlich schlechter bei chronischer Dyspnoe", "Akut schlechter"],
    ["Husten mit Stridor", "Atemweg / Vitalzeichen"], ["Husten mit anhaltender Heiserkeit", "Heiserkeit"],
    ["Akuter Husten", "Neu aufgetreten"], ["Husten und Brustschmerzen", "Brustschmerz"],
    ["Husten mit Blut", "Bluthusten"], ["Chronischer Husten", "Anhaltend"],
    ["Herzstolpern in Ruhe", "In Ruhe"], ["Herzrasen mit Synkope", "Mit Synkope"],
    ["Herzrasen bei Belastung", "Bei Belastung"],
    ["Neu hoher Blutdruck", "Neu gemessen"], ["Hoher Blutdruck bei niedrigem Kalium", "Kalium niedrig"],
    ["Blutdruck hoch trotz Medikamenten", "Trotz Medikation"],
    ["Zufällig niedrige eGFR", "Einzelwert"], ["Kreatinin steigt schnell", "Rascher Anstieg"],
    ["Durchfall nach Ernährungswechsel", "Ernährung / Medikamente", "Akuter Durchfall"],
    ["Durchfall mit Blut und Gewichtsverlust", "Blut / Gewichtsverlust", "Chronischer Durchfall"],
    ["Akuter Durchfall mit Blut", "Blut / Gewichtsverlust"],
    ["Chronischer Durchfall nach dem Essen", "Ernährung / Medikamente"],
    ["Seit heute ein Bein geschwollen", "Einseitig neu"], ["Seit Monaten beide Beine geschwollen", "Beidseits seit Monaten"],
    ["Zufallsbefund Anämie", "Zufallsbefund"], ["Anämie und Blutung", "Zunahme / Blutverlust"],
    ["Plötzlich heißes geschwollenes Gelenk", "Plötzlich heiß"], ["Wiederkehrende Morgensteifigkeit", "Morgensteifigkeit"],
    ["Wiederholt geschwollenes Knie", "Wiederkehrend"], ["Rheuma und plötzlich heißes Knie", "Ein Gelenk neu heiß"],
    ["Ich bin dauernd müde", "Dauernd müde"], ["Müdigkeit mit Gewichtsverlust", "Mit Gewichtsverlust"],
    ["Gewichtsabnahme beabsichtigt", "Beabsichtigt"], ["Gewichtsverlust bei wenig Essen", "Wenig gegessen"],
    ["Ungewollter Gewichtsverlust", "Ungewollt"],
    ["Luftnot und Ödeme", "Mit Ödemen"], ["Ödeme und Luftnot", "Mit Luftnot"],
    ["Viel Durst und häufiges Wasserlassen", "Durst / häufige Miktion"], ["Durst Erbrechen und tiefe Atmung", "Erbrechen / tiefe Atmung"]
  ];
  const seen = new Set();
  for (const [q, label, choice] of examples) {
    await open(p);
    await search(p, q);
    if (choice) await button(p, choice).click();
    assert.equal(await active(p).textContent(), label, q);
    seen.add(p.url() + ":" + label);
    await checkWidth(p, q);
    const example = p.locator("main button[aria-haspopup=dialog]").first();
    const name = await example.textContent();
    await example.click();
    await p.locator("dialog[open]").waitFor();
    assert.equal(await p.locator("#cause-detail-title").textContent(), name, q);
    await p.keyboard.press("Escape");
    await shortcut(p).click();
    assert.equal(await scope(p).locator("option:checked").textContent(), label, q);
    const marked = p.locator("#causes article").filter({ hasText: "Beispiel zur Frage" });
    assert((await marked.locator("h3").allTextContents()).includes(name), q);
    assert(await warnings(p).isVisible());
    await checkWidth(p, q + " App");
  }
  assert.equal(seen.size, 39, "Die Browserprüfung muss jede Praxisvariante öffnen.");
}

async function checkLists(p) {
  await open(p, "/#symptoms");
  assert.equal(p.url(), origin + "/symptome/");
  await search(p, "Husten mit Stridor");
  await active(p).waitFor();
  assert.equal(await active(p).innerText(), "Atemweg / Vitalzeichen");
  await button(p, "Heiserkeit").click();
  await nav(p, "App");
  assert.equal(await scope(p).inputValue(), "stimme");
  await search(p, "Husten mit Atemnot");
  await p.waitForFunction(() => document.querySelector("#app-orientation select")?.value === "atemweg");
  await button(p, "Alle Ursachen").click();
  await button(p, "Alles ausklappen").click();
  assert.equal(await p.locator("#causes article").count(), 381);
  await button(p, "Alles einklappen").click();
  await p.locator("#acronym-nav-expanded button").first().click();
  const rail = p.locator("#causes nav[aria-hidden=false]:visible");
  await rail.waitFor();
  for (const i of [1, 2, 8, 3, 0]) {
    await rail.locator("button").nth(i).click();
    await p.waitForFunction(index => {
      const nav = [...document.querySelectorAll("#causes nav")].find(el => el.offsetHeight > 0);
      return nav.querySelectorAll("button")[index].getAttribute("aria-current") === "location";
    }, i);
    const section = p.locator("#causes [data-category-id]").nth(i);
    assert.equal(await section.locator("h2 button").getAttribute("aria-expanded"), "true");
    const start = await p.evaluate(() => window.scrollY);
    await p.waitForTimeout(100);
    assert(Math.abs(await p.evaluate(() => window.scrollY) - start) < 2, "Scrollsprung " + i);
  }
  await open(p, "/symptome/");
  await button(p, "Oberthemen ausklappen").click();
  assert.equal(await p.locator("#symptom-results article").count(), 68);
  await button(p, "Alles ausklappen").click();
  assert.equal(await warnings(p).count(), 68);
  await checkWidth(p, "Alle Symptome");
  await button(p, "Alles einklappen").click();
  assert.equal(await p.locator("#symptom-results article").count(), 0);
  await open(p, "/podcast/");
  await p.locator("#episode-5 > summary").click();
  await p.locator("#episode-5 details summary").filter({ hasText: "Ursachenkarten" }).click();
  await p.locator("#episode-5").getByRole("button", { name: /IgA-Nephropathie/ }).click();
  const dialog = p.locator("dialog[open]");
  await dialog.locator("summary").filter({ hasText: "Denkfabrik Medizin" }).click();
  assert.match(await dialog.locator("a").filter({ hasText: "Folge 5" }).getAttribute("href"), /Folge-5-/);
  await button(dialog, "Zurück").click();

  await input(p).fill("Folge 5");
  await open(p, "/podcast/#episode-53");
  const episode = p.locator("#episode-53[open]");
  await episode.waitFor();
  await p.reload();
  await ready(p);
  await episode.waitFor();
  assert.equal(await episode.locator("details[open]").count(), 0, "Fallauflösung bleibt verborgen");
  assert.match(await episode.innerText(), /9 Ursachengruppen \+ Zusatzperspektive/);
  await episode.locator("details summary").filter({ hasText: "Ursachenkarten" }).click();
  await checkWidth(p, "Folge 53");
  await button(episode, "Vorhofmyxom").click();
  await dialog.locator("summary").filter({ hasText: "Denkfabrik Medizin" }).click();
  assert.match(await dialog.locator("a").filter({ hasText: "Folge 53" }).getAttribute("href"), /Folge-53-/);
  await button(dialog, "Zurück").click();
  await episode.getByRole("link", { name: /Synkope/ }).click();
  await p.waitForURL(origin + "/symptome/synkope-kollaps/");
  await p.locator("main summary").filter({ hasText: "Denkfabrik Medizin" }).first().click();
  assert.match(await p.locator("main a:visible").filter({ hasText: "Folge 53" }).first().getAttribute("href"), /Folge-53-/);
}

async function checkLoading(b) {
  const p = await b.newPage({ serviceWorkers: "block" });
  p.setDefaultTimeout(5800);
  for (const action of ["example", "submit"]) {
    const gate = Promise.withResolvers();
    await p.route("**/assets/index-*.js", async route => {
      await gate.promise;
      await route.continue();
    }, { times: 1 });
    await p.goto(origin, { waitUntil: "commit" });
    if (action === "example") await p.locator(".start-lines a").first().click({ noWaitAfter: true });
    else await search(p, "plötzlich Luftnot");
    gate.resolve();
    await p.waitForURL(origin + "/symptome/dyspnoe/").catch(() => {
      throw new Error(action + ": unerwartetes Ziel " + p.url());
    });
    assert.equal(await active(p).innerText(), "Plötzlich / neu", action);
  }
  await p.context().close();
  const failing = await b.newPage({ serviceWorkers: "block" });
  failing.setDefaultTimeout(5800);
  const pattern = "**/assets/SymptomsPage-*.js";
  await failing.route(pattern, route => route.abort());
  await failing.goto(origin);
  await failing.locator(".start-lines a").first().click();
  const retry = button(failing, "App neu laden");
  await retry.waitFor();
  await failing.unroute(pattern);
  await retry.click();
  assert.equal(await active(failing).innerText(), "Unklar");
  await failing.context().close();
}

async function offline(p, engine) {
  old = true;
  await open(p);
  assert.equal(await p.locator("meta[name=test-release]").count(), 1);
  await p.waitForFunction(() => !!navigator.serviceWorker.controller);
  const own = await p.evaluate(async () => {
    await caches.open("another-site");
    return (await caches.keys()).find(k => k.startsWith("tante-piav-pwa-") && k.includes(":prior-"));
  });
  assert(own);
  await p.context().setOffline(true);
  await p.getByText(/Offline: gespeicherte Inhalte/).waitFor();
  // WebKit's emulated offline mode can reject navigation before it reaches
  // the service worker. Also cut real access to every file on our origin.
  if (engine === webkit) await p.context().setOffline(false);
  unreachable = true;
  await p.reload();
  await ready(p);
  if (engine === chromium) await p.getByText(/Offline: gespeicherte Inhalte/).waitFor();
  await search(p, "plötzlich Luftnot");
  assert.equal(await active(p).innerText(), "Plötzlich / neu");
  await shortcut(p).click();
  assert.equal(await scope(p).inputValue(), "akut");
  await p.locator("main aside select").first().selectOption("kardiologie");
  await checkDialog(p, button(p, "Details: Lungenembolie"), "Plötzlich / neu");
  await open(p, "/symptome/husten/");
  assert(await warnings(p).isVisible());
  if (engine === webkit) {
    // Drop only the throwaway origin's own app cache. The IndexedDB copy must still work.
    await p.evaluate(key => caches.delete(key), own);
    await open(p);
  }
  unreachable = false;
  await p.context().setOffline(false);
  old = false;
  incomplete = true;
  await p.evaluate(async () => (await navigator.serviceWorker.ready).update());
  await p.waitForFunction(async () => !(await navigator.serviceWorker.ready).installing);
  assert.equal(await button(p, "Neu laden").count(), 0);
  await open(p);
  assert.equal(await p.locator("meta[name=test-release]").count(), 1);
  incomplete = false;
  await p.evaluate(async () => (await navigator.serviceWorker.ready).update());
  await button(p, "Neu laden").waitFor();
  assert.equal(await p.locator("meta[name=test-release]").count(), 1);
  await Promise.all([p.waitForEvent("load"), button(p, "Neu laden").click()]);
  await ready(p);
  assert.equal(await p.locator("meta[name=test-release]").count(), 0);
  const keys = await p.evaluate(() => caches.keys());
  assert(keys.includes("another-site") && keys.length === 2 && !keys.includes(own), JSON.stringify(keys));
}

async function run(engine) {
  const b = await engine.launch();
  try {
    if (!process.argv[2] || process.argv[2] === "load") {
      await checkLoading(b);
      console.log(engine.name(), "Ladeverhalten OK");
    }
    const widths = engine === chromium ? [1350, 640] : [390, 320];
    for (const width of [...widths, "offline"].filter(w => !process.argv[2] || String(w) === process.argv[2])) {
      old = false;
      unreachable = incomplete = false;
      const isOffline = width === "offline";
      const p = await b.newPage(isOffline ? {} : {
        viewport: { width, height: width === 640 ? 420 : width === 320 ? 640 : 844 },
        deviceScaleFactor: width === 1350 ? 1 : 2,
        hasTouch: width < 600, isMobile: width < 600, serviceWorkers: "block", reducedMotion: "reduce"
      });
      const errors = [];
      p.on("request", r => {
        const url = new URL(r.url());
        if (url.protocol.startsWith("http") && (url.origin !== origin || url.search || r.method() !== "GET")) {
          errors.push("Unerwartete Netzwerkanfrage: " + r.resourceType());
        }
      });
      p.setDefaultTimeout(isOffline ? 12000 : 6000);
      p.on("pageerror", e => errors.push(e.message));
      p.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
      await p.addInitScript(() => document.addEventListener("piav:interactive", () => { window.testReady = true; }));
      try {
        if (isOffline) await offline(p, engine);
        else {
          await checkPath(p, width < 600);
          await checkLists(p);
          if (width === 1350 || width === 320) await checkQuestions(p);
        }
        assert.deepEqual(errors, []);
        console.log(engine.name(), width, "OK");
      } catch (e) {
        console.error(engine.name(), width, p.url(), errors, e);
        process.exitCode = 1;
        break;
      } finally {
        await p.context().close();
      }
    }
    const page = await b.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 640 } });
    await page.goto(origin + "/symptome/dyspnoe/");
    assert(await warnings(page).isVisible());
    assert(!await active(page).isVisible());
    await page.locator(".only-static summary").first().click();
    assert.match(await page.locator(".only-static details[open]").innerText(), /Lungenembolie/);
    await checkWidth(page, "Ohne JavaScript");
    await page.close();
  } finally { await b.close(); }
}

try {
  for (const engine of [chromium, webkit]) await run(engine);
} finally { server.close(); }
