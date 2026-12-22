import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { StyleSheet, View } from 'react-native';

import { BADGES } from '@convex/lib/rules';
import { AppText } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';
import { radius } from '@/theme';

const BADGE_COLORS = ['#F7A23B', '#F2584A', '#E0A800', '#36D97A', '#9B7BFF', '#3FA9FF', '#F577D2', '#2EC9A6'];

// Rozet koleksiyonu: kazanılanlar renkli, kazanılmayanlar gri ve kilitli görünür
export default function BadgeGrid({ earned }: { earned: string[] }) {
  const { colors } = useTheme();
  return (
    <View style={styles.grid}>
      {BADGES.map((badge, i) => {
        const has = earned.includes(badge.key);
        const color = BADGE_COLORS[i % BADGE_COLORS.length];
        return (
          <View key={badge.key} style={styles.item} accessibilityLabel={`${badge.title}: ${has ? 'kazanıldı' : badge.description}`}>
            <View style={[styles.circle, { backgroundColor: has ? `${color}22` : colors.surfaceMuted }]}>
              <Ionicons name={(has ? badge.icon : 'lock-closed') as ComponentProps<typeof Ionicons>['name']} size={22} color={has ? color : colors.textSoft} />
            </View>
            <AppText variant="label" align="center" color={has ? colors.ink : colors.textMuted} numberOfLines={1}>
              {badge.title}
            </AppText>
            <AppText variant="caption" align="center" color={colors.textSoft} numberOfLines={2} style={styles.desc}>
              {badge.description}
            </AppText>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 16 },
  item: { width: '25%', alignItems: 'center', gap: 4, paddingHorizontal: 2 },
  circle: { width: 50, height: 50, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center' },
  desc: { fontSize: 11, lineHeight: 14 },
});
