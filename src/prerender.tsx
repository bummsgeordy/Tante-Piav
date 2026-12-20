import { PassThrough } from "node:stream";
import { renderToPipeableStream, renderToStaticMarkup } from "react-dom/server";
import App from "./App";
import { symptomEntries } from "./data/symptoms";
import { pageMeta, pagePath, pages, siteOrigin, type Route } from "./utils/routes";
import type { SymptomEntry } from "./types/symptom";

// Wait for the same lazy views that the browser uses, never publish a loading skeleton.
function render(route: Route) {
  return new Promise<string>((resolve, reject) => {
    const output = new PassThrough();
    let markup = "";
    output.setEncoding("utf8");
    output.on("data", chunk => { markup += chunk; });
    output.on("error", reject);
    output.on("end", () => resolve(markup));
    const stream = renderToPipeableStream(<App initialRoute={route} />, {
      onAllReady() { stream.pipe(output); },
      onError: reject
    });
  });
}

async function documentFor(page: Route["page"], entry?: SymptomEntry) {
  const path = pagePath(page, entry?.id);
  const { title, canonical, description } = pageMeta(page, entry);
  const head = renderToStaticMarkup(<>
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={canonical} />
    <meta property="og:url" content={canonical} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
  </>);
  const markup = await render({ page, symptomId: entry?.id ?? null });
  return { page, path, canonical, head, markup };
}

export const documents = await Promise.all([
  ...pages.map(page => documentFor(page)),
  ...symptomEntries.map(entry => {
    if (!entry.lastSourceReview || !entry.sources.length || entry.reviewStatus === "draft") {
      throw new Error(`Quellenabgleich fehlt: ${entry.id}`);
    }
    return documentFor("symptoms", entry);
  })
]);
export const sitemapUrl = `${siteOrigin}/sitemap.xml`;
