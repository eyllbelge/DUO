import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui';
import { MASCOTS } from '@/constants/mascots';
import { useTheme } from '@/context/ThemeContext';
import { radius, type Palette } from '@/theme';
import { tapFeedback } from '@/utils/haptics';
import Mascot from './Mascot';

// Avatar olarak maskot seçimi (kayıt ve profil ekranlarında)
type Props = { value: string; onChange: (key: string) => void; size?: number };

export default function MascotPicker({ value, onChange, size = 46 }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  return (
    <View style={styles.grid}>
      {MASCOTS.map((mascot) => {
        const selected = mascot.key === value;
        return (
          <Pressable
            key={mascot.key}
            onPress={() => {
              tapFeedback();
              onChange(mascot.key);
            }}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            accessibilityLabel={mascot.name}
            style={[styles.item, selected && styles.selected]}
          >
            <Mascot mascotKey={mascot.key} size={size} mood={selected ? 'happy' : 'normal'} />
            <AppText variant="label" color={selected ? colors.ink : colors.textMuted}>
              {mascot.name}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const makeStyles = (colors: Palette) =>
  StyleSheet.create({
    grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10 },
    item: {
      width: '31%',
      alignItems: 'center',
      paddingVertical: 10,
      gap: 4,
      borderRadius: radius.md,
      borderWidth: 1.5,
      borderColor: 'transparent',
      backgroundColor: colors.surfaceMuted,
    },
    selected: { borderColor: colors.ink, backgroundColor: colors.surface },
  });
