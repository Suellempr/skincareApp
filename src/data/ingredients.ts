import type { Tip } from '../types/Tip';

export const ingredientTips: Tip[] = [
  {
    id: 'retinoids',
    title: 'Retinoides: comece devagar',
    description: 'Cuidados antes de incluir retinol ou outros retinoides.',
    category: 'ingredients',
    readingMinutes: 2,
    needsProfessionalAdvice: true,
    content: [
      'Retinoides podem irritar a pele. A orientação geral é começar pela fórmula mais suave, em noites alternadas, e aumentar aos poucos.',
      'Eles deixam a pele mais sensível ao sol: use à noite e proteja a pele durante o dia.',
      'Retinoides não devem ser usados na gravidez. Converse com um dermatologista antes de começar.',
    ],
    source: {
      name: 'American Academy of Dermatology',
      url: 'https://aad.org/public/everyday-care/skin-care-secrets/anti-aging/retinoid-retinol',
    },
  },
  {
    id: 'exfoliating-acids',
    title: 'Ácidos esfoliantes (AHA e BHA)',
    description: 'O que observar antes de esfoliar.',
    category: 'ingredients',
    readingMinutes: 2,
    needsProfessionalAdvice: true,
    content: [
      'Esfoliantes químicos, como alfa e beta-hidroxiácidos, ajudam a soltar células mortas.',
      'Quem usa retinol ou retinoides deve ter cautela: esfoliar junto pode piorar o ressecamento e a irritação.',
      'Não esfolie sobre feridas ou queimadura de sol e pare se houver vermelhidão ou ardor persistente.',
    ],
    source: {
      name: 'American Academy of Dermatology',
      url: 'https://aad.org/public/everyday-care/skin-care-secrets/routine/safely-exfoliate-at-home',
    },
  },
  {
    id: 'reading-labels',
    title: 'Um ingrediente novo por vez',
    description: 'Como perceber o que sua pele estranhou.',
    category: 'ingredients',
    readingMinutes: 1,
    content: [
      'Ao introduzir produtos, acrescente um de cada vez e observe a pele por alguns dias antes do próximo.',
      'Anote no Diário da pele o que usou. Se houver reação, fica mais fácil identificar e contar ao dermatologista.',
    ],
  },
];
