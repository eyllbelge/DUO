import { Stack } from 'expo-router';

import PreparingScreen from '@/components/duo/PreparingScreen';
import { DuoProvider } from '@/context/DuoContext';
import { useTheme } from '@/context/ThemeContext';

// Eşleşmiş kullanıcıların ekranları. DuoProvider, eşleşmeye ait canlı verileri tüm alt ekranlara sağlar;
// veriler gelene kadar yükleniyor ekranı gösterilir.
export default function AppLayout() {
  const { colors } = useTheme();
  return (
    <DuoProvider fallback={<PreparingScreen title="Hedefleriniz yükleniyor" subtitle="Partnerinle verileriniz eşitleniyor." />}>
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="goal/new" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
        <Stack.Screen name="goal/[id]" options={{ animation: 'slide_from_right' }} />
      </Stack>
    </DuoProvider>
  );
}
