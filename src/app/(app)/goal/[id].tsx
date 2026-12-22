import { useMutation } from 'convex/react';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet } from 'react-native';

import { api } from '@convex/_generated/api';
import GoalForm from '@/components/goals/GoalForm';
import { AppText, ConfirmDialog, EmptyState, IconButton, Screen, ScreenHeader } from '@/components/ui';
import { useDuo } from '@/context/DuoContext';
import { useTheme } from '@/context/ThemeContext';
import { useToast } from '@/context/ToastContext';
import useAsyncAction from '@/hooks/useAsyncAction';
import type { GoalInput } from '@/types';

// Hedef düzenleme ve silme
export default function EditGoalScreen() {
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { token, today, goals, me, partner } = useDuo();
  const toast = useToast();
  const updateGoal = useMutation(api.goals.update);
  const removeGoal = useMutation(api.goals.remove);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [runSave, saving] = useAsyncAction('Hedef kaydedilemedi');
  const [runRemove, removing] = useAsyncAction('Hedef silinemedi');

  const goal = goals.find((g) => g._id === id);

  if (!goal) {
    // Silme sırasında liste anında güncellendiği için "bulunamadı" yazısı gösterilmez
    if (removing) return null;
    return (
      <Screen>
        <ScreenHeader title="Hedef" />
        <EmptyState title="Bu hedef bulunamadı" message="Partnerin tarafından silinmiş olabilir." />
      </Screen>
    );
  }

  const handleSubmit = async (changes: GoalInput) => {
    const ok = await runSave(() => updateGoal({ token, today, goalId: goal._id, ...changes }));
    if (ok !== undefined) {
      toast.show({ title: 'Hedef güncellendi' });
      router.back();
    }
  };

  const handleDelete = async () => {
    const ok = await runRemove(() => removeGoal({ token, today, goalId: goal._id }));
    if (ok !== undefined) {
      setConfirmVisible(false);
      toast.show({ title: 'Hedef silindi', type: 'info' });
      router.back();
    }
  };

  const creator = goal.createdBy === me._id ? 'Sen' : partner.name;

  return (
    <Screen scroll keyboard edges={['top', 'bottom']}>
      <ScreenHeader title="Hedefi düzenle" right={<IconButton icon="trash-outline" color={colors.danger} onPress={() => setConfirmVisible(true)} label="Hedefi sil" />} />
      <AppText variant="caption" color={colors.textMuted} style={styles.creator}>
        Oluşturan: {creator}
      </AppText>
      <GoalForm
        initialGoal={{ title: goal.title, category: goal.category, target: goal.target, unit: goal.unit, points: goal.points, days: goal.days }}
        submitTitle="Değişiklikleri kaydet"
        submitting={saving}
        onSubmit={handleSubmit}
      />
      <ConfirmDialog
        visible={confirmVisible}
        title="Hedef silinsin mi?"
        message={`"${goal.title}" ikinizin listesinden kaldırılacak. Geçmiş puanlarınız korunur.`}
        confirmTitle="Sil"
        destructive
        loading={removing}
        onConfirm={handleDelete}
        onCancel={() => setConfirmVisible(false)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  creator: { marginBottom: 12, marginLeft: 4 },
});
