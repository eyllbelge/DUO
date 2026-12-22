import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Mascot from '@/components/mascot/Mascot';
import { AppText, IconButton } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';

type Props = {
  subtitle: string;
  mascots: [string, string];
};

// Giriş ve kayıt ekranlarının üstündeki pastel başlık alanı.
// Karakterler sağdan kayarak başlığa yerleşir.
export default function AuthHeader({ subtitle, mascots }: Props) {
  const { colors, gradients } = useTheme();
  const insets = useSafeAreaInsets();
  const [slide] = useState(() => new Animated.Value(0));

  useEffect(() => {
    Animated.spring(slide, { toValue: 1, delay: 150, useNativeDriver: true, bounciness: 8 }).start();
  }, [slide]);

  const translateX = slide.interpolate({ inputRange: [0, 1], outputRange: [240, 0] });
  const back = () => (router.canGoBack() ? router.back() : router.replace('/welcome'));

  return (
    <LinearGradient colors={gradients.pastel} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.header, { paddingTop: insets.top + 8 }]}>
      <IconButton icon="chevron-back" onPress={back} label="Geri" background={colors.glass} />
      <View style={styles.texts}>
        <AppText variant="display" style={styles.logo}>
          DUO
        </AppText>
        <AppText variant="caption" color={colors.textMuted} style={styles.subtitle}>
          {subtitle}
        </AppText>
      </View>
      <Animated.View style={[styles.mascots, { transform: [{ translateX }] }]} pointerEvents="none">
        <View style={styles.big}>
          <Mascot mascotKey={mascots[0]} size={112} />
        </View>
        <View style={styles.small}>
          <Mascot mascotKey={mascots[1]} size={92} />
        </View>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  header: { height: 250, borderBottomLeftRadius: 38, borderBottomRightRadius: 38, paddingHorizontal: 20, overflow: 'hidden' },
  texts: { marginTop: 14 },
  logo: { fontSize: 40, lineHeight: 46 },
  subtitle: { maxWidth: 140, marginTop: 2 },
  mascots: { position: 'absolute', right: -4, bottom: 0, width: 190, height: 170 },
  big: { position: 'absolute', right: 66, top: 8 },
  small: { position: 'absolute', right: 6, top: 54 },
});
