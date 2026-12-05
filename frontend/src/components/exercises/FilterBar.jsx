import Button from '../ui/Button';

const MUSCLES = ['All', 'Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core'];
const EQUIPMENTS = ['All', 'Bodyweight', 'Dumbbells', 'Barbell', 'Machine', 'Resistance Bands'];
const DIFFICULTIES = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export default function FilterBar({
  filters,
  onFilterChange,
  sortBy,
  onSortChange,
  onClear,
  hasActiveFilters,
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label htmlFor="filter-muscle" className="mb-1 block text-xs font-medium text-slate-400">
            Muscle
          </label>
          <select
            id="filter-muscle"
            value={filters.muscle}
            onChange={(e) => onFilterChange('muscle', e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
          >
            {MUSCLES.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-equipment" className="mb-1 block text-xs font-medium text-slate-400">
            Equipment
          </label>
          <select
            id="filter-equipment"
            value={filters.equipment}
            onChange={(e) => onFilterChange('equipment', e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
          >
            {EQUIPMENTS.map((eq) => (
              <option key={eq} value={eq}>
                {eq}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-difficulty" className="mb-1 block text-xs font-medium text-slate-400">
            Difficulty
          </label>
          <select
            id="filter-difficulty"
            value={filters.difficulty}
            onChange={(e) => onFilterChange('difficulty', e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
          >
            {DIFFICULTIES.map((diff) => (
              <option key={diff} value={diff}>
                {diff}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="sort-by" className="mb-1 block text-xs font-medium text-slate-400">
            Sort By
          </label>
          <select
            id="sort-by"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
          >
            <option value="name-asc">Name (A → Z)</option>
            <option value="name-desc">Name (Z → A)</option>
            <option value="diff-asc">Difficulty (Beginner → Advanced)</option>
            <option value="diff-desc">Difficulty (Advanced → Beginner)</option>
          </select>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="mt-3 flex justify-end border-t border-slate-800 pt-3">
          <Button variant="secondary" onClick={onClear}>
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  );
}
