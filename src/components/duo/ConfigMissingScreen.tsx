import { useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Mascot from '@/components/mascot/Mascot';
import { AppText, Card } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';
import { type Palette } from '@/theme';

// Convex bağlantı adresi olmadan uygulama açılırsa çökmek yerine bu yönlendirme ekranı gösterilir.
const STEPS = [
  'Proje klasöründe bir terminal aç.',
  '"npx convex dev" komutunu çalıştır ve açık bırak. Bu komut .env.local dosyasını otomatik oluşturur.',
  'İkinci bir terminalde "npx expo start --clear" ile uygulamayı yeniden başlat.',
];

export default function ConfigMissingScreen() {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.content}>
        <Mascot mascotKey="bulut" size={96} />
        <AppText variant="title" align="center">
          Convex bağlantısı yok
        </AppText>
        <AppText variant="body" color={colors.textMuted} align="center">
          {'DUO verilerini Convex veri tabanında saklar. Başlamadan önce Convex sunucusunu çalıştırman gerekiyor.'}
        </AppText>
        <Card style={styles.card}>
          {STEPS.map((step, i) => (
            <View key={step} style={styles.step}>
              <View style={styles.num}>
                <AppText variant="label" color={colors.onInk}>
                  {i + 1}
                </AppText>
              </View>
              <AppText variant="body" style={styles.stepText}>
                {step}
              </AppText>
            </View>
          ))}
        </Card>
        <AppText variant="caption" color={colors.textMuted} align="center">
          Ayrıntılı kurulum için README.md dosyasına bak.
        </AppText>
      </ScrollView>
    </SafeAreaView>
  );
}

const makeStyles = (colors: Palette) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.background },
    content: { padding: 24, alignItems: 'center', gap: 12, paddingTop: 60 },
    card: { alignSelf: 'stretch', gap: 14, marginTop: 8 },
    step: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
    num: { width: 24, height: 24, borderRadius: 12, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
    stepText: { flex: 1 },
  });
