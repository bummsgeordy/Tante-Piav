import type { PiavCategory, ContentReviewMeta, SourceLink, Specialty } from "./medical";

export type SymptomPriority = "haeufig" | "wichtig" | "red-flag" | "selten";
export type SymptomKind = "symptom" | "befund" | "labor" | "syndrom" | "vitalparameter";

export interface SymptomEntry extends Partial<ContentReviewMeta> {
  id: string;
  title: string;
  kind: SymptomKind;
  synonyms: string[];
  shortDescription: string;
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
