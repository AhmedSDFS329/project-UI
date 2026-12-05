import Button from '../ui/Button';

const MUSCLES = ['All', 'Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core'];
const EQUIPMENTS = ['All', 'Bodyweight', 'Dumbbells', 'Barbell', 'Machine', 'Resistance Bands'];
const DIFFICULTIES = ['All', 'Beginner', 'Intermediate', 'Advanced'];
const TYPES = ['All', 'strength', 'cardio', 'flexibility'];

export default function FilterBar({
  filters,
  onFilterChange,
  sortBy,
  onSortChange,
  onClearFilters,
  hasActiveFilters,
}) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-brandCard p-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label htmlFor="filter-muscle" className="mb-1 block text-xs font-medium text-brandMuted">
            Muscle
          </label>
          <select
            id="filter-muscle"
            value={filters.muscle}
            onChange={(e) => onFilterChange('muscle', e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-brandBg px-3 py-2 text-sm text-white focus:border-brandAccent focus:outline-none"
          >
            {MUSCLES.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-equipment" className="mb-1 block text-xs font-medium text-brandMuted">
            Equipment
          </label>
          <select
            id="filter-equipment"
            value={filters.equipment}
            onChange={(e) => onFilterChange('equipment', e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-brandBg px-3 py-2 text-sm text-white focus:border-brandAccent focus:outline-none"
          >
            {EQUIPMENTS.map((eq) => (
              <option key={eq} value={eq}>
                {eq}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-difficulty" className="mb-1 block text-xs font-medium text-brandMuted">
            Difficulty
          </label>
          <select
            id="filter-difficulty"
            value={filters.difficulty}
            onChange={(e) => onFilterChange('difficulty', e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-brandBg px-3 py-2 text-sm text-white focus:border-brandAccent focus:outline-none"
          >
            {DIFFICULTIES.map((diff) => (
              <option key={diff} value={diff}>
                {diff}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-type" className="mb-1 block text-xs font-medium text-brandMuted">
            Type
          </label>
          <select
            id="filter-type"
            value={filters.type}
            onChange={(e) => onFilterChange('type', e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-brandBg px-3 py-2 text-sm text-white capitalize focus:border-brandAccent focus:outline-none"
          >
            {TYPES.map((t) => (
              <option key={t} value={t} className="capitalize">
                {t === 'All' ? 'All' : t.charAt(0).toUpperCase() + t.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="sort-exercises" className="mb-1 block text-xs font-medium text-brandMuted">
            Sort By
          </label>
          <select
            id="sort-exercises"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-brandBg px-3 py-2 text-sm text-white focus:border-brandAccent focus:outline-none"
          >
            <option value="name-asc">Name (A-Z)</option>
            <option value="name-desc">Name (Z-A)</option>
            <option value="diff-asc">Difficulty (Easy → Hard)</option>
            <option value="diff-desc">Difficulty (Hard → Easy)</option>
          </select>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="mt-3 flex justify-end border-t border-slate-700/70 pt-3">
          <Button variant="secondary" onClick={onClearFilters}>
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  );
}
