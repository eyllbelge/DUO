import { router, useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useState, useMemo } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Appear from '@/components/auth/Appear';
import FloatingCrew from '@/components/auth/FloatingCrew';
import Mascot from '@/components/mascot/Mascot';
import { AppText, Button } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';
import { type Palette } from '@/theme';

// Karşılama ekranı. Önce kısa bir açılış animasyonu oynar (maskot + logo),
// ardından karakterler yazının etrafında süzülür ve "Hadi başlayalım" butonu gelir.
export default function WelcomeScreen() {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const insets = useSafeAreaInsets();
  const [phase, setPhase] = useState<'intro' | 'welcome'>('intro');
  const [flyAway, setFlyAway] = useState(false);
  const [round, setRound] = useState(0); // ekrana geri dönülünce karakterler yeniden belirsin diye
  const [pop] = useState(() => new Animated.Value(0));
  const [logo] = useState(() => new Animated.Value(0));

  // Açılış animasyonu: maskot zıplayarak büyür, logo belirir, sonra ikisi de kaybolur
  useEffect(() => {
    Animated.sequence([
      Animated.spring(pop, { toValue: 1, useNativeDriver: true, bounciness: 14 }),
      Animated.timing(logo, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.delay(900),
      Animated.parallel([
        Animated.timing(pop, { toValue: 2, duration: 450, useNativeDriver: true }),
        Animated.timing(logo, { toValue: 0, duration: 300, useNativeDriver: true }),
      ]),
    ]).start(() => setPhase('welcome'));
  }, [pop, logo]);

  // Giriş/kayıt ekranından geri dönülünce karakterler tekrar belirir
  useFocusEffect(
      useCallback(() => {
        setFlyAway(false);
        setRound((r) => r + 1);
      }, []),
  );

  const go = (href: '/register' | '/login') => {
    setFlyAway(true);
    setTimeout(() => router.push(href), 420);
  };

  if (phase === 'intro') {
    const scale = pop.interpolate({ inputRange: [0, 1, 2], outputRange: [0, 1, 0.2] });
    const translateY = pop.interpolate({ inputRange: [0, 1, 2], outputRange: [0, 0, -500] });
    const opacity = pop.interpolate({ inputRange: [0, 1, 1.6, 2], outputRange: [1, 1, 0.6, 0] });
    const logoY = logo.interpolate({ inputRange: [0, 1], outputRange: [12, 0] });
    return (
        <View style={styles.root}>
          <View style={styles.center}>
            <Animated.View style={{ opacity, transform: [{ translateY }, { scale }] }}>
              <Mascot mascotKey="gunes" size={190} />
            </Animated.View>
            <Animated.View style={{ opacity: logo, transform: [{ translateY: logoY }], alignItems: 'center' }}>
              <AppText variant="display">DUO</AppText>
              <AppText variant="body" color={colors.textMuted}>
                Together, Better
              </AppText>
            </Animated.View>
          </View>
        </View>
    );
  }

  return (
      <View style={styles.root}>
        <FloatingCrew key={round} leaving={flyAway} />

        <View style={styles.titleWrap} pointerEvents="none">
          <Appear delay={500}>
            <AppText variant="display" align="center" style={styles.title}>
              DUO
            </AppText>
            <AppText variant="subheading" color={colors.textMuted} align="center">
              Together, Better
            </AppText>
            <AppText variant="caption" color={colors.textMuted} align="center" style={styles.tagline}>
              Arkadaşınla hedef koy, birlikte başar.
            </AppText>
          </Appear>
        </View>

        <Appear delay={800} style={[styles.actions, { paddingBottom: insets.bottom + 20 }]}>
          <Button title="Hadi başlayalım" glow onPress={() => go('/register')} />
          <Button title="Zaten hesabım var" variant="ghost" onPress={() => go('/login')} />
        </Appear>
      </View>
  );
}

const makeStyles = (colors: Palette) =>
    StyleSheet.create({
      root: { flex: 1, backgroundColor: colors.background },
      center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 6 },
      titleWrap: { position: 'absolute', left: 0, right: 0, top: '47%' },
      title: { fontSize: 72, lineHeight: 80 },
      tagline: { marginTop: 6 },
      actions: { position: 'absolute', left: 20, right: 20, bottom: 0, gap: 4 },
    });