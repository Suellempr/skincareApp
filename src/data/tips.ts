import type { Tip, TipCategory } from '../types/Tip';
import { ingredientTips } from './ingredients';

export const categoryLabels: Record<TipCategory, string> = {
  skinCare: 'Cuidados com a pele',
  hydration: 'Hidratação',
  sunProtection: 'Proteção solar',
  cleansing: 'Limpeza facial',
  nightCare: 'Cuidados noturnos',
  ingredients: 'Ingredientes cosméticos',
  selfCare: 'Hábitos de autocuidado',
};

const aad = (path: string) => ({
  name: 'American Academy of Dermatology',
  url: `https://www.aad.org/public/${path}`,
});

export const tips: Tip[] = [
  {
    id: 'gentle-cleansing',
    title: 'Limpeza suave',
    description: 'Lavar o rosto sem agredir a pele.',
    category: 'cleansing',
    readingMinutes: 1,
    content: [
      'Prefira um limpador suave, sem álcool. Use água morna e as pontas dos dedos, sem esfregar.',
      'Enxágue e seque com toalha macia, pressionando de leve.',
      'Lavar duas vezes ao dia costuma bastar, além de depois de suar muito.',
    ],
    source: aad('everyday-care/skin-care-basics/care/face-washing-101'),
  },
  {
    id: 'sunscreen-basics',
    title: 'Como escolher o protetor solar',
    description: 'O que procurar no rótulo.',
    category: 'sunProtection',
    readingMinutes: 1,
    content: [
      'Procure FPS 30 ou mais, proteção de amplo espectro (UVA e UVB) e resistência à água.',
      'Aplique antes de sair, cerca de 15 minutos antes da exposição.',
    ],
    source: aad('diseases/skin-cancer/prevent/sunscreen-apply'),
  },
  {
    id: 'sunscreen-amount',
    title: 'Quantidade e reaplicação',
    description: 'Passar pouco reduz a proteção.',
    category: 'sunProtection',
    readingMinutes: 1,
    content: [
      'No rosto, use pelo menos uma colher de chá de protetor. Lembre de orelhas e pescoço.',
      'Reaplique a cada duas horas e logo depois de nadar ou suar.',
    ],
    source: aad('diseases/skin-cancer/prevent/sunscreen-apply'),
  },
  {
    id: 'moisturize-damp',
    title: 'Hidratante na pele úmida',
    description: 'O momento da aplicação ajuda.',
    category: 'hydration',
    readingMinutes: 1,
    content: [
      'Aplicar o hidratante logo após o banho, com a pele ainda úmida, ajuda a reter água.',
      'Se o ressecamento persistir, procure um dermatologista: pode haver outra causa.',
    ],
    needsProfessionalAdvice: true,
    source: aad('everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin'),
  },
  {
    id: 'short-showers',
    title: 'Banhos curtos e mornos',
    description: 'Para não ressecar a pele.',
    category: 'hydration',
    readingMinutes: 1,
    content: [
      'Banhos de 5 a 10 minutos, com água morna, tendem a ressecar menos.',
      'Seque sem esfregar e hidrate em seguida.',
    ],
    source: aad('everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin'),
  },
  {
    id: 'simple-routine',
    title: 'Rotina simples e constante',
    description: 'Poucos passos que você consiga manter.',
    category: 'skinCare',
    readingMinutes: 1,
    content: [
      'Limpar, hidratar e proteger do sol formam uma base fácil de manter.',
      'Acrescentar muitos produtos de uma vez dificulta saber o que incomodou a pele.',
    ],
  },
  {
    id: 'when-dermatologist',
    title: 'Quando procurar um dermatologista',
    description: 'O app não substitui uma consulta.',
    category: 'skinCare',
    readingMinutes: 1,
    needsProfessionalAdvice: true,
    content: [
      'Procure atendimento se notar coceira, ardor ou descamação persistentes, acne que incomoda, ou pintas e manchas que mudam.',
      'Este aplicativo é educativo: não faz diagnósticos nem indica tratamentos.',
    ],
  },
  {
    id: 'night-cleansing',
    title: 'Antes de dormir',
    description: 'Encerrar o dia com a pele limpa.',
    category: 'nightCare',
    readingMinutes: 1,
    content: [
      'À noite, remova protetor solar e maquiagem com um limpador suave.',
      'Depois, se quiser, aplique seu hidratante.',
    ],
  },
  {
    id: 'self-care-pause',
    title: 'Uma pausa só sua',
    description: 'Autocuidado também é rotina.',
    category: 'selfCare',
    readingMinutes: 1,
    content: [
      'Associar os cuidados a um hábito que já existe, como escovar os dentes, ajuda a lembrar.',
      'Perder um dia não apaga o que você já fez. Retome no próximo.',
    ],
  },
  ...ingredientTips,
];
