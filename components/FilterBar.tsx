import { ArtworkSort } from "@/types";

interface FilterBarProps {
  category: string;
  material: string;
  author: string;
  sortBy: ArtworkSort;
  categories: string[];
  materials: string[];
  authors: string[];
  onCategoryChange: (value: string) => void;
  onMaterialChange: (value: string) => void;
  onAuthorChange: (value: string) => void;
  onSortChange: (value: ArtworkSort) => void;
  onClearFilters: () => void;
}

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  const active = Boolean(value);

  return (
    <label className="flex min-w-[140px] flex-1 flex-col gap-1 text-xs font-medium uppercase tracking-wide text-zinc-600 md:min-w-[180px]">
      <span className={active ? "text-zinc-900" : ""}>{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`rounded-lg border bg-white px-3 py-2 text-sm normal-case tracking-normal text-zinc-900 outline-none transition ${
          active ? "border-zinc-900 ring-2 ring-zinc-900/15" : "border-zinc-300 focus:border-zinc-400"
        }`}
      >
        <option value="">All</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function FilterBar(props: FilterBarProps) {
  const {
    category,
    material,
    author,
    sortBy,
    categories,
    materials,
    authors,
    onCategoryChange,
    onMaterialChange,
    onAuthorChange,
    onSortChange,
    onClearFilters,
  } = props;

  const activeFilters = [category, material, author].filter(Boolean);

  return (
    <section className="sticky top-[68px] z-20 space-y-3 rounded-2xl border border-zinc-200/80 bg-white/95 p-4 shadow-md backdrop-blur md:top-[76px]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-700">Filter Artworks</h2>
        <div className="flex items-center gap-2">
          {activeFilters.length > 0 && (
            <span className="rounded-full bg-zinc-900 px-2.5 py-1 text-xs text-white">
              {activeFilters.length} active
            </span>
          )}
          <button
            type="button"
            onClick={onClearFilters}
            className="rounded-full border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-zinc-400 hover:bg-zinc-50"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:flex-wrap">
        <SelectField
          label="Category"
          value={category}
          options={categories}
          onChange={onCategoryChange}
        />
        <SelectField
          label="Material"
          value={material}
          options={materials}
          onChange={onMaterialChange}
        />
        <SelectField label="Author" value={author} options={authors} onChange={onAuthorChange} />
        <SelectField
          label="Sort"
          value={sortBy}
          options={["Popular", "New", "Most liked"]}
          onChange={(value) => onSortChange(value as ArtworkSort)}
        />
      </div>
    </section>
  );
}
