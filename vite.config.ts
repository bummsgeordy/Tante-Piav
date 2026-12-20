import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { defineConfig, runnerImport, type Plugin, type Rolldown } from "vite";
import react from "@vitejs/plugin-react";
import type { PageId } from "./src/types/navigation";

// Fetch the current view and its static imports alongside the shell, not all routes.
function preloadView(bundle: Rolldown.OutputBundle, page: PageId, template: string) {
  if (page === "home") return "";
  const views = { symptoms: "SymptomsPage", app: "HomePage", podcast: "PodcastPage", about: "AboutPage" };
  const view = Object.values(bundle).find(chunk => chunk.type === "chunk" &&
    chunk.facadeModuleId?.endsWith(`/pages/${views[page]}.tsx`));
  if (!view) throw new Error(`Seitenmodul fehlt: ${page}`);
  const files = new Set<string>();
  function collect(file: string) {
    const chunk = bundle[file];
    if (chunk?.type !== "chunk" || files.has(file) || template.includes(`"./${file}"`)) return;
    files.add(file);
    chunk.imports.forEach(collect);
  }
  collect(view.fileName);
  return [...files].map(file => `<link rel="modulepreload" crossorigin href="./${file}" />`).join("");
}

async function buildPages(dir: string, bundle: Rolldown.OutputBundle) {
  const template = readFileSync(join(dir, "index.html"), "utf8");
  const { module: { documents, sitemapUrl } } = await runnerImport<typeof import("./src/prerender")>(
    "./src/prerender.tsx", { configFile: false }
  );
  const files = new Set<string>();
  for (const { page, path, head, markup } of documents) {
    const file = path + "index.html";
    if (files.has(file) || !/^(?:[a-z0-9-]+\/)*$/.test(path)) {
      throw new Error(`Ungültiger oder doppelter Seitenpfad: ${path}`);
    }
    const base = "../".repeat(path.split("/").length - 1) || "./";
    const html = template
      .replace('<base href="/"', `<base href="${base}"`)
      .replace("<title>TANTE PIAV</title>", () => head + preloadView(bundle, page, template))
      .replace('<div id="root"></div>', () => `<div id="root" data-path="${path}">${markup}</div>`);
    if (!html.includes(head) || !html.includes(markup) || !html.includes(`<base href="${base}"`)) {
      throw new Error(`HTML-Vorlage unvollständig: ${file}`);
    }
    mkdirSync(join(dir, path), { recursive: true });
    writeFileSync(join(dir, file), html);
    files.add(file);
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
  return {
    name: "tante-piav-offline",
    apply: "build",
    enforce: "post",
    async writeBundle({ dir }, bundle) {
      if (!dir) throw new Error("Ausgabeverzeichnis für Offline-Build fehlt.");
      const path = join(dir, "service-worker.js");
      const worker = readFileSync(path, "utf8");
      const files = [
        ...await buildPages(dir, bundle), "manifest.webmanifest", "pwa-icon-192.png",
        "pwa-icon-512.png", "tante-piav-header.png", "favicon.svg",
        "favicon.ico", "favicon-32.png", "likelihood.svg",
        ...Object.keys(bundle).filter(file => file.startsWith("assets/")).sort()
      ];
      const hash = createHash("sha256").update(worker);
      for (const file of files) hash.update(file).update(readFileSync(join(dir, file)));
      writeFileSync(path, worker
        .replace("__RELEASE__", hash.digest("hex").slice(0, 16))
        .replace('["__FILES__"]', JSON.stringify(files)));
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
  base: "./"
});
