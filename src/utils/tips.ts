import { differenceInCalendarDays } from 'date-fns';

/** Mesma data, mesma dica; a cada dia avança uma posição na lista. */
export function tipOfDay<T>(tips: readonly T[], date: Date): T | undefined {
  if (tips.length === 0) return undefined;
  const days = differenceInCalendarDays(date, new Date(2026, 0, 1));
  return tips[((days % tips.length) + tips.length) % tips.length];
}
