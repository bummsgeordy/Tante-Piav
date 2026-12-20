import { causes, causeById, unpublishedCauses } from "./causes";
import { referencedCauseIds } from "./referencedCauseCompletions";
import { symptomEntries } from "./symptoms";
import type { Cause } from "../types/medical";
import type { SymptomEntry } from "../types/symptom";

export const draftIds = new Set([
  ...referencedCauseIds.filter(id => !causeById.has(id)),
  ...unpublishedCauses.map(cause => cause.id)
]);

function published(entry: Cause | SymptomEntry) {
  return {
    id: entry.id,
    kind: "urgency" in entry ? "cause" : "symptom",
    status: "published",
    reviewStatus: entry.reviewStatus,
    priority: "urgency" in entry ? entry.urgency : entry.kind,
    contentVersion: entry.contentVersion,
    clinicalReview: entry.clinicalReview,
    emergencyWhen: "urgency" in entry ? entry.emergencyWhen : undefined,
    clinicalReviewPending: entry.reviewStatus !== "clinician-reviewed",
    evidenceNotes: entry.evidenceNotes ?? [],
    lastSourceReview: entry.lastSourceReview,
    sources: entry.sources.map(({ title, url, accessedAt }) => ({ title, url, accessedAt })),
    sourceCount: entry.sources.length
  };
}

export const contentAudit = [
  ...causes.map(published),
  ...symptomEntries.map(published),
  ...Array.from(draftIds, id => ({
    id, kind: "cause", status: "draft-hidden", reviewStatus: "draft",
    clinicalReviewPending: true, sourceCount: 0
  }))
];
