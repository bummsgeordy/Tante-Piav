import { legacyPage, pageHref, pageMeta, parseRoute, type Route } from "./routes";

// Back/forward within this document can recover a curated choice. A reload,
// a copied link or a new tab always starts from the neutral, public page.
const contexts = new Map<number, Route>();
let sequence = Date.now();

export function readRoute(): Route {
  const legacy = legacyPage(location.hash);
  if (legacy) {
    const route = { page: legacy, symptomId: null };
    writeRoute(route, true);
    return route;
  }
  const root = import.meta.env.BASE_URL;
  const route = parseRoute(location.pathname.slice(root.length));
  if (!route) return { page: "home", symptomId: null };
  const saved = contexts.get(history.state?.piav);
  return saved?.page === route.page && (route.page === "app" || saved.symptomId === route.symptomId)
    ? saved : route;
}

export function writeRoute(route: Route, replace = false) {
  const url = new URL(pageHref(route.page, route.symptomId), location.origin);
  const update = replace || url.pathname === location.pathname;
  if (update) contexts.delete(history.state?.piav);
  const state = route.symptomId ? { piav: ++sequence } : null;
  if (state) contexts.set(state.piav, route);
  if (update) history.replaceState(state, "", url);
  else history.pushState(state, "", url);
}

export function setPageMeta({ title, description, canonical }: ReturnType<typeof pageMeta>) {
  document.title = title;
  const link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]') ??
    document.head.appendChild(document.createElement("link"));
  link.rel = "canonical";
  link.href = canonical;
  for (const [key, value] of Object.entries({
    description, "og:description": description, "og:title": title, "og:url": canonical
  })) {
    const attr = key.startsWith("og:") ? "property" : "name";
    const meta = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`) ??
      document.head.appendChild(document.createElement("meta"));
    meta.setAttribute(attr, key);
    meta.content = value;
  }
}
