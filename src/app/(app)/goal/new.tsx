import { useMutation } from 'convex/react';
import { router } from 'expo-router';

import { api } from '@convex/_generated/api';
import GoalForm from '@/components/goals/GoalForm';
import { Screen, ScreenHeader } from '@/components/ui';
import { useDuo } from '@/context/DuoContext';
import { useToast } from '@/context/ToastContext';
import useAsyncAction from '@/hooks/useAsyncAction';
import type { GoalInput } from '@/types';

export default function NewGoalScreen() {
  const { token, today } = useDuo();
  const toast = useToast();
  const createGoal = useMutation(api.goals.create);
  const [run, saving] = useAsyncAction('Hedef eklenemedi');

  const handleSubmit = async (goal: GoalInput) => {
    const id = await run(() => createGoal({ token, today, ...goal }));
    if (id) {
      toast.show({ title: 'Hedef eklendi', message: `"${goal.title.trim()}" ikinizin listesinde.` });
      router.back();
    }
  };

  return (
    <Screen scroll keyboard edges={['top', 'bottom']}>
      <ScreenHeader title="Yeni hedef" />
      <GoalForm submitTitle="Hedefi ekle" submitting={saving} onSubmit={handleSubmit} />
    </Screen>
  );
}
