import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText, Card } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';

// Küçük istatistik kutusu (seri, toplam puan vb.)
type Props = { icon: ComponentProps<typeof Ionicons>['name']; color: string; value: number | string; label: string };

export default function StatTile({ icon, color, value, label }: Props) {
  const { colors } = useTheme();
  return (
    <Card style={styles.tile}>
      <View style={[styles.icon, { backgroundColor: `${color}22` }]}>
        <Ionicons name={icon} size={18} color={color} />
      </View>
      <AppText variant="number">{value}</AppText>
      <AppText variant="caption" color={colors.textMuted}>
        {label}
      </AppText>
    </Card>
  );
}

const styles = StyleSheet.create({
  tile: { flex: 1, padding: 14, gap: 4 },
  icon: { width: 32, height: 32, borderRadius: 11, alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
});
