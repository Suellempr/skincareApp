import { useAppData } from '../context/AppDataContext';
import { progressOn } from '../utils/routine';

export function useDailyProgress(dateKey?: string) {
  const { data, today } = useAppData();
  return progressOn(data.tasks, data.completions, dateKey ?? today);
}
