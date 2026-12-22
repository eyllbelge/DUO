import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import AppText from './AppText';
import IconButton from './IconButton';

type Props = {
  title: string;
  onBack?: () => void;
  right?: ReactNode;
  showBack?: boolean;
};

// Geri butonlu sayfa başlığı
export default function ScreenHeader({ title, onBack, right, showBack = true }: Props) {
  const handleBack = onBack ?? (() => (router.canGoBack() ? router.back() : router.replace('/')));
  return (
    <View style={styles.row}>
      <View style={styles.side}>{showBack ? <IconButton icon="chevron-back" onPress={handleBack} label="Geri" /> : null}</View>
      <AppText variant="subheading" align="center" style={styles.title} numberOfLines={1}>
        {title}
      </AppText>
      <View style={[styles.side, styles.right]}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  side: { width: 48 },
  right: { alignItems: 'flex-end' },
  title: { flex: 1 },
});
