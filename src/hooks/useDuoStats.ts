import { useMemo } from 'react';

import { visibleStreak } from '@convex/lib/streak';
import { useDuo } from '@/context/DuoContext';
import { activeGoals, dayDoneCount, dayProgress, logMap, weekPoints } from '@/utils/stats';

// Bugün ve bu haftaya ait, birden fazla ekranda kullanılan hesaplanmış değerler
export default function useDuoStats() {
  const { me, partner, pair, goals, logs, duoDays, today } = useDuo();

  return useMemo(() => {
    const todayGoals = activeGoals(goals, today);
    return {
      todayGoals,
      restingGoals: goals.length - todayGoals.length,
      myLogs: logMap(logs, me._id, today),
      partnerLogs: logMap(logs, partner._id, today),
      myProgress: dayProgress(goals, logs, me._id, today),
      partnerProgress: dayProgress(goals, logs, partner._id, today),
      myDoneCount: dayDoneCount(goals, logs, me._id, today),
      partnerDoneCount: dayDoneCount(goals, logs, partner._id, today),
      myWeekPoints: weekPoints(logs, me._id, today),
      partnerWeekPoints: weekPoints(logs, partner._id, today),
      myStreak: visibleStreak(me.currentStreak, me.lastActiveDate, today),
      partnerStreak: visibleStreak(partner.currentStreak, partner.lastActiveDate, today),
      duoStreak: visibleStreak(pair.duoStreak, pair.lastDuoDate, today),
      duoBonusToday: duoDays.some((d) => d.date === today),
    };
  }, [me, partner, pair, goals, logs, duoDays, today]);
}
