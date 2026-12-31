import type { PiavCategory, ContentReviewMeta, SourceLink, Specialty } from "./medical";

export type SymptomPriority = "haeufig" | "wichtig" | "red-flag" | "selten";
export type SymptomKind = "symptom" | "befund" | "labor" | "syndrom" | "vitalparameter";

// Editorial perspectives, not diagnostic rules or exclusions.
export interface Presentation {
  id: string;
  label: string;
  queries: string[];
  reasoning: string;
  next: string;
  causeIds: string[];
  relatedSymptomId?: string;
  relatedPresentationId?: string;
}

export interface PracticeGuide {
  topic: string;
  question: string;
  neutralQueries?: string[];
  presentations: Presentation[];
}

export interface SymptomEntry extends Partial<ContentReviewMeta> {
  id: string;
  title: string;
  kind: SymptomKind;
  synonyms: string[];
  shortDescription: string;
  guide?: PracticeGuide;
  redFlags: string[];
  commonCauseIds: string[];
  importantCauseIds: string[];
  rareButImportantCauseIds: string[];
  mimicCauseIds?: string[];
  piavCategories: PiavCategory[];
  specialties: Specialty[];
  suggestedBasicWorkup: string[];
  tags: string[];
  sources: SourceLink[];
}
