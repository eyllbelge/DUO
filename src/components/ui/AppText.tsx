import { Text, type TextProps } from 'react-native';

import { useTheme } from '@/context/ThemeContext';
import { textVariants, type TextVariant } from '@/theme';

type Props = TextProps & {
  variant?: TextVariant;
  color?: string;
  align?: 'left' | 'center' | 'right';
};

// Uygulamanın tüm metinleri bu bileşenle yazılır; yazı tipi ve boyutlar tek yerden yönetilir.
export default function AppText({ variant = 'body', color, align, style, ...props }: Props) {
  const { colors } = useTheme();
  return <Text {...props} style={[textVariants[variant], { color: color ?? colors.text, textAlign: align }, style]} />;
}
