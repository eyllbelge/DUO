import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

// Dokunsal geri bildirim (titreşim). Web'de desteklenmediği için atlanır.
export function tapFeedback(): void {
  if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
}

export function successFeedback(): void {
  if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
}
