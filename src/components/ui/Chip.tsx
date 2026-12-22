import { Ionicons } from '@expo/vector-icons';
import { type ComponentProps, useMemo } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { useTheme } from '@/context/ThemeContext';
import { radius, type Palette } from '@/theme';
import AppText from './AppText';

type Props = {
  label: string;
  icon?: ComponentProps<typeof Ionicons>['name'];
  selected?: boolean;
  onPress?: () => void;
  color?: string;
  small?: boolean;
};

// Seçilebilir etiket (kategori, puan, gün, hazır mesaj seçimleri)
export default function Chip({ label, icon, selected = false, onPress, color, small = false }: Props) {
  const { colors } = useTheme();
  const iconColor = color ?? colors.ink;
  const styles = useMemo(() => makeStyles(colors), [colors]);
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.chip,
        small && styles.small,
        selected && { backgroundColor: colors.ink, borderColor: colors.ink },
        pressed && { opacity: 0.75 },
      ]}
    >
      {icon ? <Ionicons name={icon} size={16} color={selected ? colors.onInk : iconColor} /> : null}
      <AppText variant="bodyStrong" color={selected ? colors.onInk : colors.text}>
        {label}
      </AppText>
    </Pressable>
  );
}

const makeStyles = (colors: Palette) =>
  StyleSheet.create({
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      paddingHorizontal: 14,
      height: 40,
      borderRadius: radius.pill,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },
    small: { paddingHorizontal: 0, minWidth: 42, height: 38 },
  });
