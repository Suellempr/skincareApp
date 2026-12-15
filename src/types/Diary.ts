export type SkinCondition = 'great' | 'good' | 'regular' | 'sensitive';

/** 0 = nenhuma, 3 = intensa */
export type SensationLevel = 0 | 1 | 2 | 3;

export interface DiaryEntry {
  /** "yyyy-MM-dd": um registro por dia */
  date: string;
  condition: SkinCondition;
  dryness: SensationLevel;
  oiliness: SensationLevel;
  notes: string;
  products: string[];
}
