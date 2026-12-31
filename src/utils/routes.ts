import type { PageId } from "../types/navigation";
import type { SymptomEntry } from "../types/symptom";

export interface Route {
  page: PageId;
  symptomId: string | null;
  presentationId?: string;
}

export const siteOrigin = "https://piav.engert.me";
const paths: Record<PageId, string> = {
  home: "",
  symptoms: "symptome/",
  app: "schema/",
  podcast: "podcast/",
  about: "ueber/"
};
export const pages = Object.keys(paths) as PageId[];

// Keep published URLs independent of the wording of card titles.
export const examples = [
  {
    id: "dyspnoe-luftnot", slug: "dyspnoe", label: "Atemnot", presentationId: "akut",
    question: "Welche Ursachen kommen für plötzlich einsetzende Luftnot infrage?",
    description: "Differenzialdiagnosen bei akuter, zunehmender oder länger bestehender Atemnot: Belastungsbezug, Warnzeichen und mögliche Ursachen nach TANTE PIAV."
  },
  { id: "muedigkeit-leistungsknick", slug: "muedigkeit", label: "Müdigkeit", question: "Die Leistungsfähigkeit lässt seit Wochen nach. In welche Richtungen kann ich weiterdenken?" },
  { id: "gewichtszunahme-oedeme", slug: "oedeme", label: "Geschwollene Beine", question: "Welche Ursachen kommen bei einseitigen, welche bei beidseitigen Ödemen infrage?" },
  { id: "brustschmerz", slug: "brustschmerz", label: "Brustschmerz", question: "Welche gefährlichen Ursachen darf ich bei der ersten Einschätzung nicht übersehen?" }
];
const aliases = new Map(examples.map(({ id, slug }) => [id, slug]));
const idsBySlug = new Map([...aliases].map(([id, slug]) => [slug, id]));

export function pagePath(page: PageId, symptomId?: string | null) {
  if (page === "symptoms" && symptomId) {
    return `symptome/${aliases.get(symptomId) ?? symptomId}/`;
  }
  return paths[page];
}

export function pageHref(page: PageId, symptomId?: string | null) {
  return import.meta.env.BASE_URL + pagePath(page, symptomId);
}

export function parseRoute(path: string): Route | null {
  const clean = path.replace(/(^|\/)index\.html$/, "$1");
  const page = pages.find(id => paths[id] === clean);
  if (page) return { page, symptomId: null };
  const slug = /^symptome\/([a-z0-9-]+)\/$/.exec(clean)?.[1];
  if (!slug) return null;
  return { page: "symptoms", symptomId: idsBySlug.get(slug) ?? slug };
}

export function legacyPage(hash: string) {
  return pages.find(id => hash === `#${id}`);
}

const descriptions: Record<PageId, { title: string; description: string }> = {
  home: {
    title: "TANTE PIAV – Differenzialdiagnosen systematisch erarbeiten",
    description: "Interaktive medizinische Denkhilfe für Ärzte und Medizinstudierende. Symptome, Befunde und mögliche Ursachen anhand der neun TANTE-PIAV-Gruppen erkunden."
  },
  symptoms: {
    title: "Symptome und Befunde: Differenzialdiagnosen | TANTE PIAV",
    description: "Von Atemnot bis Ödemen: Symptome, Laborwerte und Befunde nachschlagen und mögliche Ursachen, Warnzeichen und passende Podcastfälle vergleichen."
  },
  app: {
    title: "TANTE-PIAV-Schema: die neun Ursachengruppen",
    description: "Was bedeutet TANTE PIAV? Die App ordnet mögliche Differenzialdiagnosen in neun Gruppen, von Trauma bis zu vaskulären Ursachen."
  },
  podcast: {
    title: "Denkfabrik Medizin: Fälle aus dem Podcast | TANTE PIAV",
    description: "Fallbeispiele aus dem Podcast von Ingo Krenz und Andreas Klinge nach Symptomen und Befunden durchsuchen und diagnostische Überlegungen vergleichen."
  },
  about: {
    title: "Über TANTE PIAV: Hintergrund, Quellen und Methodik",
    description: "Wie die unabhängige medizinische Kartensammlung zum TANTE-PIAV-Schema entstand, was sie leisten kann und wie ihre Quellen geprüft werden."
  }
};

export function pageMeta(page: PageId, entry?: SymptomEntry) {
  const canonical = `${siteOrigin}/${pagePath(page, entry?.id)}`;
  if (!entry || page !== "symptoms") return { canonical, ...descriptions[page] };
  const example = examples.find(item => item.id === entry.id);
  return {
    canonical,
    title: `${entry.title}: Differenzialdiagnosen | TANTE PIAV`,
    description: example?.description ?? (example
      ? `${example.label}: ${example.question} Differenzialdiagnosen und Warnzeichen im TANTE-PIAV-Schema.`
      : entry.shortDescription)
  };
}
