import { Tabs } from 'expo-router';

import TabBar from '@/components/duo/TabBar';
import { useDuo } from '@/context/DuoContext';

// Alt menülü ana sekmeler
export default function TabsLayout() {
  const { nudges } = useDuo();
  const unread = nudges.filter((n) => !n.read).length;

  return (
    <Tabs tabBar={(props) => <TabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: 'Bugün' }} />
      <Tabs.Screen name="partner" options={{ title: 'Partner', tabBarBadge: unread || undefined }} />
      <Tabs.Screen name="stats" options={{ title: 'İstatistik' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profil' }} />
    </Tabs>
  );
}
