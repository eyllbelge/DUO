import { Ionicons } from '@expo/vector-icons';
import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Mascot from '@/components/mascot/Mascot';
import AppText from '@/components/ui/AppText';
import { useTheme } from '@/context/ThemeContext';
import { radius, shadow, type Palette } from '@/theme';

// Ekranın üstünden kayarak gelen kısa bildirimler (başarı, hata, dürtme, rozet)
type ToastType = 'success' | 'error' | 'info' | 'nudge' | 'badge';
type Toast = { title: string; message?: string; type?: ToastType; duration?: number };

const ToastContext = createContext<{ show: (toast: Toast) => void } | null>(null);

const ICONS = { success: 'checkmark-circle', error: 'alert-circle', info: 'information-circle', badge: 'ribbon' } as const;

export function ToastProvider({ children }: { children: ReactNode }) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const insets = useSafeAreaInsets();
  const [toast, setToast] = useState<Toast | null>(null);
  const [translateY] = useState(() => new Animated.Value(-160));
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hide = useCallback(() => {
    Animated.timing(translateY, { toValue: -160, duration: 220, useNativeDriver: true }).start(() => setToast(null));
  }, [translateY]);

  const show = useCallback(
    ({ type = 'success', duration = 3200, ...rest }: Toast) => {
      if (timer.current) clearTimeout(timer.current);
      setToast({ type, ...rest });
      Animated.spring(translateY, { toValue: 0, useNativeDriver: true, bounciness: 6 }).start();
      timer.current = setTimeout(hide, duration);
    },
    [translateY, hide],
  );

  const value = useMemo(() => ({ show }), [show]);
  const type = toast?.type ?? 'success';

  return (
    <ToastContext.Provider value={value}>
      {children}
      {toast ? (
        <Animated.View style={[styles.wrap, { top: insets.top + 8, transform: [{ translateY }] }]}>
          <Pressable onPress={hide} style={styles.toast} accessibilityRole="alert">
            {type === 'nudge' ? (
              <Mascot mascotKey="alev" size={36} />
            ) : (
              <Ionicons name={ICONS[type]} size={26} color={{ success: colors.success, error: colors.danger, info: colors.blue, badge: colors.yellow }[type]} />
            )}
            <View style={styles.texts}>
              <AppText variant="bodyStrong" color={colors.onInk}>
                {toast.title}
              </AppText>
              {toast.message ? (
                <AppText variant="caption" color={colors.textSoft}>
                  {toast.message}
                </AppText>
              ) : null}
            </View>
          </Pressable>
        </Animated.View>
      ) : null}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast, ToastProvider içinde kullanılmalı.');
  return context;
}

const makeStyles = (colors: Palette) =>
  StyleSheet.create({
    wrap: { position: 'absolute', left: 16, right: 16, zIndex: 100 },
    toast: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      backgroundColor: colors.ink,
      borderRadius: radius.lg,
      paddingVertical: 14,
      paddingHorizontal: 16,
      ...shadow,
    },
    texts: { flex: 1 },
  });
