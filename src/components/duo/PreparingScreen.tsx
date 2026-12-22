import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState, useMemo } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import FloatingMascot from '@/components/mascot/FloatingMascot';
import MascotCrew from '@/components/mascot/MascotCrew';
import { AppText, Button, DotSphere } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';
import { type Palette } from '@/theme';

// Tasarımdaki "Setting up your nexora ai" ekranının DUO uyarlaması.
// Uygulama açılırken ve yeni hesabın profili oluşturulurken gösterilir.
// onCancel verilirse, işlem uzun sürdüğünde "Çıkış yap" seçeneği belirir.
type Props = { title?: string; subtitle?: string; onCancel?: () => void };

export default function PreparingScreen({ title = "DUO'n hazırlanıyor", subtitle = 'Bu birkaç saniye sürebilir.', onCancel }: Props) {
  const { colors, gradients } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { width } = useWindowDimensions();
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 8000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.root}>
      <LinearGradient colors={gradients.top} style={styles.topGlow} />
      <SafeAreaView style={styles.safe}>
        <View style={styles.crew}>
          <MascotCrew width={Math.min(width - 40, 360)} />
        </View>
        <View style={styles.center}>
          <FloatingMascot mascotKey="nane" size={52} distance={4} />
          <AppText variant="title" align="center" style={styles.title}>
            {title}
          </AppText>
          <AppText variant="body" color={colors.textMuted} align="center">
            {subtitle}
          </AppText>
        </View>
        <View style={styles.bottom}>
          <DotSphere size={76} />
          {slow && onCancel ? <Button title="Çıkış yap" variant="ghost" onPress={onCancel} /> : null}
        </View>
      </SafeAreaView>
    </View>
  );
}

const makeStyles = (colors: Palette) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.background },
    topGlow: { position: 'absolute', top: 0, left: 0, right: 0, height: 360 },
    safe: { flex: 1, paddingHorizontal: 20 },
    crew: { marginTop: 28 },
    center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 6 },
    title: { marginTop: 12, maxWidth: 260 },
    bottom: { alignItems: 'center', paddingBottom: 36, gap: 12 },
  });
