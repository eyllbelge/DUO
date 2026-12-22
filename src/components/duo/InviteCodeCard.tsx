import { useMemo } from 'react';
import * as Clipboard from 'expo-clipboard';
import { Share, StyleSheet, View } from 'react-native';

import { AppText, Button, Card } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';
import { useToast } from '@/context/ToastContext';
import { radius, type Palette } from '@/theme';

// Kullanıcının davet kodunu gösterir; kopyalama ve paylaşma butonları içerir.
export default function InviteCodeCard({ code, compact = false }: { code: string; compact?: boolean }) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const toast = useToast();

  const copy = async () => {
    await Clipboard.setStringAsync(code);
    toast.show({ title: 'Kod kopyalandı', message: code, type: 'info', duration: 1800 });
  };

  const share = () =>
    Share.share({ message: `DUO'da benimle eşleş! Davet kodum: ${code}` }).catch(() => {});

  return (
    <Card style={styles.card}>
      <AppText variant="label" color={colors.textMuted}>
        SENİN DAVET KODUN
      </AppText>
      <View style={styles.codeRow}>
        {code.split('').map((char, i) => (
          <View key={`${char}${i}`} style={[styles.cell, compact && styles.cellCompact]}>
            <AppText variant={compact ? 'subheading' : 'heading'}>{char}</AppText>
          </View>
        ))}
      </View>
      <View style={styles.actions}>
        <Button title="Kopyala" icon="copy-outline" variant="secondary" compact onPress={copy} style={styles.action} />
        <Button title="Paylaş" icon="share-outline" compact onPress={share} style={styles.action} />
      </View>
    </Card>
  );
}

const makeStyles = (colors: Palette) =>
  StyleSheet.create({
    card: { alignItems: 'center', gap: 14 },
    codeRow: { flexDirection: 'row', gap: 8 },
    cell: {
      width: 40,
      height: 50,
      borderRadius: radius.sm,
      backgroundColor: colors.surfaceMuted,
      alignItems: 'center',
      justifyContent: 'center',
    },
    cellCompact: { width: 34, height: 42 },
    actions: { flexDirection: 'row', gap: 10, alignSelf: 'stretch' },
    action: { flex: 1 },
  });
