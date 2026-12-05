import { useMemo } from 'react';
import baseExercises from '../data/exercises.json';
import useLocalStorage from './useLocalStorage';

export default function useExercises() {
  const [customExercises, setCustomExercises] = useLocalStorage('fittrack-custom-exercises', []);

  const exercises = useMemo(() => {
    const customIds = new Set(customExercises.map((item) => item.id));
    const filteredBase = baseExercises.filter((item) => !customIds.has(item.id));
    return [...filteredBase, ...customExercises];
  }, [customExercises]);

  const addExercise = (exerciseData) => {
    const newItem = {
      ...exerciseData,
      id: Date.now(),
      isCustom: true,
    };
    setCustomExercises((prev) => [...prev, newItem]);
    return newItem;
  };

  const updateExercise = (updatedData) => {
    setCustomExercises((prev) => {
      const exists = prev.some((item) => item.id === updatedData.id);
      if (exists) {
        return prev.map((item) =>
          item.id === updatedData.id ? { ...updatedData, isCustom: true } : item
        );
      }
      return [...prev, { ...updatedData, isCustom: true }];
    });
  };

  const deleteExercise = (id) => {
    setCustomExercises((prev) => prev.filter((item) => item.id !== id));
  };

  return {
    exercises,
    customExercises,
    addExercise,
    updateExercise,
    deleteExercise,
  };
}
