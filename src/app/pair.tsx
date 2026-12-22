import { useMutation } from 'convex/react';
import { useState, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { api } from '@convex/_generated/api';
import InviteCodeCard from '@/components/duo/InviteCodeCard';
import FloatingMascot from '@/components/mascot/FloatingMascot';
import { AppText, Button, Screen, TextField } from '@/components/ui';
import { useSession } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { useToast } from '@/context/ToastContext';
import useAsyncAction from '@/hooks/useAsyncAction';
import { type Palette } from '@/theme';
import { INVITE_CODE_LENGTH, normalizeInviteCode } from '@/utils/validation';

// Partner eşleşme ekranı: kendi kodunu paylaş ya da partnerinin kodunu gir.
// Partnerin senin kodunu girerse `auth.me` sorgusu anında güncellenir ve uygulama otomatik açılır.
export default function PairScreen() {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { token, user, signOut } = useSession();
  const toast = useToast();
  const pairWithCode = useMutation(api.pairs.pairWithCode);
  const [code, setCode] = useState('');
  const [run, loading] = useAsyncAction('Eşleşilemedi');

  const handlePair = async () => {
    if (code.length !== INVITE_CODE_LENGTH) return;
    const result = await run(() => pairWithCode({ token, code }));
    if (result) toast.show({ title: `${result.partnerName} ile eşleştiniz! 🎉`, message: 'Artık birlikte hedef koyabilirsiniz.' });
  };

  return (
    <Screen scroll keyboard>
      <View style={styles.hero}>
        <View style={styles.duo}>
          <FloatingMascot mascotKey={user.mascot} size={86} mood="happy" />
          <View style={styles.plus}>
            <AppText variant="heading" color={colors.textMuted}>
              +
            </AppText>
          </View>
          <View style={styles.placeholder}>
            <AppText variant="title" color={colors.textSoft}>
              ?
            </AppText>
          </View>
        </View>
        <AppText variant="title" align="center">
          Partnerini bul
        </AppText>
        <AppText variant="body" color={colors.textMuted} align="center" style={styles.subtitle}>
          Merhaba {user.name}! Kodunu arkadaşına gönder ya da onun kodunu aşağıya yaz.
        </AppText>
      </View>

      <InviteCodeCard code={user.inviteCode} />

      <View style={styles.divider}>
        <View style={styles.line} />
        <AppText variant="caption" color={colors.textMuted}>
          ya da
        </AppText>
        <View style={styles.line} />
      </View>

      <TextField
        label="Partnerinin kodu"
        icon="key-outline"
        value={code}
        onChangeText={(text) => setCode(normalizeInviteCode(text))}
        placeholder="Ör. K7M2QX"
        autoCapitalize="characters"
        autoCorrect={false}
        maxLength={INVITE_CODE_LENGTH}
        inputStyle={code ? styles.codeInput : null}
        onSubmitEditing={handlePair}
      />
      <Button title="Eşleş" icon="link" onPress={handlePair} loading={loading} disabled={code.length !== INVITE_CODE_LENGTH} style={styles.submit} />

      <AppText variant="caption" color={colors.textMuted} align="center" style={styles.note}>
        Partnerin senin kodunu girdiğinde otomatik olarak eşleşeceksiniz.
      </AppText>
      <Button title="Çıkış yap" variant="ghost" compact onPress={signOut} />
    </Screen>
  );
}

const makeStyles = (colors: Palette) =>
  StyleSheet.create({
    hero: { alignItems: 'center', gap: 6, marginTop: 24, marginBottom: 22 },
    duo: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 12 },
    plus: { width: 28, alignItems: 'center' },
    placeholder: {
      width: 82,
      height: 82,
      borderRadius: 41,
      borderWidth: 2,
      borderStyle: 'dashed',
      borderColor: colors.textSoft,
      alignItems: 'center',
      justifyContent: 'center',
    },
    subtitle: { maxWidth: 300 },
    divider: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 20 },
    line: { flex: 1, height: 1, backgroundColor: colors.border },
    codeInput: { letterSpacing: 4 },
    submit: { marginTop: 14 },
    note: { marginTop: 14 },
  });
