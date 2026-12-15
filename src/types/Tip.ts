export type TipCategory =
  | 'skinCare'
  | 'hydration'
  | 'sunProtection'
  | 'cleansing'
  | 'nightCare'
  | 'ingredients'
  | 'selfCare';

export interface Tip {
  id: string;
  title: string;
  description: string;
  category: TipCategory;
  /** Um item por parágrafo */
  content: string[];
  readingMinutes: number;
  /** Exibe aviso para procurar um dermatologista */
  needsProfessionalAdvice?: boolean;
  /** Referência consultada, quando houver */
  source?: { name: string; url: string };
}
