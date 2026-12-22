import { useMutation } from 'convex/react';
import { router } from 'expo-router';
import { useState, useMemo } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';

import { api } from '@convex/_generated/api';
import Appear from '@/components/auth/Appear';
import AuthHeader from '@/components/auth/AuthHeader';
import MascotPicker from '@/components/mascot/MascotPicker';
import { AppText, Button, TextField } from '@/components/ui';
import { DEFAULT_MASCOT } from '@/constants/mascots';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import useAsyncAction from '@/hooks/useAsyncAction';
import { type Palette } from '@/theme';
import { validateEmail, validateName, validatePassword } from '@/utils/validation';

type Form = { name: string; email: string; password: string; mascot: string };
type Errors = Partial<Record<keyof Form, string | null>>;

export default function RegisterScreen() {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { signIn } = useAuth();
  const register = useMutation(api.auth.register);
  const [form, setForm] = useState<Form>({ name: '', email: '', password: '', mascot: DEFAULT_MASCOT });
  const [errors, setErrors] = useState<Errors>({});
  const [run, loading] = useAsyncAction('Kayıt olunamadı');

  const setField = (key: keyof Form) => (value: string) => setForm((f) => ({ ...f, [key]: value }));

  const handleRegister = async () => {
    const next = { name: validateName(form.name), email: validateEmail(form.email), password: validatePassword(form.password) };
    setErrors(next);
    if (next.name || next.email || next.password) return;
    const result = await run(() => register(form));
    if (result) await signIn(result.token);
  };

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <AuthHeader subtitle="Önce kendini tanıt, sonra partnerini davet et." mascots={['nane', 'mavi']} />

        <View style={styles.form}>
          <Appear delay={150}>
            <AppText variant="title">Hesap oluştur</AppText>
          </Appear>
          <Appear delay={210}>
            <TextField label="Adın" icon="person-outline" value={form.name} onChangeText={setField('name')} placeholder="Eylül" autoComplete="name" error={errors.name} maxLength={24} />
          </Appear>
          <Appear delay={270}>
            <TextField
              label="E-posta"
              icon="mail-outline"
              value={form.email}
              onChangeText={setField('email')}
              placeholder="ornek@mail.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              error={errors.email}
            />
          </Appear>
          <Appear delay={330}>
            <TextField
              label="Şifre"
              icon="lock-closed-outline"
              value={form.password}
              onChangeText={setField('password')}
              placeholder="En az 6 karakter"
              secure
              autoComplete="new-password"
              error={errors.password}
            />
          </Appear>
          <Appear delay={390}>
            <AppText variant="label" color={colors.textMuted} style={styles.label}>
              KARAKTERİNİ SEÇ
            </AppText>
            <MascotPicker value={form.mascot} onChange={setField('mascot')} />
          </Appear>
          <Appear delay={450}>
            <Button title="Hesap oluştur" glow onPress={handleRegister} loading={loading} style={styles.submit} />
          </Appear>
          <Appear delay={510} style={styles.footer}>
            <AppText variant="body" color={colors.textMuted}>
              Zaten hesabın var mı?
            </AppText>
            <Button title="Giriş yap" variant="link" compact onPress={() => router.replace('/login')} />
          </Appear>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const makeStyles = (colors: Palette) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.background },
    scroll: { paddingBottom: 40 },
    form: { paddingHorizontal: 20, paddingTop: 22, gap: 14 },
    label: { marginBottom: 8, marginLeft: 4 },
    submit: { marginTop: 6 },
    footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  });
