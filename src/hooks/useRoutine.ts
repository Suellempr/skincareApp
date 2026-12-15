import { useAppData } from '../context/AppDataContext';
import type { Routine, RoutineTask } from '../types/Routine';

export type TaskInput = Pick<RoutineTask, 'title' | 'time' | 'remind'>;

const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

/** Todas as ações sobre rotinas e atividades. */
export function useRoutine() {
  const { data, today, update } = useAppData();

  return {
    routines: data.routines.filter((r) => !r.archivedAt),
    tasks: data.tasks.filter((t) => !t.archivedAt),

    addRoutine(name: string) {
      const routine: Routine = { id: newId(), name, period: 'custom' };
      update('routines', (list) => [...list, routine]);
    },
    renameRoutine(id: string, name: string) {
      update('routines', (list) => list.map((r) => (r.id === id ? { ...r, name } : r)));
    },
    removeRoutine(id: string) {
      update('routines', (list) => list.map((r) => (r.id === id ? { ...r, archivedAt: today } : r)));
      update('tasks', (list) =>
        list.map((t) => (t.routineId === id && !t.archivedAt ? { ...t, archivedAt: today } : t)),
      );
    },
    addTask(routineId: string, input: TaskInput) {
      update('tasks', (list) => [...list, { ...input, id: newId(), routineId, createdAt: today }]);
    },
    editTask(id: string, input: TaskInput) {
      update('tasks', (list) => list.map((t) => (t.id === id ? { ...t, ...input } : t)));
    },
    removeTask(id: string) {
      update('tasks', (list) => list.map((t) => (t.id === id ? { ...t, archivedAt: today } : t)));
    },
    toggleTask(taskId: string, dateKey: string) {
      if (dateKey > today) return; // não dá para concluir o futuro
      update('completions', (log) => {
        const done = log[dateKey] ?? [];
        const next = done.includes(taskId) ? done.filter((i) => i !== taskId) : [...done, taskId];
        return { ...log, [dateKey]: next };
      });
    },
  };
}
