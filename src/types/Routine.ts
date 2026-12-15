export type RoutinePeriod = 'morning' | 'night' | 'custom';

export interface Routine {
  id: string;
  name: string;
  period: RoutinePeriod;
  /** Excluir = arquivar, para o histórico continuar correto. "yyyy-MM-dd" */
  archivedAt?: string;
}

export interface RoutineTask {
  id: string;
  routineId: string;
  title: string;
  /** "HH:mm" */
  time?: string;
  /** Lembrar todos os dias no horário acima */
  remind: boolean;
  /** "yyyy-MM-dd" */
  createdAt: string;
  archivedAt?: string;
}

/** Atividades concluídas por dia: a chave é "yyyy-MM-dd". */
export type CompletionLog = Record<string, string[]>;
