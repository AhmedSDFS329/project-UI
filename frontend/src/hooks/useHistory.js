import useLocalStorage from './useLocalStorage'
import seed from '../data/workouts.json'

export default function useHistory() {
  return useLocalStorage('fittrack-workout-history-v2', seed)
}