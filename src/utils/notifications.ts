import {
  AndroidImportance,
  cancelAllScheduledNotificationsAsync,
  getPermissionsAsync,
  requestPermissionsAsync,
  scheduleNotificationAsync,
  SchedulableTriggerInputTypes,
  setNotificationChannelAsync,
  setNotificationHandler,
} from 'expo-notifications';
import { Platform } from 'react-native';

// Günlük hatırlatma bildirimi (cihazın kendi zamanlayıcısıyla, internet gerekmez).
// Not: Bildirimler yalnızca Android ve iOS'ta çalışır, web'de desteklenmez.

export const notificationsSupported = Platform.OS !== 'web';
const CHANNEL_ID = 'daily-reminder';

// Uygulama açıkken gelen bildirim de ekranda görünsün
export function configureNotifications(): void {
  if (!notificationsSupported) return;
  setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });
}

// İzin ister; izin verilirse true döner
async function ensurePermission(): Promise<boolean> {
  if (Platform.OS === 'android') {
    // Android 13+ izin penceresi, en az bir kanal oluşturulmadan görünmez
    await setNotificationChannelAsync(CHANNEL_ID, {
      name: 'Günlük hatırlatma',
      importance: AndroidImportance.HIGH,
    });
  }
  const current = await getPermissionsAsync();
  if (current.granted) return true;
  const requested = await requestPermissionsAsync();
  return requested.granted;
}

// Her gün belirtilen saatte bildirim kurar (öncekini iptal ederek)
export async function scheduleDailyReminder(hour: number): Promise<boolean> {
  if (!notificationsSupported) return false;
  if (!(await ensurePermission())) return false;
  await cancelAllScheduledNotificationsAsync();
  await scheduleNotificationAsync({
    content: {
      title: 'DUO 👋',
      body: 'Bugünkü hedeflerin seni bekliyor. Partnerin seni geçmesin!',
    },
    trigger: {
      type: SchedulableTriggerInputTypes.DAILY,
      hour,
      minute: 0,
      channelId: CHANNEL_ID,
    },
  });
  return true;
}

export async function cancelReminder(): Promise<void> {
  if (notificationsSupported) await cancelAllScheduledNotificationsAsync();
}
