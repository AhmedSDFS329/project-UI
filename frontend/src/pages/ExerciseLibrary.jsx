import { useMemo, useState } from 'react';
import initialExercises from '../data/exercises.json';
import useLocalStorage from '../hooks/useLocalStorage';
import SearchBar from '../components/exercises/SearchBar';
import FilterBar from '../components/exercises/FilterBar';
import ExerciseCard from '../components/exercises/ExerciseCard';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Modal from '../components/ui/Modal';

const ITEMS_PER_PAGE = 8;

const DIFFICULTY_WEIGHT = {
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3,
};

const EMPTY_FORM = {
  name: '',
  muscle: 'Chest',
  equipment: 'Bodyweight',
  difficulty: 'Beginner',
  emoji: '🏋️',
  description: '',
};

export default function ExerciseLibrary() {
  const [exercises, setExercises] = useLocalStorage('fp_exercises', initialExercises);

  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    muscle: 'All',
    equipment: 'All',
    difficulty: 'All',
  });
  const [sortBy, setSortBy] = useState('name-asc');
  const [currentPage, setCurrentPage] = useState(1);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleClearAll = () => {
    setSearchQuery('');
    setFilters({ muscle: 'All', equipment: 'All', difficulty: 'All' });
    setCurrentPage(1);
  };

  const hasActiveFilters =
    filters.muscle !== 'All' || filters.equipment !== 'All' || filters.difficulty !== 'All';

  const processedExercises = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = exercises.filter((ex) => {
      const matchesSearch =
        !q ||
        ex.name.toLowerCase().includes(q) ||
        ex.muscle.toLowerCase().includes(q) ||
        ex.equipment.toLowerCase().includes(q);

      const matchesMuscle = filters.muscle === 'All' || ex.muscle === filters.muscle;
      const matchesEquipment = filters.equipment === 'All' || ex.equipment === filters.equipment;
      const matchesDifficulty = filters.difficulty === 'All' || ex.difficulty === filters.difficulty;

      return matchesSearch && matchesMuscle && matchesEquipment && matchesDifficulty;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
      if (sortBy === 'name-desc') return b.name.localeCompare(a.name);
      if (sortBy === 'diff-asc') return DIFFICULTY_WEIGHT[a.difficulty] - DIFFICULTY_WEIGHT[b.difficulty];
      if (sortBy === 'diff-desc') return DIFFICULTY_WEIGHT[b.difficulty] - DIFFICULTY_WEIGHT[a.difficulty];
      return 0;
    });
  }, [exercises, searchQuery, filters, sortBy]);

  const totalPages = Math.max(1, Math.ceil(processedExercises.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const visibleExercises = useMemo(() => {
    const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
    return processedExercises.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [processedExercises, safePage]);

  const openAddModal = () => {
    setEditingItem(null);
    setFormData(EMPTY_FORM);
    setErrors({});
    setIsFormOpen(true);
  };

  const openEditModal = (exercise) => {
    setEditingItem(exercise);
    setFormData({
      name: exercise.name,
      muscle: exercise.muscle,
      equipment: exercise.equipment,
      difficulty: exercise.difficulty,
      emoji: exercise.emoji || '🏋️',
      description: exercise.description || '',
    });
    setErrors({});
    setIsFormOpen(true);
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Exercise name is required.';
    } else if (formData.name.trim().length < 3) {
      nextErrors.name = 'Exercise name must be at least 3 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;

    const cleanExercise = {
      id: editingItem ? editingItem.id : Date.now(),
      name: formData.name.trim(),
      muscle: formData.muscle,
      equipment: formData.equipment,
      difficulty: formData.difficulty,
      emoji: formData.emoji.trim() || '🏋️',
      description: formData.description.trim(),
    };

    if (editingItem) {
      setExercises((prev) => prev.map((item) => (item.id === editingItem.id ? cleanExercise : item)));
    } else {
      setExercises((prev) => [cleanExercise, ...prev]);
    }
    setIsFormOpen(false);
  };

  const handleDeleteConfirm = () => {
    if (!deleteTarget) return;
    setExercises((prev) => prev.filter((item) => item.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">Exercise Library</h1>
          <p className="mt-1 text-sm text-slate-400" aria-live="polite">
            Showing {visibleExercises.length} of {processedExercises.length} exercises
          </p>
        </div>
        <Button variant="primary" onClick={openAddModal}>
          + Add Exercise
        </Button>
      </div>

      <SearchBar value={searchQuery} onChange={handleSearchChange} />

      <FilterBar
        filters={filters}
        onFilterChange={handleFilterChange}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onClear={() => {
          setFilters({ muscle: 'All', equipment: 'All', difficulty: 'All' });
          setCurrentPage(1);
        }}
        hasActiveFilters={hasActiveFilters}
      />

      {visibleExercises.length === 0 ? (
        <div
          role="status"
          aria-live="polite"
          className="rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center"
        >
          <p className="text-3xl" aria-hidden="true">
            🔍
          </p>
          <h2 className="mt-3 text-lg font-semibold text-white">No exercises found</h2>
          <p className="mt-1 text-sm text-slate-400">
            {searchQuery.trim()
              ? `No exercises matched "${searchQuery.trim()}".`
              : 'No exercises match the selected filters.'}
          </p>
          <div className="mt-5">
            <Button variant="secondary" onClick={handleClearAll}>
              Reset Search & Filters
            </Button>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visibleExercises.map((exercise) => (
              <ExerciseCard
                key={exercise.id}
                exercise={exercise}
                onEdit={openEditModal}
                onDelete={setDeleteTarget}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-slate-800 pt-5">
              <Button
                variant="secondary"
                disabled={safePage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              >
                Previous
              </Button>
              <span className="text-sm text-slate-400">
                Page <strong className="text-white">{safePage}</strong> of{' '}
                <strong className="text-white">{totalPages}</strong>
              </span>
              <Button
                variant="secondary"
                disabled={safePage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}

      <Modal
        open={isFormOpen}
        title={editingItem ? 'Edit Exercise' : 'Add New Exercise'}
        onClose={() => setIsFormOpen(false)}
        onConfirm={handleSave}
        confirmLabel={editingItem ? 'Save Changes' : 'Add Exercise'}
        cancelLabel="Cancel"
      >
        <div className="space-y-4">
          <Input
            id="exercise-name"
            label="Exercise Name"
            value={formData.name}
            error={errors.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g., Cable Crossover"
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="exercise-muscle" className="mb-1 block text-xs font-medium text-slate-400">
                Muscle Group
              </label>
              <select
                id="exercise-muscle"
                value={formData.muscle}
                onChange={(e) => setFormData({ ...formData, muscle: e.target.value })}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              >
                {['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core'].map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="exercise-equipment" className="mb-1 block text-xs font-medium text-slate-400">
                Equipment
              </label>
              <select
                id="exercise-equipment"
                value={formData.equipment}
                onChange={(e) => setFormData({ ...formData, equipment: e.target.value })}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              >
                {['Bodyweight', 'Dumbbells', 'Barbell', 'Machine', 'Resistance Bands'].map((eq) => (
                  <option key={eq} value={eq}>
                    {eq}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="exercise-difficulty" className="mb-1 block text-xs font-medium text-slate-400">
                Difficulty
              </label>
              <select
                id="exercise-difficulty"
                value={formData.difficulty}
                onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              >
                {['Beginner', 'Intermediate', 'Advanced'].map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <Input
              id="exercise-emoji"
              label="Icon / Emoji"
              value={formData.emoji}
              onChange={(e) => setFormData({ ...formData, emoji: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="exercise-description" className="mb-1 block text-xs font-medium text-slate-400">
              Short Description
            </label>
            <textarea
              id="exercise-description"
              rows={2}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Optional brief notes about the exercise..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 p-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>
      </Modal>

      <Modal
        open={Boolean(deleteTarget)}
        title="Delete Exercise"
        danger
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        confirmLabel="Delete"
        cancelLabel="Cancel"
      >
        <p className="text-sm text-slate-300">
          Are you sure you want to delete <strong className="text-white">{deleteTarget?.name}</strong>?
        </p>
      </Modal>
    </div>
  );
}
