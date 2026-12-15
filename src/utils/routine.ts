import { eachDayOfInterval, endOfMonth, startOfMonth, subDays } from 'date-fns';

import type { CompletionLog, RoutineTask } from '../types/Routine';
import { toDateKey } from './date';

/** Atividades que existiam (e não tinham sido excluídas) em determinado dia. */
export function activeTasksOn(tasks: RoutineTask[], dateKey: string): RoutineTask[] {
  return tasks.filter(
    (t) => t.createdAt <= dateKey && (!t.archivedAt || t.archivedAt > dateKey),
  );
}

export function progressOn(tasks: RoutineTask[], completions: CompletionLog, dateKey: string) {
  const active = activeTasksOn(tasks, dateKey);
  const done = new Set(completions[dateKey] ?? []);
  return { completed: active.filter((t) => done.has(t.id)).length, total: active.length };
}

export type DayStatus = 'none' | 'partial' | 'full';

export function dayStatus(tasks: RoutineTask[], completions: CompletionLog, dateKey: string): DayStatus {
  const { completed, total } = progressOn(tasks, completions, dateKey);
  if (completed === 0) return 'none';
  return completed === total ? 'full' : 'partial';
}

/**
 * Dias seguidos com pelo menos um cuidado. Se hoje ainda está vazio,
 * a sequência de ontem não é considerada quebrada.
 */
export function currentStreak(completions: CompletionLog, today: Date): number {
  const has = (d: Date) => (completions[toDateKey(d)]?.length ?? 0) > 0;
  let day = has(today) ? today : subDays(today, 1);
  let streak = 0;
  while (has(day)) {
    streak += 1;
    day = subDays(day, 1);
  }
  return streak;
}

export function daysWithCareInMonth(completions: CompletionLog, month: Date): number {
  return eachDayOfInterval({ start: startOfMonth(month), end: endOfMonth(month) }).filter(
    (d) => (completions[toDateKey(d)]?.length ?? 0) > 0,
  ).length;
}
