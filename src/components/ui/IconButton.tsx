import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '@/context/ThemeContext';
import { shadow } from '@/theme';

type Props = {
  icon: ComponentProps<typeof Ionicons>['name'];
  onPress?: () => void;
  size?: number;
  color?: string;
  background?: string;
  label: string; // ekran okuyucu için açıklama
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

// Yuvarlak ikon butonu (geri, sil, +/- gibi)
export default function IconButton({ icon, onPress, size = 40, color, background, label, disabled, style }: Props) {
  const { colors } = useTheme();
  const iconColor = color ?? colors.ink;
  const bg = background ?? colors.surface;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={6}
      style={({ pressed }) => [
        styles.base,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: bg },
        bg !== 'transparent' && shadow,
        pressed && { opacity: 0.7 },
        disabled && { opacity: 0.35 },
        style,
      ]}
    >
      <Ionicons name={icon} size={size * 0.5} color={iconColor} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center' },
});
