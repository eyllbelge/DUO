import { useMemo } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

import Mascot from '@/components/mascot/Mascot';
import { AppText } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';
import { radius, type Palette } from '@/theme';

type Props = {
  myMascot: string;
  partnerName: string;
  partnerMascot: string;
  myPoints: number;
  partnerPoints: number;
};

// Haftalık "tatlı rekabet" kartı: iki partnerin bu haftaki puanları yan yana
export default function VersusCard({ myMascot, partnerName, partnerMascot, myPoints, partnerPoints }: Props) {
  const { colors, gradients } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const total = myPoints + partnerPoints;
  const myShare = total === 0 ? 0.5 : myPoints / total;
  const diff = Math.abs(myPoints - partnerPoints);

  let headline = 'Hafta yeni başlıyor, ilk puanı kim alacak?';
  if (total > 0 && diff === 0) headline = 'Başa baş gidiyorsunuz!';
  else if (myPoints > partnerPoints) headline = `Öndesin! ${diff} puan fark var.`;
  else if (partnerPoints > myPoints) headline = `${partnerName} ${diff} puan önde, yetiş!`;

  return (
    <LinearGradient colors={gradients.versus} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.card}>
      <AppText variant="label" color={colors.textMuted}>
        BU HAFTA
      </AppText>
      <AppText variant="heading" style={styles.headline}>
        {headline}
      </AppText>

      <View style={styles.players}>
        <Player name="Sen" mascot={myMascot} points={myPoints} leading={myPoints > partnerPoints} />
        <AppText variant="heading" color={colors.textMuted} style={styles.vs}>
          VS
        </AppText>
        <Player name={partnerName} mascot={partnerMascot} points={partnerPoints} leading={partnerPoints > myPoints} />
      </View>

      <View style={styles.track}>
        <View style={[styles.fill, { flex: myShare }]} />
        <View style={{ flex: 1 - myShare }} />
      </View>
    </LinearGradient>
  );
}

function Player({ name, mascot, points, leading }: { name: string; mascot: string; points: number; leading: boolean }) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  return (
    <View style={styles.player}>
      <View style={styles.avatar}>
        <Mascot mascotKey={mascot} size={52} mood={leading ? 'happy' : 'normal'} shadow={false} />
      </View>
      <AppText variant="caption" color={colors.textMuted} numberOfLines={1}>
        {name}
      </AppText>
      <AppText variant="number">
        {points}
      </AppText>
    </View>
  );
}

const makeStyles = (colors: Palette) =>
  StyleSheet.create({
    card: { borderRadius: radius.xl, padding: 20 },
    headline: { marginTop: 4 },
    players: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 16 },
    player: { alignItems: 'center', flex: 1, gap: 2 },
    avatar: {
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: colors.glass,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 4,
    },
    vs: { opacity: 0.9 },
    track: {
      flexDirection: 'row',
      height: 8,
      borderRadius: 4,
      backgroundColor: colors.glass,
      overflow: 'hidden',
      marginTop: 16,
    },
    fill: { backgroundColor: colors.ink, borderRadius: 4 },
  });
