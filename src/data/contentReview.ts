import type { Cause, SourceLink } from "../types/medical";
import type { SymptomEntry } from "../types/symptom";

export const CONTENT_VERSION = "2026.12.20.2";

// A link is not a recorded source check. Never invent review or access dates.
export function prepareContent<T extends Cause | SymptomEntry>(entry: T): T {
  return {
    ...entry,
    sources: entry.sources.map((source): SourceLink => ({
      ...source,
      usage: source.usage ?? "link-only"
    })),
    reviewStatus: entry.reviewStatus ?? "clinical-review-pending",
    contentVersion: entry.contentVersion ?? CONTENT_VERSION
  };
}
