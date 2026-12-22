import type { TextStyle } from 'react-native';

// Başlıklar için oyuncu ve yuvarlak "Grandstander", gövde metni için okunaklı "Nunito".
// İki yazı tipi de Türkçe harfleri (ş, ğ, ı, İ) eksiksiz destekler.
export const fonts = {
  display: 'Grandstander_800ExtraBold',
  displayMedium: 'Grandstander_700Bold',
  regular: 'Nunito_500Medium',
  medium: 'Nunito_600SemiBold',
  bold: 'Nunito_700Bold',
  extrabold: 'Nunito_800ExtraBold',
} as const;

export const textVariants = {
  display: { fontFamily: fonts.display, fontSize: 52, lineHeight: 60 },
  title: { fontFamily: fonts.display, fontSize: 28, lineHeight: 36 },
  heading: { fontFamily: fonts.display, fontSize: 20, lineHeight: 28 },
  subheading: { fontFamily: fonts.displayMedium, fontSize: 17, lineHeight: 24 },
  body: { fontFamily: fonts.regular, fontSize: 15, lineHeight: 21 },
  bodyStrong: { fontFamily: fonts.bold, fontSize: 15, lineHeight: 21 },
  caption: { fontFamily: fonts.regular, fontSize: 13, lineHeight: 18 },
  label: { fontFamily: fonts.bold, fontSize: 12, lineHeight: 16, letterSpacing: 0.3 },
  number: { fontFamily: fonts.display, fontSize: 28, lineHeight: 34 },
  button: { fontFamily: fonts.display, fontSize: 16, lineHeight: 22 },
} satisfies Record<string, TextStyle>;

export type TextVariant = keyof typeof textVariants;
