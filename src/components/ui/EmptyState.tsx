import { StyleSheet, View } from 'react-native';

import FloatingMascot from '@/components/mascot/FloatingMascot';
import { useTheme } from '@/context/ThemeContext';

import AppText from './AppText';
import Button from './Button';

type Props = {
  mascotKey?: string;
  title: string;
  message?: string;
  actionTitle?: string;
  onAction?: () => void;
};

// Liste boşken gösterilen maskotlu bilgi alanı
export default function EmptyState({ mascotKey = 'mavi', title, message, actionTitle, onAction }: Props) {
  const { colors } = useTheme();
  return (
    <View style={styles.wrap}>
      <FloatingMascot mascotKey={mascotKey} size={88} />
      <AppText variant="subheading" align="center" style={styles.title}>
        {title}
      </AppText>
      {message ? (
        <AppText variant="caption" color={colors.textMuted} align="center">
          {message}
        </AppText>
      ) : null}
      {actionTitle ? <Button title={actionTitle} onPress={onAction} compact icon="add" style={styles.action} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', paddingVertical: 28, paddingHorizontal: 24, gap: 6 },
  title: { marginTop: 10 },
  action: { marginTop: 14 },
});
