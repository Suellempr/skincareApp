import type { AppData } from '../types/AppData';
import { isValidTime } from './time';

/** Limite para não exagerar nas notificações (o iOS também tem um teto do sistema). */
export const MAX_ACTIVE_REMINDERS = 12;

export interface ScheduledItem {
  id: string;
  title: string;
  time: string;
}

/** Junta os lembretes gerais com os das atividades: é o que deve estar agendado. */
export function activeSchedule(data: Pick<AppData, 'reminders' | 'tasks'>): ScheduledItem[] {
  const general = data.reminders
    .filter((r) => r.enabled && isValidTime(r.time))
    .map(({ id, title, time }) => ({ id, title, time }));
  const fromTasks = data.tasks.flatMap((t) =>
    t.remind && !t.archivedAt && t.time && isValidTime(t.time)
      ? [{ id: t.id, title: t.title, time: t.time }]
      : [],
  );
  return [...general, ...fromTasks].sort((a, b) => a.time.localeCompare(b.time));
}

/** Ordena a partir do horário atual; os que já passaram vão para o fim (amanhã). */
export function upcoming(items: ScheduledItem[], nowTime: string, limit = 3): ScheduledItem[] {
  return [
    ...items.filter((i) => i.time > nowTime),
    ...items.filter((i) => i.time <= nowTime),
  ].slice(0, limit);
}
