import { Ionicons } from '@expo/vector-icons';
import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import BadgeGrid from '@/components/duo/BadgeGrid';
import SectionHeader from '@/components/duo/SectionHeader';
import StatTile from '@/components/duo/StatTile';
import { TAB_BAR_HEIGHT } from '@/components/duo/TabBar';
import WeekChart from '@/components/duo/WeekChart';
import CategoryIcon from '@/components/goals/CategoryIcon';
import { AppText, Card, EmptyState, ProgressBar, Screen } from '@/components/ui';
import { useDuo } from '@/context/DuoContext';
import { useTheme } from '@/context/ThemeContext';
import useDuoStats from '@/hooks/useDuoStats';
import { type Palette } from '@/theme';
import { formatRelativeDay } from '@/utils/date';
import { dailySeries, goalCompletionCounts, history } from '@/utils/stats';

// İstatistik ekranı: seriler, puanlar, son 7 günün grafiği, hedef bazında başarı, rozetler ve geçmiş
export default function StatsScreen() {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { me, partner, pair, goals, logs, duoDays, badges, today } = useDuo();
  const stats = useDuoStats();

  const series = useMemo(() => dailySeries(logs, duoDays, me._id, partner._id, 7, today), [logs, duoDays, me._id, partner._id, today]);
  const perGoal = useMemo(() => goalCompletionCounts(goals, logs, me._id, 7, today), [goals, logs, me._id, today]);
  const past = useMemo(() => history(logs, duoDays, me._id, 14, today), [logs, duoDays, me._id, today]);

  return (
    <Screen scroll bottomInset={TAB_BAR_HEIGHT + 40}>
      <AppText variant="title" style={styles.title}>
        İstatistikler
      </AppText>

      <View style={styles.grid}>
        <View style={styles.row}>
          <StatTile icon="flame" color={colors.orange} value={stats.myStreak} label="Günlük seri" />
          <StatTile icon="trophy" color="#E0A800" value={me.longestStreak} label="En uzun seri" />
        </View>
        <View style={styles.row}>
          <StatTile icon="star" color={colors.green} value={me.totalPoints} label="Toplam puan" />
          <StatTile icon="people" color={colors.pink} value={pair.duoLongestStreak} label="En uzun ortak seri" />
        </View>
      </View>

      <SectionHeader title="Son 7 gün" caption="Hedeflerden kazanılan günlük puanlar" />
      <Card>
        <WeekChart series={series} partnerName={partner.name} />
      </Card>

      <SectionHeader title="Rozetler" caption={`${badges.length}/8 rozet kazanıldı`} />
      <Card>
        <BadgeGrid earned={badges.map((b) => b.key)} />
      </Card>

      <SectionHeader title="Hedef bazında" caption="Son 7 günde aktif olduğu günlerin kaçında tamamladın?" />
      {perGoal.length === 0 ? (
        <Card>
          <EmptyState title="Henüz hedef yok" message="Hedef ekledikçe burada başarı oranını göreceksin." />
        </Card>
      ) : (
        <Card style={styles.goalList}>
          {perGoal.map(({ goal, count, activeDays }) => (
            <View key={goal._id} style={styles.goalRow}>
              <CategoryIcon category={goal.category} size={36} />
              <View style={styles.goalInfo}>
                <View style={styles.goalTop}>
                  <AppText variant="bodyStrong" numberOfLines={1} style={styles.goalTitle}>
                    {goal.title}
                  </AppText>
                  <AppText variant="caption" color={colors.textMuted}>
                    {count}/{activeDays} gün
                  </AppText>
                </View>
                <ProgressBar progress={activeDays === 0 ? 0 : count / activeDays} height={6} />
              </View>
            </View>
          ))}
        </Card>
      )}

      <SectionHeader title="Geçmiş" caption="Son 2 hafta" />
      {past.length === 0 ? (
        <Card>
          <AppText variant="caption" color={colors.textMuted} align="center">
            Önceki günlerden kayıt yok. Bugün tamamladığın hedefler yarın burada görünecek.
          </AppText>
        </Card>
      ) : (
        <Card padded={false}>
          {past.map((day, index) => (
            <View key={day.date} style={[styles.historyRow, index > 0 && styles.border]}>
              <View style={styles.historyText}>
                <View style={styles.historyTitle}>
                  <AppText variant="bodyStrong">{formatRelativeDay(day.date)}</AppText>
                  {day.duo ? <Ionicons name="star" size={13} color={colors.yellow} accessibilityLabel="DUO bonusu" /> : null}
                </View>
                <AppText variant="caption" color={colors.textMuted} numberOfLines={2}>
                  {day.titles.join(', ')}
                </AppText>
              </View>
              <AppText variant="bodyStrong" color={colors.success}>
                +{day.points}
              </AppText>
            </View>
          ))}
        </Card>
      )}
    </Screen>
  );
}

const makeStyles = (colors: Palette) =>
  StyleSheet.create({
    title: { marginTop: 12, marginBottom: 16 },
    grid: { gap: 10 },
    row: { flexDirection: 'row', gap: 10 },
    goalList: { gap: 14 },
    goalRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    goalInfo: { flex: 1, gap: 6 },
    goalTop: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
    goalTitle: { flex: 1 },
    historyRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16 },
    historyText: { flex: 1 },
    historyTitle: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    border: { borderTopWidth: 1, borderTopColor: colors.border },
  });
