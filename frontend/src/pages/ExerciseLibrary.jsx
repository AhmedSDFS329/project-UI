import { useMemo, useState } from 'react';
import SearchBar from '../components/exercises/SearchBar';
import FilterBar from '../components/exercises/FilterBar';
import ExerciseCard from '../components/exercises/ExerciseCard';
import EmptyState from '../components/ui/EmptyState';
import AsyncBoundary from '../components/ui/AsyncBoundary';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import useExercises from '../hooks/useExercises';

const ITEMS_PER_PAGE = 8;

const DIFFICULTY_RANK = {
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3,
};

const INITIAL_FORM = {
  name: '',
  muscle: 'Chest',
  equipment: 'Bodyweight',
  difficulty: 'Beginner',
  type: 'strength',
  emoji: '🏋️',
  description: '',
  targetsText: '',
  stepText: '',
  safetyText: '',
  mistakeText: '',
};

export default function ExerciseLibrary() {
  const {
    exercises,
    loading,
    error,
    retry,
    addExercise,
    updateExercise,
    deleteExercise,
  } = useExercises();

  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    muscle: 'All',
    equipment: 'All',
    difficulty: 'All',
    type: 'All',
  });
  const [sortBy, setSortBy] = useState('name-asc');
  const [currentPage, setCurrentPage] = useState(1);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingExercise, setEditingExercise] = useState(null);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteError, setDeleteError] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setFilters({
      muscle: 'All',
      equipment: 'All',
      difficulty: 'All',
      type: 'All',
    });
    setCurrentPage(1);
  };

  const activeFilterBadges = useMemo(() => {
    const badges = [];
    if (filters.muscle !== 'All') badges.push(`Muscle: ${filters.muscle}`);
    if (filters.equipment !== 'All') badges.push(`Equipment: ${filters.equipment}`);
    if (filters.difficulty !== 'All') badges.push(`Difficulty: ${filters.difficulty}`);
    if (filters.type !== 'All') badges.push(`Type: ${filters.type}`);
    return badges;
  }, [filters]);

  const hasActiveFilters = activeFilterBadges.length > 0;

  const filteredAndSorted = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = exercises.filter((ex) => {
      const matchesSearch =
        !query ||
        ex.name.toLowerCase().includes(query) ||
        ex.muscle.toLowerCase().includes(query) ||
        ex.equipment.toLowerCase().includes(query);

      const matchesMuscle = filters.muscle === 'All' || ex.muscle === filters.muscle;
      const matchesEquipment = filters.equipment === 'All' || ex.equipment === filters.equipment;
      const matchesDifficulty = filters.difficulty === 'All' || ex.difficulty === filters.difficulty;
      const matchesType = filters.type === 'All' || (ex.type || 'strength') === filters.type;

      return matchesSearch && matchesMuscle && matchesEquipment && matchesDifficulty && matchesType;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
      if (sortBy === 'name-desc') return b.name.localeCompare(a.name);
      if (sortBy === 'diff-asc') return DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty];
      if (sortBy === 'diff-desc') return DIFFICULTY_RANK[b.difficulty] - DIFFICULTY_RANK[a.difficulty];
      return 0;
    });
  }, [exercises, searchQuery, filters, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedExercises = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredAndSorted.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredAndSorted, safePage]);

  const openAddModal = () => {
    setEditingExercise(null);
    setFormData(INITIAL_FORM);
    setFormErrors({});
    setSubmitError('');
    setIsFormOpen(true);
  };

  const openEditModal = (exercise) => {
    setEditingExercise(exercise);
    setFormData({
      name: exercise.name,
      muscle: exercise.muscle,
      equipment: exercise.equipment,
      difficulty: exercise.difficulty,
      type: exercise.type || 'strength',
      emoji: exercise.emoji || '🏋️',
      description: exercise.description || '',
      targetsText: (exercise.targets || []).join(', '),
      stepText: exercise.steps?.[0]?.text || '',
      safetyText: (exercise.safetyTips || []).join(', '),
      mistakeText: (exercise.mistakes || []).join(', '),
    });
    setFormErrors({});
    setSubmitError('');
    setIsFormOpen(true);
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) {
      errors.name = 'Exercise name is required.';
    } else if (formData.name.trim().length < 3) {
      errors.name = 'Name must be at least 3 characters.';
    }
    if (!formData.description.trim()) {
      errors.description = 'Description is required.';
    } else if (formData.description.trim().length < 10) {
      errors.description = 'Description must be at least 10 characters.';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSaveExercise = async () => {
    if (!validateForm() || isSubmitting) return;

    const payload = {
      ...(editingExercise || {}),
      name: formData.name.trim(),
      muscle: formData.muscle,
      equipment: formData.equipment,
      difficulty: formData.difficulty,
      type: formData.type,
      emoji: formData.emoji.trim() || '🏋️',
      description: formData.description.trim(),
      targets: formData.targetsText
        ? formData.targetsText.split(',').map((s) => s.trim()).filter(Boolean)
        : [formData.muscle],
      steps: [
        {
          title: 'Execution',
          text: formData.stepText.trim() || formData.description.trim(),
        },
      ],
      safetyTips: formData.safetyText
        ? formData.safetyText.split(',').map((s) => s.trim()).filter(Boolean)
        : ['Maintain proper posture and controlled breathing.'],
      mistakes: formData.mistakeText
        ? formData.mistakeText.split(',').map((s) => s.trim()).filter(Boolean)
        : ['Using momentum instead of muscle control.'],
    };

    try {
      setIsSubmitting(true);
      setSubmitError('');
      if (editingExercise) {
        await updateExercise(payload);
      } else {
        await addExercise(payload);
      }
      setIsFormOpen(false);
    } catch (err) {
      setSubmitError(err?.message || 'Failed to save exercise. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const openDeleteModal = (exercise) => {
    setDeleteError('');
    setDeleteTarget(exercise);
  };

  const confirmDelete = async () => {
    if (!deleteTarget || isDeleting) return;

    try {
      setIsDeleting(true);
      setDeleteError('');
      await deleteExercise(deleteTarget.id);
      setDeleteTarget(null);
    } catch (err) {
      setDeleteError(err?.message || 'Failed to delete exercise. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">Exercise Library</h1>
          <p className="text-sm text-brandMuted" aria-live="polite">
            Showing {paginatedExercises.length} of {filteredAndSorted.length} exercises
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
        onClearFilters={handleClearFilters}
        hasActiveFilters={hasActiveFilters}
      />

      <AsyncBoundary loading={loading} error={error} onRetry={retry}>
        {paginatedExercises.length === 0 ? (
          searchQuery.trim() ? (
            <EmptyState
              icon="🔎"
              title="Empty search"
              description={`No results for '${searchQuery.trim()}'`}
              actionLabel="Clear Search"
              onAction={() => handleSearchChange('')}
            />
          ) : (
            <EmptyState
              icon="🎛️"
              title="No filter matches"
              description="No exercises match the currently applied filters."
              badges={activeFilterBadges}
              actionLabel="Clear Filters"
              onAction={handleClearFilters}
            />
          )
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {paginatedExercises.map((exercise) => (
                <ExerciseCard
                  key={exercise.id}
                  exercise={exercise}
                  onEdit={openEditModal}
                  onDelete={openDeleteModal}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-between border-t border-slate-700 pt-4">
                <Button
                  variant="secondary"
                  disabled={safePage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                >
                  Previous
                </Button>
                <span className="text-sm text-brandMuted">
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
      </AsyncBoundary>

      <Modal
        open={isFormOpen}
        title={editingExercise ? 'Edit Custom Exercise' : 'Add Custom Exercise'}
        busy={isSubmitting}
        onClose={() => {
          if (!isSubmitting) setIsFormOpen(false);
        }}
        onConfirm={handleSaveExercise}
        confirmLabel={editingExercise ? 'Save Changes' : 'Create Exercise'}
        cancelLabel="Cancel"
      >
        <div className="space-y-4">
          {submitError && (
            <p
              role="alert"
              className="rounded-xl border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-400"
            >
              {submitError}
            </p>
          )}

          <Input
            id="ex-name"
            label="Exercise Name *"
            value={formData.name}
            error={formErrors.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g., Cable Flyes"
          />

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="ex-muscle" className="mb-1 block text-xs font-medium text-brandMuted">
                Muscle
              </label>
              <select
                id="ex-muscle"
                value={formData.muscle}
                onChange={(e) => setFormData({ ...formData, muscle: e.target.value })}
                className="w-full rounded-xl border border-slate-700 bg-brandBg px-3 py-2 text-sm text-white"
              >
                {['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core'].map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="ex-equipment" className="mb-1 block text-xs font-medium text-brandMuted">
                Equipment
              </label>
              <select
                id="ex-equipment"
                value={formData.equipment}
                onChange={(e) => setFormData({ ...formData, equipment: e.target.value })}
                className="w-full rounded-xl border border-slate-700 bg-brandBg px-3 py-2 text-sm text-white"
              >
                {['Bodyweight', 'Dumbbells', 'Barbell', 'Machine', 'Resistance Bands'].map((eq) => (
                  <option key={eq} value={eq}>
                    {eq}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label htmlFor="ex-difficulty" className="mb-1 block text-xs font-medium text-brandMuted">
                Difficulty
              </label>
              <select
                id="ex-difficulty"
                value={formData.difficulty}
                onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                className="w-full rounded-xl border border-slate-700 bg-brandBg px-3 py-2 text-sm text-white"
              >
                {['Beginner', 'Intermediate', 'Advanced'].map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="ex-type" className="mb-1 block text-xs font-medium text-brandMuted">
                Type
              </label>
              <select
                id="ex-type"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full rounded-xl border border-slate-700 bg-brandBg px-3 py-2 text-sm text-white"
              >
                {['strength', 'cardio', 'flexibility'].map((t) => (
                  <option key={t} value={t}>
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <Input
              id="ex-emoji"
              label="Emoji"
              value={formData.emoji}
              onChange={(e) => setFormData({ ...formData, emoji: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="ex-desc" className="mb-1 block text-xs font-medium text-brandMuted">
              Description *
            </label>
            <textarea
              id="ex-desc"
              rows={2}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full rounded-xl border border-slate-700 bg-brandBg p-2.5 text-sm text-white focus:border-brandAccent focus:outline-none"
              placeholder="Describe the exercise movement..."
            />
            {formErrors.description && (
              <p role="alert" className="mt-1 text-xs text-red-400">
                {formErrors.description}
              </p>
            )}
          </div>

          <Input
            id="ex-targets"
            label="Target Muscles (comma separated)"
            value={formData.targetsText}
            onChange={(e) => setFormData({ ...formData, targetsText: e.target.value })}
            placeholder="e.g., Pectorals, Triceps"
          />
        </div>
      </Modal>

      <Modal
        open={Boolean(deleteTarget)}
        title="Delete Exercise"
        danger
        busy={isDeleting}
        onClose={() => {
          if (!isDeleting) setDeleteTarget(null);
        }}
        onConfirm={confirmDelete}
        confirmLabel="Delete"
        cancelLabel="Cancel"
      >
        <div className="space-y-3">
          {deleteError && (
            <p
              role="alert"
              className="rounded-xl border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-400"
            >
              {deleteError}
            </p>
          )}
          <p className="text-sm text-brandMuted">
            Are you sure you want to delete{' '}
            <strong className="text-white">{deleteTarget?.name}</strong>? This action cannot be undone.
          </p>
        </div>
      </Modal>
    </div>
  );
}
