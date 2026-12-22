import { Ionicons } from '@expo/vector-icons';
import { useState, type ComponentProps, useMemo } from 'react';
import { Pressable, StyleSheet, TextInput, View, type StyleProp, type TextInputProps, type TextStyle, type ViewStyle } from 'react-native';

import { useTheme } from '@/context/ThemeContext';
import { fonts, radius, type Palette } from '@/theme';
import AppText from './AppText';

type Props = Omit<TextInputProps, 'style'> & {
  label?: string;
  error?: string | null;
  secure?: boolean; // şifre alanı: göster/gizle butonu eklenir
  muted?: boolean; // beyaz kart içinde kullanılırken açık gri zemin
  icon?: ComponentProps<typeof Ionicons>['name'];
  style?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
};

// Etiketli metin kutusu
export default function TextField({ label, error, secure = false, muted = false, icon, style, inputStyle, ...inputProps }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [hidden, setHidden] = useState(secure);
  const [focused, setFocused] = useState(false);

  return (
    <View style={style}>
      {label ? (
        <AppText variant="label" color={colors.textMuted} style={styles.label}>
          {label}
        </AppText>
      ) : null}
      <View style={[styles.box, muted && styles.muted, focused && styles.focused, error ? styles.errorBox : null]}>
        {icon ? <Ionicons name={icon} size={18} color={colors.textMuted} /> : null}
        <TextInput
          placeholderTextColor={colors.textSoft}
          secureTextEntry={hidden}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={[styles.input, inputStyle]}
          {...inputProps}
        />
        {secure ? (
          <Pressable onPress={() => setHidden((v) => !v)} hitSlop={8} accessibilityLabel={hidden ? 'Şifreyi göster' : 'Şifreyi gizle'}>
            <Ionicons name={hidden ? 'eye-outline' : 'eye-off-outline'} size={20} color={colors.textMuted} />
          </Pressable>
        ) : null}
      </View>
      {error ? (
        <AppText variant="caption" color={colors.danger} style={styles.error}>
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

const makeStyles = (colors: Palette) =>
  StyleSheet.create({
    label: { marginBottom: 6, marginLeft: 4 },
    box: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      height: 54,
      borderRadius: radius.md,
      paddingHorizontal: 16,
      backgroundColor: colors.surface,
      borderWidth: 1.5,
      borderColor: colors.surface,
    },
    muted: { backgroundColor: colors.surfaceMuted, borderColor: colors.surfaceMuted },
    focused: { borderColor: colors.ink },
    errorBox: { borderColor: colors.danger },
    input: { flex: 1, minWidth: 0, height: '100%', fontFamily: fonts.medium, fontSize: 16, color: colors.text },
    error: { marginTop: 6, marginLeft: 4 },
  });
