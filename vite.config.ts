import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { defineConfig, runnerImport, type Plugin, type Rolldown } from "vite";
import react from "@vitejs/plugin-react";
import type { PageId } from "./src/types/navigation";

// Fetch the current view and its static imports alongside the shell, not all routes.
function preloadView(bundle: Rolldown.OutputBundle, page: PageId, template: string, base: string) {
  if (page === "home") return "";
  const views = { symptoms: "SymptomsPage", app: "HomePage", podcast: "PodcastPage", about: "AboutPage" };
  const view = Object.values(bundle).find(chunk => chunk.type === "chunk" &&
    chunk.facadeModuleId?.endsWith(`/pages/${views[page]}.tsx`));
  if (!view) throw new Error(`Seitenmodul fehlt: ${page}`);
  const files = new Set<string>();
  function collect(file: string) {
    const chunk = bundle[file];
    if (chunk?.type !== "chunk" || files.has(file) || template.includes(`"${base}${file}"`)) return;
    files.add(file);
    chunk.imports.forEach(collect);
  }
  collect(view.fileName);
  return [...files].map(file => `<link rel="modulepreload" crossorigin href="${base}${file}" />`).join("");
}

async function buildPages(dir: string, bundle: Rolldown.OutputBundle, base: string) {
  if (!/^\/(?:[a-zA-Z0-9_-]+\/)*$/.test(base)) throw new Error(`Ungültiger Basispfad: ${base}`);
  const template = readFileSync(join(dir, "index.html"), "utf8");
  const { module: { documents, legacyRedirects, sitemapUrl } } = await runnerImport<typeof import("./src/prerender")>(
    "./src/prerender.tsx", { configFile: false, base }
  );
  const files = new Set<string>();
  for (const { page, path, head, markup } of documents) {
    const file = path + "index.html";
    if (files.has(file) || !/^(?:[a-z0-9-]+\/)*$/.test(path)) {
      throw new Error(`Ungültiger oder doppelter Seitenpfad: ${path}`);
    }
    const html = template
      .replace("<title>TANTE PIAV</title>", () => head + preloadView(bundle, page, template, base))
      .replace('<div id="root"></div>', () => `<div id="root" data-path="${path}">${markup}</div>`);
    if (!html.includes(head) || !html.includes(markup) || !html.includes(`href="${base}symptome/"`)) {
      throw new Error(`HTML-Vorlage unvollständig: ${file}`);
    }
    mkdirSync(join(dir, path), { recursive: true });
    writeFileSync(join(dir, file), html);
    files.add(file);
  }
  // GitHub Pages serves static files. Keep these instant redirects out of the sitemap and offline cache.
  const canonicals = new Map(documents.map(doc => [doc.path, doc.canonical]));
  for (const [from, target] of legacyRedirects) {
    const href = base + target;
    const canonical = canonicals.get(target);
    if (!canonical || files.has(from + "index.html")) throw new Error(`Ungültige Weiterleitung: ${from}`);
    mkdirSync(join(dir, from), { recursive: true });
    writeFileSync(join(dir, from, "index.html"), `<!doctype html>
<html lang="de"><head><meta charset="utf-8">
<meta http-equiv="refresh" content="0;url=${href}">
<link rel="canonical" href="${canonical}">
<title>Weiterleitung | TANTE PIAV</title></head>
<body><a href="${href}">Weiter zur richtigen Seite bei TANTE PIAV</a></body></html>`);
  }
  const entries = documents.map(({ canonical }) => `  <url><loc>${canonical}</loc></url>`);
  writeFileSync(join(dir, "sitemap.xml"), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries, "</urlset>", ""
  ].join("\n"));
  writeFileSync(join(dir, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${sitemapUrl}\n`);
  return files;
}

// Pin the HTML and every lazy import to a single offline release.
function offlineRelease(): Plugin {
  let base: string;
  return {
    name: "tante-piav-offline",
    apply: "build",
    enforce: "post",
    configResolved(config) { base = config.base; },
    async writeBundle({ dir }, bundle) {
      if (!dir) throw new Error("Ausgabeverzeichnis für Offline-Build fehlt.");
      const path = join(dir, "service-worker.js");
      const worker = readFileSync(path, "utf8");
      const files = [
        ...await buildPages(dir, bundle, base), "manifest.webmanifest", "pwa-icon-192.png",
        "pwa-icon-512.png", "tante-piav-header.png", "favicon.svg",
        "favicon.ico", "favicon-32.png", "likelihood.svg",
        ...Object.keys(bundle).filter(file => file.startsWith("assets/")).sort()
      ];
      const manifest = JSON.stringify(files.map(file => {
        const digest = createHash("sha256").update(readFileSync(join(dir, file))).digest("base64");
        return [file, `sha256-${digest}`];
      }));
      const hash = createHash("sha256").update(worker).update(manifest);
      if (!worker.includes('["__FILES__"]') || !worker.includes("__RELEASE__")) {
        throw new Error("Offline-Vorlage unvollständig.");
      }
      writeFileSync(path, worker
        .replace("__RELEASE__", hash.digest("hex").slice(0, 16))
        .replace('["__FILES__"]', manifest));
    }
  };
}

export default defineConfig({
  plugins: [react(), offlineRelease()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [{ name: "medical-reference", test: /\/src\/data\/podcast(Causes|Sources)\.ts$/ }]
        }
      }
    }
  },
  server: {
    host: "127.0.0.1",
    fs: { deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", "**/.cache/**", "**/*.{srt,mp3}"] }
  },
  base: "/"
});
