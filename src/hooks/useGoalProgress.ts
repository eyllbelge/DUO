import { useMutation } from 'convex/react';
import { useCallback, useState } from 'react';

import { api } from '@convex/_generated/api';
import { DUO_BONUS } from '@convex/lib/rules';
import { useDuo } from '@/context/DuoContext';
import { useToast } from '@/context/ToastContext';
import type { Goal } from '@/types';
import { getErrorMessage } from '@/utils/errors';
import { successFeedback, tapFeedback } from '@/utils/haptics';
import useBadgeToast from './useBadgeToast';

// Hedef sayaçlarını güncelleyen hook. Aynı hedefe art arda basılırsa istekler çakışmasın diye
// işlem süren hedefler `busyIds` içinde tutulur.
export default function useGoalProgress() {
  const { token, today } = useDuo();
  const toast = useToast();
  const showBadge = useBadgeToast();
  const setCount = useMutation(api.progress.setCount);
  const [busyIds, setBusyIds] = useState<Record<string, boolean>>({});

  const changeCount = useCallback(
    async (goal: Goal, count: number) => {
      setBusyIds((ids) => ({ ...ids, [goal._id]: true }));
      tapFeedback();
      try {
        const result = await setCount({ token, goalId: goal._id, date: today, count });
        if (result.duoBonus === 'awarded') {
          successFeedback();
          toast.show({ title: `DUO bonusu! +${DUO_BONUS} puan 🎉`, message: 'İkiniz de bugünün tüm hedeflerini bitirdiniz.', type: 'success' });
        } else if (result.justCompleted) {
          successFeedback();
          toast.show({ title: `+${result.points} puan!`, message: `"${goal.title}" tamamlandı.`, duration: 2200 });
        }
        showBadge(result.newBadges);
      } catch (error) {
        toast.show({ title: 'Kaydedilemedi', message: getErrorMessage(error), type: 'error' });
      } finally {
        setBusyIds((ids) => ({ ...ids, [goal._id]: false }));
      }
    },
    [token, today, setCount, toast, showBadge],
  );

  return { changeCount, busyIds };
}
