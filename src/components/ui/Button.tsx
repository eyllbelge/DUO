import { Ionicons } from '@expo/vector-icons';
import { type ComponentProps, useMemo } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '@/context/ThemeContext';
import { radius, type Palette } from '@/theme';
import AppText from './AppText';

const makeVariants = (colors: Palette) => ({
  primary: { bg: colors.ink, fg: colors.onInk, border: colors.ink },
  secondary: { bg: colors.surface, fg: colors.ink, border: colors.border },
  danger: { bg: colors.surface, fg: colors.danger, border: colors.dangerBorder },
  ghost: { bg: 'transparent', fg: colors.textMuted, border: 'transparent' },
  link: { bg: 'transparent', fg: colors.ink, border: 'transparent' },
});

type Props = {
  title: string;
  onPress?: () => void;
  variant?: keyof ReturnType<typeof makeVariants>;
  icon?: ComponentProps<typeof Ionicons>['name'];
  loading?: boolean;
  disabled?: boolean;
  glow?: boolean; // "Sign in" butonundaki krem renkli dış halka
  compact?: boolean;
  style?: StyleProp<ViewStyle>;
};

// Tasarımdaki siyah, hap (pill) şeklindeki buton
export default function Button({ title, onPress, variant = 'primary', icon, loading = false, disabled = false, glow = false, compact = false, style }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const theme = makeVariants(colors)[variant];
  const isDisabled = disabled || loading;

  const button = (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      style={({ pressed }) => [
        styles.base,
        compact && styles.compact,
        { backgroundColor: theme.bg, borderColor: theme.border },
        pressed && styles.pressed,
        isDisabled && styles.disabled,
        !glow && style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={theme.fg} />
      ) : (
        <View style={styles.content}>
          {icon ? <Ionicons name={icon} size={18} color={theme.fg} /> : null}
          <AppText variant={variant === 'ghost' || variant === 'link' ? 'bodyStrong' : 'button'} color={theme.fg}>
            {title}
          </AppText>
        </View>
      )}
    </Pressable>
  );

  if (!glow) return button;
  return <View style={[styles.glow, style]}>{button}</View>;
}

const makeStyles = (colors: Palette) =>
  StyleSheet.create({
    base: {
      height: 56,
      borderRadius: radius.pill,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 24,
    },
    compact: { height: 44, paddingHorizontal: 14 },
    content: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    pressed: { opacity: 0.85, transform: [{ scale: 0.98 }] },
    disabled: { opacity: 0.45 },
    glow: { padding: 4, borderRadius: radius.pill, backgroundColor: colors.cream },
  });
