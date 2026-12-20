import { legacyPage, pageMeta, pagePath, parseRoute, type Route } from "./routes";

export function readRoute(): Route {
  const legacy = legacyPage(location.hash);
  if (legacy) {
    const route = { page: legacy, symptomId: null };
    writeRoute(route, true);
    return route;
  }
  const root = new URL(document.baseURI).pathname;
  const route = parseRoute(location.pathname.slice(root.length));
  if (!route) return { page: "home", symptomId: null };
  // Keep the App's filter for back/forward without publishing search terms in URLs.
  if (route.page === "app" && typeof history.state?.symptomId === "string") {
    route.symptomId = history.state.symptomId;
  }
  return route;
}

export function writeRoute(route: Route, replace = false) {
  const url = new URL(pagePath(route.page, route.symptomId), document.baseURI);
  const state = route.page === "app" ? { symptomId: route.symptomId } : null;
  if (replace || url.pathname === location.pathname) history.replaceState(state, "", url);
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
