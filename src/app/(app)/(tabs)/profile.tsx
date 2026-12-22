import { useMutation } from 'convex/react';
import { useState, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { api } from '@convex/_generated/api';
import InviteCodeCard from '@/components/duo/InviteCodeCard';
import ReminderCard from '@/components/duo/ReminderCard';
import SectionHeader from '@/components/duo/SectionHeader';
import ThemeCard from '@/components/duo/ThemeCard';
import { TAB_BAR_HEIGHT } from '@/components/duo/TabBar';
import Mascot from '@/components/mascot/Mascot';
import MascotPicker from '@/components/mascot/MascotPicker';
import { AppText, Button, Card, ConfirmDialog, Screen, TextField } from '@/components/ui';
import { getMascot } from '@/constants/mascots';
import { useSession } from '@/context/AuthContext';
import { useDuo } from '@/context/DuoContext';
import { useTheme } from '@/context/ThemeContext';
import { useToast } from '@/context/ToastContext';
import useAsyncAction from '@/hooks/useAsyncAction';
import { type Palette } from '@/theme';
import { formatFullDate } from '@/utils/date';
import { validateName } from '@/utils/validation';

// Profil: ad ve maskot düzenleme, hatırlatma, davet kodu, partnerlikten ayrılma ve çıkış
export default function ProfileScreen() {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { signOut } = useSession();
  const { token, me, partner, pair } = useDuo();
  const toast = useToast();
  const updateProfile = useMutation(api.users.updateProfile);
  const leavePair = useMutation(api.pairs.leave);

  const [name, setName] = useState(me.name);
  const [nameError, setNameError] = useState<string | null>(null);
  const [dialog, setDialog] = useState<'leave' | 'logout' | null>(null);
  const [runSave, saving] = useAsyncAction('Profil kaydedilemedi');
  const [runLeave, leaving] = useAsyncAction('Ayrılma başarısız');

  const saveName = async () => {
    const error = validateName(name);
    setNameError(error);
    if (error) return;
    const ok = await runSave(() => updateProfile({ token, name }));
    if (ok !== undefined) toast.show({ title: 'Adın güncellendi' });
  };

  const changeMascot = (mascot: string) => runSave(() => updateProfile({ token, mascot }));

  // Ayrılınca kök yerleşim kullanıcıyı otomatik olarak eşleşme ekranına götürür
  const confirmLeave = () => runLeave(() => leavePair({ token }));

  return (
    <Screen scroll keyboard bottomInset={TAB_BAR_HEIGHT + 40}>
      <View style={styles.hero}>
        <View style={styles.avatar}>
          <Mascot mascotKey={me.mascot} size={104} mood="happy" />
        </View>
        <AppText variant="title">{me.name}</AppText>
        <AppText variant="caption" color={colors.textMuted}>
          {me.email} · {getMascot(me.mascot).name}
        </AppText>
      </View>

      <SectionHeader title="Maskotun" />
      <Card>
        <MascotPicker value={me.mascot} onChange={changeMascot} size={42} />
      </Card>

      <SectionHeader title="Adın" />
      <Card style={styles.nameCard}>
        <TextField value={name} onChangeText={setName} error={nameError} maxLength={24} muted style={styles.nameField} accessibilityLabel="Adın" />
        <Button title="Kaydet" onPress={saveName} loading={saving} disabled={name.trim() === me.name} />
      </Card>

      <SectionHeader title="Görünüm" />
      <ThemeCard />

      <SectionHeader title="Hatırlatma" />
      <ReminderCard />

      <SectionHeader title="Partnerin" />
      <Card style={styles.partnerCard}>
        <Mascot mascotKey={partner.mascot} size={48} />
        <View style={styles.partnerText}>
          <AppText variant="subheading">{partner.name}</AppText>
          <AppText variant="caption" color={colors.textMuted}>
            {formatFullDate(pair._creationTime)} tarihinden beri birlikte
          </AppText>
        </View>
      </Card>
      <Button title="Partnerlikten ayrıl" icon="heart-dislike-outline" variant="danger" onPress={() => setDialog('leave')} style={styles.gap} />

      <SectionHeader title="Davet kodun" />
      <InviteCodeCard code={me.inviteCode} compact />

      <Button title="Çıkış yap" icon="log-out-outline" variant="secondary" onPress={() => setDialog('logout')} style={styles.logout} />
      <AppText variant="caption" color={colors.textSoft} align="center" style={styles.version}>
        DUO v2.0 · Together, Better
      </AppText>

      <ConfirmDialog
        visible={dialog === 'leave'}
        title="Partnerlikten ayrıl?"
        message={`${partner.name} ile eşleşmeniz sona erecek ve ortak hedefleriniz kapanacak. Bu işlem geri alınamaz.`}
        confirmTitle="Ayrıl"
        destructive
        loading={leaving}
        onConfirm={confirmLeave}
        onCancel={() => setDialog(null)}
      />
      <ConfirmDialog
        visible={dialog === 'logout'}
        title="Çıkış yapılsın mı?"
        message="Tekrar giriş yaptığında verilerin seni bekliyor olacak."
        confirmTitle="Çıkış yap"
        onConfirm={() => {
          setDialog(null);
          signOut();
        }}
        onCancel={() => setDialog(null)}
      />
    </Screen>
  );
}

const makeStyles = (colors: Palette) =>
  StyleSheet.create({
    hero: { alignItems: 'center', gap: 2, marginTop: 20 },
    avatar: {
      width: 136,
      height: 136,
      borderRadius: 68,
      backgroundColor: colors.surface,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 10,
    },
    nameCard: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, padding: 10 },
    nameField: { flex: 1 },
    partnerCard: { flexDirection: 'row', alignItems: 'center', gap: 14 },
    partnerText: { flex: 1 },
    gap: { marginTop: 10 },
    logout: { marginTop: 28 },
    version: { marginTop: 14 },
  });
