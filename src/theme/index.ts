import { Platform } from 'react-native';

export {
  darkColors,
  darkGradients,
  lightColors,
  lightGradients,
  type Gradient,
  type Gradients,
  type Palette,
} from './colors';
export { fonts, textVariants, type TextVariant } from './typography';

export const radius = { sm: 12, md: 18, lg: 24, xl: 32, pill: 999 };

// Kartlar için yumuşak gölge (iOS, Android ve web için ayrı ayrı)
export const shadow = Platform.select({
  ios: {
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
  },
  android: { elevation: 2 },
  default: { boxShadow: '0px 6px 16px rgba(0,0,0,0.06)' },
});

// Ekran kenar boşluğu — tüm sayfalarda aynı
export const SCREEN_PADDING = 20;
