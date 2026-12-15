import { Platform } from 'react-native';

import { colors } from './colors';

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 } as const;

export const radius = { sm: 10, md: 20, pill: 999 } as const;

/** Títulos usam a fonte serifada do próprio aparelho: elegante e sem download. */
export const fonts = {
  title: Platform.select({ ios: 'Georgia', default: 'serif' }),
} as const;

export const typography = {
  title: { fontFamily: fonts.title, fontSize: 28, lineHeight: 36, color: colors.text },
  heading: { fontFamily: fonts.title, fontSize: 19, lineHeight: 26, color: colors.text },
  body: { fontSize: 16, lineHeight: 24, color: colors.text },
  caption: { fontSize: 13, lineHeight: 18, color: colors.brown },
} as const;

/** Sombra bem sutil (boxShadow funciona no Android e no iOS). */
export const shadow = { boxShadow: '0px 4px 14px rgba(120, 100, 91, 0.08)' } as const;
