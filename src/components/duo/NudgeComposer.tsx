import { useMutation } from 'convex/react';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { api } from '@convex/_generated/api';
import { AppText, Button, Card, Chip } from '@/components/ui';
import { NUDGE_MESSAGES } from '@/constants/nudges';
import { useDuo } from '@/context/DuoContext';
import { useTheme } from '@/context/ThemeContext';
import { useToast } from '@/context/ToastContext';
import useAsyncAction from '@/hooks/useAsyncAction';
import useBadgeToast from '@/hooks/useBadgeToast';

// Partnere hazır bir motivasyon mesajı gönderme ("dürtme") kartı.
// Arka arkaya gönderimi sunucu engeller (30 saniye bekleme).
export default function NudgeComposer() {
  const { colors } = useTheme();
  const { token, partner } = useDuo();
  const toast = useToast();
  const showBadge = useBadgeToast();
  const sendNudge = useMutation(api.nudges.send);
  const [message, setMessage] = useState(NUDGE_MESSAGES[0]);
  const [run, sending] = useAsyncAction('Dürtme gönderilemedi');

  const handleSend = async () => {
    const result = await run(() => sendNudge({ token, message }));
    if (result) {
      toast.show({ title: `${partner.name} dürtüldü 👋`, message });
      showBadge(result.newBadges);
    }
  };

  return (
    <Card style={styles.card}>
      <AppText variant="subheading">Partnerini motive et</AppText>
      <AppText variant="caption" color={colors.textMuted}>
        Bir mesaj seç, partnerinin ekranında anında görünsün.
      </AppText>
      <View style={styles.chips}>
        {NUDGE_MESSAGES.map((text) => (
          <Chip key={text} label={text} selected={text === message} onPress={() => setMessage(text)} />
        ))}
      </View>
      <Button title="Dürt" icon="hand-left" onPress={handleSend} loading={sending} />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: 6 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginVertical: 10 },
});
