import { useMutation } from 'convex/react';
import { useFocusEffect } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useCallback, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { api } from '@convex/_generated/api';
import NudgeComposer from '@/components/duo/NudgeComposer';
import SectionHeader from '@/components/duo/SectionHeader';
import { TAB_BAR_HEIGHT } from '@/components/duo/TabBar';
import GoalCard from '@/components/goals/GoalCard';
import FloatingMascot from '@/components/mascot/FloatingMascot';
import Mascot from '@/components/mascot/Mascot';
import { AppText, Card, EmptyState, Screen } from '@/components/ui';
import { useDuo } from '@/context/DuoContext';
import { useTheme } from '@/context/ThemeContext';
import useDuoStats from '@/hooks/useDuoStats';
import { type Palette } from '@/theme';
import { timeAgo } from '@/utils/date';

// Partner ekranı: partnerin bugünkü ilerlemesi, hedefleri ve dürtmeler
export default function PartnerScreen() {
  const { colors, gradients } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { token, partner, nudges } = useDuo();
  const stats = useDuoStats();
  const markAllRead = useMutation(api.nudges.markAllRead);
  const hasUnread = nudges.some((n) => !n.read);

  // Ekran açıldığında okunmamış dürtmeler okundu olarak işaretlenir
  useFocusEffect(
    useCallback(() => {
      if (hasUnread) markAllRead({ token }).catch(() => {});
    }, [hasUnread, token, markAllRead]),
  );

  return (
    <View style={styles.root}>
      <LinearGradient colors={gradients.partner} style={styles.glow} />
      <Screen scroll background="transparent" bottomInset={TAB_BAR_HEIGHT + 40}>
        <View style={styles.hero}>
          <FloatingMascot mascotKey={partner.mascot} size={120} mood={stats.partnerProgress === 1 ? 'happy' : 'normal'} />
          <AppText variant="title" align="center">
            {partner.name}
          </AppText>
          <AppText variant="body" color={colors.textMuted} align="center">
            {stats.partnerDoneCount === 0
              ? 'Bugün henüz bir hedef tamamlamadı.'
              : `Bugün ${stats.partnerDoneCount}/${stats.todayGoals.length} hedefi tamamladı.`}
          </AppText>
        </View>

        <View style={styles.tiles}>
          <MiniStat label="Bugün" value={`%${Math.round(stats.partnerProgress * 100)}`} />
          <MiniStat label="Seri" value={`${stats.partnerStreak} gün`} />
          <MiniStat label="Toplam puan" value={partner.totalPoints} />
        </View>

        <NudgeComposer />

        <SectionHeader title="Bugün neler yaptı?" />
        {stats.todayGoals.length === 0 ? (
          <Card>
            <EmptyState title="Bugün aktif hedef yok" message="Bugün sekmesinden ortak hedef ekleyebilirsiniz." />
          </Card>
        ) : (
          <View style={styles.list}>
            {stats.todayGoals.map((goal) => (
              <GoalCard key={goal._id} goal={goal} log={stats.partnerLogs[goal._id]} readOnly />
            ))}
          </View>
        )}

        <SectionHeader title="Gelen dürtmeler" />
        {nudges.length === 0 ? (
          <Card>
            <AppText variant="caption" color={colors.textMuted} align="center">
              {partner.name} seni henüz dürtmedi.
            </AppText>
          </Card>
        ) : (
          <Card padded={false}>
            {nudges.slice(0, 6).map((nudge, index) => (
              <View key={nudge._id} style={[styles.nudge, index > 0 && styles.nudgeBorder]}>
                <Mascot mascotKey={partner.mascot} size={34} />
                <View style={styles.nudgeText}>
                  <AppText variant="bodyStrong">{nudge.message}</AppText>
                  <AppText variant="caption" color={colors.textMuted}>
                    {timeAgo(nudge._creationTime)}
                  </AppText>
                </View>
                {!nudge.read ? <View style={styles.unread} /> : null}
              </View>
            ))}
          </Card>
        )}
      </Screen>
    </View>
  );
}

function MiniStat({ label, value }: { label: string; value: string | number }) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  return (
    <Card style={styles.mini}>
      <AppText variant="subheading" align="center">
        {value}
      </AppText>
      <AppText variant="caption" color={colors.textMuted} align="center">
        {label}
      </AppText>
    </Card>
  );
}

const makeStyles = (colors: Palette) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.background },
    glow: { position: 'absolute', top: 0, left: 0, right: 0, height: 340 },
    hero: { alignItems: 'center', gap: 4, marginTop: 20, marginBottom: 18 },
    tiles: { flexDirection: 'row', gap: 10, marginBottom: 14 },
    mini: { flex: 1, paddingVertical: 14, paddingHorizontal: 8 },
    list: { gap: 10 },
    nudge: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
    nudgeBorder: { borderTopWidth: 1, borderTopColor: colors.border },
    nudgeText: { flex: 1 },
    unread: { width: 9, height: 9, borderRadius: 5, backgroundColor: colors.danger },
  });
