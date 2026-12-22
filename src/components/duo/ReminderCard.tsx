import { StyleSheet, Switch, View } from 'react-native';

import { AppText, Card, Chip } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';
import { useToast } from '@/context/ToastContext';
import useReminder from '@/hooks/useReminder';
import { notificationsSupported } from '@/utils/notifications';

const HOURS = [9, 13, 18, 21];

// Günlük hatırlatma ayarı: açıkken her gün seçilen saatte telefona bildirim gelir.
export default function ReminderCard() {
  const { colors } = useTheme();
  const { reminder, update } = useReminder();
  const toast = useToast();

  const apply = async (enabled: boolean, hour: number) => {
    const ok = await update({ enabled, hour });
    if (!ok) {
      toast.show({ title: 'Bildirim izni verilmedi', message: 'Telefon ayarlarından DUO / Expo Go için bildirimlere izin ver.', type: 'error' });
    } else if (enabled) {
      toast.show({ title: 'Hatırlatma kuruldu', message: `Her gün saat ${hour}:00'da hatırlatacağım.`, type: 'info' });
    }
  };

  if (!notificationsSupported) {
    return (
      <Card>
        <AppText variant="caption" color={colors.textMuted}>
          Hatırlatma bildirimleri yalnızca telefonda (Android / iOS) çalışır.
        </AppText>
      </Card>
    );
  }

  return (
    <Card style={styles.card}>
      <View style={styles.row}>
        <View style={styles.texts}>
          <AppText variant="subheading">Günlük hatırlatma</AppText>
          <AppText variant="caption" color={colors.textMuted}>
            Her gün hedeflerini hatırlatan bir bildirim
          </AppText>
        </View>
        <Switch
          value={reminder.enabled}
          onValueChange={(enabled) => apply(enabled, reminder.hour)}
          trackColor={{ true: colors.success, false: colors.border }}
          thumbColor="#FFFFFF"
          accessibilityLabel="Günlük hatırlatma"
        />
      </View>
      {reminder.enabled ? (
        <View style={styles.hours}>
          {HOURS.map((hour) => (
            <Chip key={hour} label={`${hour}:00`} selected={reminder.hour === hour} onPress={() => apply(true, hour)} />
          ))}
        </View>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: 14 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  texts: { flex: 1 },
  hours: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
