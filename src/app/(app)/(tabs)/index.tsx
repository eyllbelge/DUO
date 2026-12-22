import { useMemo } from 'react';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import DuoStreakCard from '@/components/duo/DuoStreakCard';
import SectionHeader from '@/components/duo/SectionHeader';
import StreakChip from '@/components/duo/StreakChip';
import { TAB_BAR_HEIGHT } from '@/components/duo/TabBar';
import VersusCard from '@/components/duo/VersusCard';
import GoalCard from '@/components/goals/GoalCard';
import Mascot from '@/components/mascot/Mascot';
import { AppText, Button, Card, EmptyState, ProgressRing, Screen } from '@/components/ui';
import { useDuo } from '@/context/DuoContext';
import { useTheme } from '@/context/ThemeContext';
import useDuoStats from '@/hooks/useDuoStats';
import useGoalProgress from '@/hooks/useGoalProgress';
import { type Palette } from '@/theme';
import { formatLongDate, greeting } from '@/utils/date';

// Ana sayfa ("Bugün"): haftalık rekabet, günlük ilerleme, ortak seri ve bugünkü hedefler
export default function TodayScreen() {
  const { colors, gradients } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { me, partner, goals, today } = useDuo();
  const stats = useDuoStats();
  const { changeCount, busyIds } = useGoalProgress();

  const allDone = stats.todayGoals.length > 0 && stats.myProgress === 1;
  const addGoal = () => router.push('/goal/new');

  return (
    <Screen scroll bottomInset={TAB_BAR_HEIGHT + 40}>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <AppText variant="caption" color={colors.textMuted}>
            {formatLongDate(today)}
          </AppText>
          <AppText variant="title" numberOfLines={1}>
            {greeting()}, {me.name}
          </AppText>
        </View>
        <StreakChip days={stats.myStreak} />
      </View>

      <VersusCard myMascot={me.mascot} partnerName={partner.name} partnerMascot={partner.mascot} myPoints={stats.myWeekPoints} partnerPoints={stats.partnerWeekPoints} />

      <Card style={styles.progressCard}>
        <ProgressRing progress={stats.myProgress} size={84} stroke={9}>
          <AppText variant="heading">%{Math.round(stats.myProgress * 100)}</AppText>
        </ProgressRing>
        <View style={styles.progressText}>
          <AppText variant="subheading">Bugünkü ilerlemen</AppText>
          <AppText variant="caption" color={colors.textMuted}>
            {stats.myDoneCount}/{stats.todayGoals.length} hedef tamamlandı
          </AppText>
          <View style={styles.partnerProgress}>
            <ProgressRing progress={stats.partnerProgress} size={28} stroke={4} gradient={gradients.partnerRing} />
            <AppText variant="caption" color={colors.textMuted}>
              {partner.name}: %{Math.round(stats.partnerProgress * 100)}
            </AppText>
          </View>
        </View>
      </Card>

      <DuoStreakCard
        myMascot={me.mascot}
        partnerMascot={partner.mascot}
        duoStreak={stats.duoStreak}
        bonusToday={stats.duoBonusToday}
        hasGoalsToday={stats.todayGoals.length > 0}
      />

      {allDone && !stats.duoBonusToday ? (
        <Card style={styles.celebrate}>
          <Mascot mascotKey={me.mascot} size={48} mood="happy" />
          <View style={styles.celebrateText}>
            <AppText variant="subheading">Harika gidiyorsun!</AppText>
            <AppText variant="caption" color={colors.textMuted}>
              Bugünün tüm hedeflerini tamamladın. DUO bonusu için partnerini bekliyorsun.
            </AppText>
          </View>
        </Card>
      ) : null}

      <SectionHeader
        title="Bugünkü hedefler"
        caption={stats.restingGoals > 0 ? `İkiniz için ortak · ${stats.restingGoals} hedef bugün dinlenmede` : 'İkiniz için ortak'}
        right={goals.length > 0 ? <Button title="Ekle" icon="add" compact onPress={addGoal} /> : null}
      />

      {goals.length === 0 ? (
        <Card>
          <EmptyState title="Henüz hedef yok" message="Partnerinle birlikte ilk günlük hedefinizi belirleyin." actionTitle="İlk hedefi ekle" onAction={addGoal} />
        </Card>
      ) : stats.todayGoals.length === 0 ? (
        <Card>
          <EmptyState mascotKey="nane" title="Bugün dinlenme günü" message="Hiçbir hedefiniz bugün aktif değil. Yarın görüşürüz!" />
        </Card>
      ) : (
        <View style={styles.list}>
          {stats.todayGoals.map((goal) => (
            <GoalCard
              key={goal._id}
              goal={goal}
              log={stats.myLogs[goal._id]}
              partnerLog={stats.partnerLogs[goal._id]}
              partnerMascot={partner.mascot}
              busy={busyIds[goal._id]}
              onChangeCount={(count) => changeCount(goal, count)}
              onPress={() => router.push({ pathname: '/goal/[id]', params: { id: goal._id } })}
            />
          ))}
        </View>
      )}
    </Screen>
  );
}

const makeStyles = (colors: Palette) =>
  StyleSheet.create({
    header: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 12, marginBottom: 18 },
    headerText: { flex: 1 },
    progressCard: { flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 14 },
    progressText: { flex: 1, gap: 2 },
    partnerProgress: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
    celebrate: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 14, backgroundColor: colors.butter },
    celebrateText: { flex: 1 },
    list: { gap: 10 },
  });
