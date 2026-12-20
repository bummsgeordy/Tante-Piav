import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

// Pin the HTML and every lazy import to a single offline release.
function offlineRelease(): Plugin {
  return {
    name: "tante-piav-offline",
    apply: "build",
    enforce: "post",
    writeBundle({ dir }, bundle) {
      if (!dir) throw new Error("Ausgabeverzeichnis für Offline-Build fehlt.");
      const path = join(dir, "service-worker.js");
      const worker = readFileSync(path, "utf8");
      const files = [
        "index.html", "manifest.webmanifest", "pwa-icon-192.png",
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
