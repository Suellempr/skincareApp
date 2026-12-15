export type ReminderKind = 'morning' | 'night' | 'custom' | 'bodyHydration';

export interface Reminder {
  id: string;
  kind: ReminderKind;
  title: string;
  /** "HH:mm", repetido todos os dias */
  time: string;
  enabled: boolean;
}
