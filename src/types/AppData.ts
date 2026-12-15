import type { DiaryEntry } from './Diary';
import type { Reminder } from './Reminder';
import type { CompletionLog, Routine, RoutineTask } from './Routine';

export interface Preferences {
  /** Como a pessoa quer ser chamada (opcional) */
  name: string;
  notificationsEnabled: boolean;
  notificationSound: boolean;
}

export interface AppData {
  routines: Routine[];
  tasks: RoutineTask[];
  completions: CompletionLog;
  diary: Record<string, DiaryEntry>;
  favorites: string[];
  reminders: Reminder[];
  preferences: Preferences;
}
