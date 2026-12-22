import { Grandstander_700Bold, Grandstander_800ExtraBold } from '@expo-google-fonts/grandstander';
import { Nunito_500Medium, Nunito_600SemiBold, Nunito_700Bold, Nunito_800ExtraBold, useFonts } from '@expo-google-fonts/nunito';
import { ConvexProvider } from 'convex/react';
import { Stack } from 'expo-router';
import { hideAsync, preventAutoHideAsync } from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import ConfigMissingScreen from '@/components/duo/ConfigMissingScreen';
import PreparingScreen from '@/components/duo/PreparingScreen';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { ThemeProvider, useTheme } from '@/context/ThemeContext';
import { ToastProvider } from '@/context/ToastContext';
import { convex } from '@/lib/convex';
import { configureNotifications } from '@/utils/notifications';

preventAutoHideAsync().catch(() => {});
configureNotifications();

// Kök yerleşim: yazı tiplerini yükler, sağlayıcıları (provider) kurar ve
// kullanıcının durumuna göre hangi ekran grubunun açılacağına karar verir.
export default function RootLayout() {
  const [fontsLoaded] = useFonts({ Grandstander_700Bold, Grandstander_800ExtraBold, Nunito_500Medium, Nunito_600SemiBold, Nunito_700Bold, Nunito_800ExtraBold });

  useEffect(() => {
    if (fontsLoaded) hideAsync().catch(() => {});
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <ThemeProvider>
      {convex ? (
        <ConvexProvider client={convex}>
          <ToastProvider>
            <AuthProvider>
              <ThemedStatusBar />
              <RootNavigator />
            </AuthProvider>
          </ToastProvider>
        </ConvexProvider>
      ) : (
        <ConfigMissingScreen />
      )}
    </ThemeProvider>
  );
}

// Durum çubuğu (saat, pil) yazıları temaya göre koyu ya da açık olur.
function ThemedStatusBar() {
  const { isDark } = useTheme();
  return <StatusBar style={isDark ? 'light' : 'dark'} />;
}

function RootNavigator() {
  const { colors } = useTheme();
  const { user, isLoading } = useAuth();
  if (isLoading) return <PreparingScreen />;

  const signedIn = Boolean(user);
  const paired = Boolean(user?.pairId);

  // Korumalı rotalar: guard değeri false olan ekran grubuna erişilemez.
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background }, animation: 'fade' }}>
      <Stack.Protected guard={signedIn && paired}>
        <Stack.Screen name="(app)" />
      </Stack.Protected>
      <Stack.Protected guard={signedIn && !paired}>
        <Stack.Screen name="pair" />
      </Stack.Protected>
      <Stack.Protected guard={!signedIn}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
    </Stack>
  );
}
