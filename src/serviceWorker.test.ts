import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { describe, expect, it, vi } from "vitest";

const scope = "https://example.test/Tante-Piav/";
const digest = "sha256-" + createHash("sha256").update("app()").digest("base64");
const worker = readFileSync("public/service-worker.js", "utf8")
  .replace("__RELEASE__", "test-release")
  .replace('["__FILES__"]', JSON.stringify([["assets/app.js", digest]]));

// Run the actual install handler, using the platform's fetch integrity check without a server.
function install(body: string) {
  const put = vi.fn();
  const open = vi.fn(async () => ({ put, keys: async () => ["assets/app.js"] }));
  let start!: (event: { waitUntil: (work: Promise<void>) => void }) => void;
  runInNewContext(worker, {
    self: {
      registration: { scope },
      addEventListener(name: string, handler: typeof start) {
        if (name === "install") start = handler;
      }
    },
    fetch: (_url: string, options: RequestInit) => fetch("data:text/plain," + encodeURIComponent(body), options),
    caches: { open },
    URL, Headers, Response
  });
  let result!: Promise<void>;
  start({ waitUntil(work) { result = work; } });
  return { result, open, put };
}

describe("Offline-Installation", () => {
  it("verwirft eine HTML-Ersatzseite trotz Status 200 vor dem Schreiben", async () => {
    const { result, open } = install("<html>Startseite</html>");
    await expect(result).rejects.toThrow();
    expect(open).not.toHaveBeenCalled();
  });

  it("speichert die passende Datei im eigenen Geltungsbereich auch ohne IndexedDB", async () => {
    const { result, open, put } = install("app()");
    await result;
    expect(open).toHaveBeenCalledWith("tante-piav-pwa-" + scope + ":test-release");
    expect(put).toHaveBeenCalledWith(scope + "assets/app.js", expect.any(Response));
  });
});
