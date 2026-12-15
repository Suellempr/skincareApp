import type { AppData } from '../types/AppData';
import type { RoutineTask } from '../types/Routine';

/** Dados do primeiro uso. */
export function createDefaultData(today: string): AppData {
  const task = (id: string, routineId: string, title: string): RoutineTask => ({
    id,
    routineId,
    title,
    remind: false,
    createdAt: today,
  });

  return {
    routines: [
      { id: 'morning', name: 'Rotina da manhã', period: 'morning' },
      { id: 'night', name: 'Rotina da noite', period: 'night' },
    ],
    tasks: [
      task('m-clean', 'morning', 'Limpeza facial'),
      task('m-moist', 'morning', 'Hidratação'),
      task('m-spf', 'morning', 'Protetor solar'),
      task('n-clean', 'night', 'Limpeza facial'),
      task('n-moist', 'night', 'Hidratação'),
    ],
    completions: {},
    diary: {},
    favorites: [],
    reminders: [
      { id: 'r-morning', kind: 'morning', title: 'Rotina da manhã', time: '07:30', enabled: false },
      { id: 'r-night', kind: 'night', title: 'Rotina da noite', time: '21:30', enabled: false },
    ],
    preferences: { name: '', notificationsEnabled: false, notificationSound: true },
  };
}
