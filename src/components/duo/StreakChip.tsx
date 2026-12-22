import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import Mascot from '@/components/mascot/Mascot';
import { AppText } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';
import { radius, shadow, type Palette } from '@/theme';

// Seri (art arda aktif gün sayısı) göstergesi: alev karakteri + gün sayısı.
// Seri yoksa alev "uykuda" görünmesin diye soluklaştırılır.
export default function StreakChip({ days }: { days: number }) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const active = days > 0;
  return (
    <View style={styles.chip} accessibilityLabel={`${days} günlük seri`}>
      <View style={!active && styles.inactive}>
        <Mascot mascotKey="alev" size={30} mood={active ? 'happy' : 'normal'} shadow={false} />
      </View>
      <AppText variant="button">{days}</AppText>
    </View>
  );
}

const makeStyles = (colors: Palette) =>
  StyleSheet.create({
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 2,
      height: 44,
      paddingLeft: 6,
      paddingRight: 14,
      borderRadius: radius.pill,
      backgroundColor: colors.surface,
      ...shadow,
    },
    inactive: { opacity: 0.4 },
  });
