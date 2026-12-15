import { format, parse } from 'date-fns';
import { ptBR } from 'date-fns/locale';

/**
 * Chave de um dia no formato "2026-12-14", sempre no fuso do aparelho.
 * Não usamos toISOString(): ele converte para UTC e, no Brasil,
 * depois das 21h já devolveria o dia seguinte.
 */
export function toDateKey(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

/** Ex.: "segunda-feira, 14 de dezembro" */
export function formatLongDate(date: Date): string {
  return format(date, "EEEE, d 'de' MMMM", { locale: ptBR });
}

export function getGreeting(date: Date): string {
  const hour = date.getHours();
  if (hour >= 5 && hour < 12) return 'Bom dia';
  if (hour >= 12 && hour < 18) return 'Boa tarde';
  return 'Boa noite';
}

/** Converte "yyyy-MM-dd" de volta para Date no fuso local. */
export function fromDateKey(key: string): Date {
  return parse(key, 'yyyy-MM-dd', new Date());
}
