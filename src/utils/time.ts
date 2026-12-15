export function isValidTime(value: string): boolean {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

/** Vai inserindo os ":" enquanto a pessoa digita: "730" vira "07:30" só ao terminar. */
export function maskTime(input: string): string {
  const digits = input.replace(/\D/g, '').slice(0, 4);
  return digits.length <= 2 ? digits : `${digits.slice(0, -2)}:${digits.slice(-2)}`;
}

/** Completa o zero à esquerda ("7:30" -> "07:30"). */
export function normalizeTime(value: string): string {
  return /^\d:\d{2}$/.test(value) ? `0${value}` : value;
}

export function splitTime(value: string): { hour: number; minute: number } {
  const [hour = 0, minute = 0] = value.split(':').map(Number);
  return { hour, minute };
}
