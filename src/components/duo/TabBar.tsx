import { Ionicons } from '@expo/vector-icons';
import type { BottomTabBarProps } from 'expo-router/tabs';
import { type ComponentProps, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';
import { radius, shadow, type Palette } from '@/theme';
import { tapFeedback } from '@/utils/haptics';

type IconName = ComponentProps<typeof Ionicons>['name'];

// Her sekmenin ikonu: [boş, dolu]
const ICONS: Record<string, [IconName, IconName]> = {
  index: ['today-outline', 'today'],
  partner: ['people-outline', 'people'],
  stats: ['stats-chart-outline', 'stats-chart'],
  profile: ['person-outline', 'person'],
};

export const TAB_BAR_HEIGHT = 68;

// Alt menü: beyaz, yüzen bir bar; seçili sekme tasarımdaki siyah hap butonla gösterilir.
// Expo Router 58'de özel sekme çubuğuna `navigateToTab` fonksiyonu verilir; geçişler onunla yapılır.
export default function TabBar({ state, descriptors, navigateToTab }: BottomTabBarProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.wrap, { paddingBottom: Math.max(insets.bottom, 12) }]} pointerEvents="box-none">
      <View style={styles.bar}>
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          const options = descriptors[route.key]?.options ?? {};
          const [outline, filled] = ICONS[route.name] ?? ['ellipse-outline', 'ellipse'];

          const onPress = () => {
            if (focused) return;
            tapFeedback();
            navigateToTab(route.key);
          };

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              accessibilityRole="tab"
              accessibilityState={{ selected: focused }}
              accessibilityLabel={options.title}
              style={[styles.item, focused && styles.itemActive]}
            >
              <View>
                <Ionicons name={focused ? filled : outline} size={21} color={focused ? colors.onInk : colors.textMuted} />
                {options.tabBarBadge ? <View style={styles.badge} /> : null}
              </View>
              {focused ? (
                <AppText variant="label" color={colors.onInk}>
                  {options.title}
                </AppText>
              ) : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const makeStyles = (colors: Palette) =>
  StyleSheet.create({
    wrap: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 20 },
    bar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: TAB_BAR_HEIGHT,
      backgroundColor: colors.surface,
      borderRadius: radius.pill,
      paddingHorizontal: 8,
      ...shadow,
    },
    item: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      height: 50,
      minWidth: 50,
      paddingHorizontal: 14,
      borderRadius: radius.pill,
    },
    itemActive: { backgroundColor: colors.ink, paddingHorizontal: 16 },
    badge: {
      position: 'absolute',
      top: -2,
      right: -4,
      width: 9,
      height: 9,
      borderRadius: 5,
      backgroundColor: colors.danger,
      borderWidth: 1.5,
      borderColor: colors.surface,
    },
  });
