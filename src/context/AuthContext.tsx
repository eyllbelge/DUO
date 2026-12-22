import AsyncStorage from '@react-native-async-storage/async-storage';
import { useMutation, useQuery } from 'convex/react';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { api } from '@convex/_generated/api';
import type { Me } from '@/types';

// Oturum yönetimi: giriş yapınca sunucudan gelen anahtar (token) cihazda saklanır ve
// her istekte sunucuya gönderilir. Kullanıcı bilgisi `auth.me` sorgusuyla canlı olarak alınır.

const TOKEN_KEY = 'duo:session-token';

type AuthValue = {
  token: string | null;
  user: Me | null; // null: giriş yapılmamış
  isLoading: boolean;
  signIn: (token: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  // undefined: cihazdan henüz okunmadı, null: kayıtlı oturum yok
  const [token, setToken] = useState<string | null | undefined>(undefined);
  const logoutMutation = useMutation(api.auth.logout);

  useEffect(() => {
    AsyncStorage.getItem(TOKEN_KEY)
      .then((saved) => setToken(saved))
      .catch(() => setToken(null));
  }, []);

  // Token yoksa sorgu hiç çalıştırılmaz ("skip")
  const me = useQuery(api.auth.me, token ? { token } : 'skip');

  // Sunucu oturumu tanımıyorsa (ör. süresi dolmuş) cihazdaki anahtar silinir;
  // aşağıda `user` null olacağı için kullanıcı giriş ekranına yönlendirilir.
  useEffect(() => {
    if (token && me === null) AsyncStorage.removeItem(TOKEN_KEY).catch(() => {});
  }, [token, me]);

  const signIn = useCallback(async (newToken: string) => {
    await AsyncStorage.setItem(TOKEN_KEY, newToken);
    setToken(newToken);
  }, []);

  const signOut = useCallback(async () => {
    if (token) await logoutMutation({ token }).catch(() => {});
    await AsyncStorage.removeItem(TOKEN_KEY);
    setToken(null);
  }, [token, logoutMutation]);

  const value = useMemo<AuthValue>(
    () => ({
      token: token ?? null,
      user: token && me ? me : null,
      isLoading: token === undefined || (Boolean(token) && me === undefined),
      signIn,
      signOut,
    }),
    [token, me, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth, AuthProvider içinde kullanılmalı.');
  return context;
}

// Giriş yapılmış ekranlarda kullanılır: token ve kullanıcının var olduğu garanti edilir.
export function useSession(): { token: string; user: Me; signOut: () => Promise<void> } {
  const { token, user, signOut } = useAuth();
  if (!token || !user) throw new Error('Bu ekran yalnızca giriş yapılmışken açılabilir.');
  return { token, user, signOut };
}
