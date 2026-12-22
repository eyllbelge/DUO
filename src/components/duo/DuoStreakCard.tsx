import { useMemo } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { DUO_BONUS } from '@convex/lib/rules';
import Mascot from '@/components/mascot/Mascot';
import { AppText, Card } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';
import { type Palette } from '@/theme';

type Props = {
  myMascot: string;
  partnerMascot: string;
  duoStreak: number;
  bonusToday: boolean;
  hasGoalsToday: boolean;
};

// Ortak seri kartı: iki partner de günün tüm hedeflerini bitirirse DUO bonusu kazanılır.
export default function DuoStreakCard({ myMascot, partnerMascot, duoStreak, bonusToday, hasGoalsToday }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  let message = `İkiniz de bugünün tüm hedeflerini bitirirseniz +${DUO_BONUS} DUO bonusu!`;
  if (bonusToday) message = `Bugünün DUO bonusu kazanıldı, ikinize de +${DUO_BONUS} puan 🎉`;
  else if (!hasGoalsToday) message = 'Bugün aktif ortak hedef yok, dinlenme günü 😌';

  return (
    <Card style={[styles.card, bonusToday && styles.done]}>
      <View style={styles.mascots}>
        <Mascot mascotKey={myMascot} size={42} mood={bonusToday ? 'happy' : 'normal'} shadow={false} />
        <View style={styles.second}>
          <Mascot mascotKey={partnerMascot} size={42} mood={bonusToday ? 'happy' : 'normal'} shadow={false} />
        </View>
      </View>
      <View style={styles.texts}>
        <View style={styles.titleRow}>
          <AppText variant="subheading">Ortak seri</AppText>
          <View style={styles.streak}>
            <Ionicons name="flame" size={14} color={duoStreak > 0 ? colors.orange : colors.textSoft} />
            <AppText variant="button">{duoStreak} gün</AppText>
          </View>
        </View>
        <AppText variant="caption" color={colors.textMuted}>
          {message}
        </AppText>
      </View>
    </Card>
  );
}

const makeStyles = (colors: Palette) =>
  StyleSheet.create({
    card: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 14 },
    done: { backgroundColor: colors.butter },
    mascots: { flexDirection: 'row' },
    second: { marginLeft: -12 },
    texts: { flex: 1, gap: 2 },
    titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    streak: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  });
