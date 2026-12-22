import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';
import { formatShortDay, todayKey } from '@/utils/date';

const CHART_HEIGHT = 120;

type Day = { date: string; mine: number; partner: number; duo: boolean };

// Son 7 günün puanları: her gün için iki çubuk (sen / partnerin). DUO bonusu kazanılan günler ★ ile işaretlenir.
export default function WeekChart({ series, partnerName }: { series: Day[]; partnerName: string }) {
  const { colors } = useTheme();
  const max = Math.max(10, ...series.flatMap((d) => [d.mine, d.partner]));
  const today = todayKey();

  return (
    <View>
      <View style={styles.legend}>
        <LegendItem color={colors.violet} label="Sen" />
        <LegendItem color={colors.orange} label={partnerName} />
        <View style={styles.legendItem}>
          <Ionicons name="star" size={11} color={colors.yellow} />
          <AppText variant="caption" color={colors.textMuted}>
            DUO bonusu
          </AppText>
        </View>
      </View>
      <View style={styles.chart}>
        {series.map((day) => (
          <View key={day.date} style={styles.day} accessibilityLabel={`${formatShortDay(day.date)}: sen ${day.mine}, ${partnerName} ${day.partner} puan`}>
            <View style={styles.star}>{day.duo ? <Ionicons name="star" size={12} color={colors.yellow} /> : null}</View>
            <View style={styles.bars}>
              <Bar value={day.mine} max={max} color={colors.violet} />
              <Bar value={day.partner} max={max} color={colors.orange} />
            </View>
            <AppText variant="label" color={day.date === today ? colors.ink : colors.textMuted}>
              {formatShortDay(day.date)}
            </AppText>
          </View>
        ))}
      </View>
    </View>
  );
}

function Bar({ value, max, color }: { value: number; max: number; color: string }) {
  const { colors } = useTheme();
  const height = value === 0 ? 4 : Math.max(8, (value / max) * CHART_HEIGHT);
  return <View style={[styles.bar, { height, backgroundColor: value === 0 ? colors.border : color }]} />;
}

function LegendItem({ color, label }: { color: string; label: string }) {
  const { colors } = useTheme();
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <AppText variant="caption" color={colors.textMuted} numberOfLines={1}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  legend: { flexDirection: 'row', gap: 14, marginBottom: 8, flexWrap: 'wrap' },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  chart: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  day: { alignItems: 'center', gap: 6, flex: 1 },
  star: { height: 14 },
  bars: { flexDirection: 'row', alignItems: 'flex-end', gap: 3, height: CHART_HEIGHT },
  bar: { width: 9, borderRadius: 5 },
});
