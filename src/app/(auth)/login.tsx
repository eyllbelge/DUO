import { useMutation } from 'convex/react';
import { router } from 'expo-router';
import { useState, useMemo } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';

import { api } from '@convex/_generated/api';
import Appear from '@/components/auth/Appear';
import AuthHeader from '@/components/auth/AuthHeader';
import { AppText, Button, TextField } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import useAsyncAction from '@/hooks/useAsyncAction';
import { type Palette } from '@/theme';
import { validateEmail, validatePassword } from '@/utils/validation';

export default function LoginScreen() {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const { signIn } = useAuth();
  const login = useMutation(api.auth.login);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string | null; password?: string | null }>({});
  const [run, loading] = useAsyncAction('Giriş yapılamadı');

  // Başarılı girişte yönlendirme kök yerleşimdeki korumalı rotalar tarafından otomatik yapılır.
  const handleLogin = async () => {
    const next = { email: validateEmail(email), password: validatePassword(password) };
    setErrors(next);
    if (next.email || next.password) return;
    const result = await run(() => login({ email, password }));
    if (result) await signIn(result.token);
  };

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <AuthHeader subtitle="Birlikte hedef koy, birlikte başar." mascots={['gunes', 'alev']} />

        <View style={styles.form}>
          <Appear delay={150}>
            <AppText variant="title">Tekrar hoş geldin</AppText>
          </Appear>
          <Appear delay={220}>
            <TextField
              label="E-posta"
              icon="mail-outline"
              value={email}
              onChangeText={setEmail}
              placeholder="ornek@mail.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              error={errors.email}
            />
          </Appear>
          <Appear delay={290}>
            <TextField
              label="Şifre"
              icon="lock-closed-outline"
              value={password}
              onChangeText={setPassword}
              placeholder="••••••"
              secure
              autoComplete="password"
              error={errors.password}
              onSubmitEditing={handleLogin}
            />
          </Appear>
          <Appear delay={360}>
            <Button title="Giriş yap" glow onPress={handleLogin} loading={loading} style={styles.submit} />
          </Appear>
          <Appear delay={430} style={styles.footer}>
            <AppText variant="body" color={colors.textMuted}>
              Hesabın yok mu?
            </AppText>
            <Button title="Kayıt ol" variant="link" compact onPress={() => router.replace('/register')} />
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
    submit: { marginTop: 6 },
    footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  });
