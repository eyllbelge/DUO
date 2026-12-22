import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';

import { cancelReminder, scheduleDailyReminder } from '@/utils/notifications';

const KEY = 'duo:reminder';

type Reminder = { enabled: boolean; hour: number };
const DEFAULT: Reminder = { enabled: false, hour: 20 };

// Günlük hatırlatma ayarı: açık/kapalı ve saat. Ayar cihazda saklanır.
export default function useReminder() {
  const [reminder, setReminder] = useState<Reminder>(DEFAULT);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => raw && setReminder({ ...DEFAULT, ...JSON.parse(raw) }))
      .catch(() => {});
  }, []);

  // Yeni ayarı uygular; bildirim izni verilmezse false döner
  const update = useCallback(async (next: Reminder): Promise<boolean> => {
    if (next.enabled) {
      const ok = await scheduleDailyReminder(next.hour);
      if (!ok) return false;
    } else {
      await cancelReminder();
    }
    setReminder(next);
    await AsyncStorage.setItem(KEY, JSON.stringify(next));
    return true;
  }, []);

  return { reminder, update };
}
