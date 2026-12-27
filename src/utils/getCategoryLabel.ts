import { causeGroups } from "../data/categories";
import { specialties } from "../data/specialties";
import type { CauseCategory, Frequency, Specialty, Urgency } from "../types/medical";

const labels = new Map(causeGroups.map(item => [item.id, item.title]));
const specialtyLabels = new Map(specialties.map(item => [item.id, item.label]));

export const getCategoryLabel = (category: CauseCategory) => labels.get(category) ?? category;

export const getSpecialtyLabel = (specialty: Specialty) =>
  specialtyLabels.get(specialty) ?? specialty;

export const getFrequencyLabel = (frequency: Frequency) => {
  const labels: Record<Frequency, string> = {
    haeufig: "häufig",
    relevant: "relevant",
    selten: "selten"
  };
  return labels[frequency];
};

export const getUrgencyLabel = (urgency: Urgency) => {
  const labels: Record<Urgency, string> = {
    ambulant: "ambulant",
    zeitnah: "zeitnah",
    notfall: "Notfall"
  };
  return labels[urgency];
};
