import { useMemo } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';

import Mascot from '@/components/mascot/Mascot';
import { useTheme } from '@/context/ThemeContext';
import { radius, type Palette } from '@/theme';
import AppText from './AppText';
import Button from './Button';

type Props = {
  visible: boolean;
  title: string;
  message?: string;
  confirmTitle?: string;
  cancelTitle?: string;
  destructive?: boolean;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

// Onay penceresi (silme, partnerlikten ayrılma, çıkış). Alert.alert yerine kullanılır;
// böylece tasarım diliyle uyumlu olur ve tüm platformlarda aynı görünür.
export default function ConfirmDialog({ visible, title, message, confirmTitle = 'Onayla', cancelTitle = 'Vazgeç', destructive = false, loading = false, onConfirm, onCancel }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <Pressable style={styles.backdrop} onPress={loading ? undefined : onCancel}>
        <Pressable style={styles.sheet} onPress={() => {}}>
          <Mascot mascotKey={destructive ? 'bulut' : 'gunes'} size={64} />
          <AppText variant="heading" align="center" style={styles.title}>
            {title}
          </AppText>
          {message ? (
            <AppText variant="body" color={colors.textMuted} align="center">
              {message}
            </AppText>
          ) : null}
          <View style={styles.actions}>
            <Button title={confirmTitle} onPress={onConfirm} loading={loading} style={destructive && styles.danger} />
            <Button title={cancelTitle} variant="ghost" onPress={onCancel} disabled={loading} />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const makeStyles = (colors: Palette) =>
  StyleSheet.create({
    backdrop: { flex: 1, backgroundColor: colors.backdrop, justifyContent: 'center', padding: 24 },
    sheet: { backgroundColor: colors.surface, borderRadius: radius.xl, padding: 24, alignItems: 'center', gap: 8 },
    title: { marginTop: 6 },
    actions: { alignSelf: 'stretch', marginTop: 14, gap: 4 },
    danger: { backgroundColor: colors.danger, borderColor: colors.danger },
  });
