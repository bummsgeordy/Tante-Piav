import { ChevronDown } from "lucide-react";
import { specialties } from "../data/specialties";
import type { CauseFilters } from "../types/medical";
import { defaultFilters } from "../utils/filterCauses";
import { getFrequencyLabel, getUrgencyLabel } from "../utils/getCategoryLabel";

const frequencies = (["haeufig", "relevant", "selten"] as const).map(id => ({ id, label: getFrequencyLabel(id) }));
const urgencies = (["ambulant", "zeitnah", "notfall"] as const).map(id => ({ id, label: getUrgencyLabel(id) }));

interface FilterSelectProps<T extends string> {
  label: string;
  value: T | "all";
  options: { id: T; label: string }[];
  onChange: (value: T | "all") => void;
}

function FilterSelect<T extends string>({ label, value, options, onChange }: FilterSelectProps<T>) {
  const selected = options.find(option => option.id === value);
  return (
    <label className="flex min-w-0 flex-col gap-1 text-xs font-medium text-clinical-ink sm:text-sm">
      {label}
      <span className="relative flex min-h-[2.875rem] flex-1 items-center rounded-md border border-slate-400 bg-white px-1.5 py-1 focus-within:ring-2 focus-within:ring-clinical-accent sm:px-2">
        {/* Native selects clip long German labels. Keep the system picker, wrap its visible value. */}
        <span aria-hidden className="min-w-0 flex-1 hyphens-auto text-[13px] font-normal leading-4 text-clinical-text sm:text-sm">
          {selected?.id === "hno" ? "HNO" : selected?.label ?? "Alle"}
        </span>
        <ChevronDown size={14} className="shrink-0" aria-hidden />
        <select
          className="absolute inset-0 h-full w-full cursor-pointer text-base opacity-0"
          value={value}
          onChange={event => onChange(event.target.value as T | "all")}
        >
          <option value="all">Alle</option>
          {options.map(option => <option key={option.id} value={option.id}>{option.label}</option>)}
        </select>
      </span>
    </label>
  );
}

interface FilterPanelProps {
  filters: CauseFilters;
  onFiltersChange: (filters: CauseFilters) => void;
}

export function FilterPanel({ filters, onFiltersChange }: FilterPanelProps) {
  const update = <K extends keyof CauseFilters>(key: K, value: CauseFilters[K]) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  return (
    <aside className="rounded-lg border border-clinical-line bg-white p-3 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-clinical-ink">Filter</h2>
        <button
          className="min-h-10 rounded-md px-2 py-1 text-sm font-medium text-clinical-accentDark hover:bg-teal-50"
          onClick={() => onFiltersChange(defaultFilters)}
          type="button"
        >
          Zurücksetzen
        </button>
      </div>

      <div className="mt-1 grid grid-cols-[1.2fr_0.92fr_1fr] gap-1 sm:gap-2">
        <FilterSelect label="Fachgebiet" options={specialties} value={filters.specialty}
          onChange={value => update("specialty", value)} />
        <FilterSelect label="Häufigkeit" options={frequencies} value={filters.frequency}
          onChange={value => update("frequency", value)} />
        <FilterSelect label="Dringlichkeit" options={urgencies} value={filters.urgency}
          onChange={value => update("urgency", value)} />
      </div>
      {filters.urgency === "notfall" && (
        <p className="mt-2 text-xs text-clinical-muted">
          Auch mögliche Notfallverläufe sind enthalten. Die Details nennen die Warnzeichen.
        </p>
      )}
    </aside>
  );
}
