import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Switch, View } from 'react-native';

import { AppText, Card } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';

// Profildeki karanlık mod anahtarı. Değişiklik anında bütün uygulamaya uygulanır.
export default function ThemeCard() {
  const { colors, isDark, toggleTheme } = useTheme();

  return (
    <Card style={styles.row}>
      <View style={[styles.icon, { backgroundColor: colors.lilac }]}>
        <Ionicons name={isDark ? 'moon' : 'sunny'} size={20} color={colors.violet} />
      </View>
      <View style={styles.texts}>
        <AppText variant="subheading">Karanlık mod</AppText>
        <AppText variant="caption" color={colors.textMuted}>
          {isDark ? 'Koyu renkler açık' : 'Açık renkler kullanılıyor'}
        </AppText>
      </View>
      <Switch
        value={isDark}
        onValueChange={toggleTheme}
        trackColor={{ true: colors.violet, false: colors.border }}
        thumbColor="#FFFFFF"
        accessibilityLabel="Karanlık mod"
      />
    </Card>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  icon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  texts: { flex: 1 },
});
