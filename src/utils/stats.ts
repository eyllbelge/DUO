import type { DuoDay, Goal, Log } from '@/types';
import { lastNDays, todayKey, weekdayOf, weekStartKey } from './date';

// Hedef kayıtlarından (logs) istatistik üreten saf fonksiyonlar.
// "Saf" oldukları için (aynı girdi → aynı çıktı) kolayca test edilebilirler.

type UserId = string | undefined;

// Hedef o gün aktif mi? (ör. sadece Pzt-Çar-Cum)
export function isActiveOn(goal: Goal, date: string): boolean {
  return goal.days.includes(weekdayOf(date));
}

export function activeGoals(goals: Goal[], date: string): Goal[] {
  return goals.filter((g) => isActiveOn(g, date));
}

// goalId → log eşlemesi (bir kullanıcı, bir gün)
export function logMap(logs: Log[], userId: UserId, date: string): Record<string, Log> {
  const map: Record<string, Log> = {};
  logs.forEach((l) => {
    if (l.userId === userId && l.date === date) map[l.goalId] = l;
  });
  return map;
}

// Günün aktif hedeflerinden kaç tanesi tamamlandı
export function dayDoneCount(goals: Goal[], logs: Log[], userId: UserId, date: string = todayKey()): number {
  const map = logMap(logs, userId, date);
  return activeGoals(goals, date).filter((g) => map[g._id]?.completed).length;
}

// Günlük tamamlanma oranı (0–1)
export function dayProgress(goals: Goal[], logs: Log[], userId: UserId, date: string = todayKey()): number {
  const total = activeGoals(goals, date).length;
  return total === 0 ? 0 : dayDoneCount(goals, logs, userId, date) / total;
}

export function pointsBetween(logs: Log[], userId: UserId, fromKey: string, toKey: string = todayKey()): number {
  return logs
    .filter((l) => l.userId === userId && l.completed && l.date >= fromKey && l.date <= toKey)
    .reduce((sum, l) => sum + l.points, 0);
}

// Haftalık rekabet puanı (Pazartesiden bugüne, hedeflerden kazanılan puanlar)
export function weekPoints(logs: Log[], userId: UserId, today: string = todayKey()): number {
  return pointsBetween(logs, userId, weekStartKey(today), today);
}

// Son N günün günlük puanları: [{ date, mine, partner, duo }]
export function dailySeries(logs: Log[], duoDays: DuoDay[], myId: UserId, partnerId: UserId, days = 7, today: string = todayKey()) {
  return lastNDays(days, today).map((date) => ({
    date,
    mine: pointsBetween(logs, myId, date, date),
    partner: pointsBetween(logs, partnerId, date, date),
    duo: duoDays.some((d) => d.date === date),
  }));
}

// Son N günde her hedefin kaç kez tamamlandığı / kaç gün aktif olduğu
export function goalCompletionCounts(goals: Goal[], logs: Log[], userId: UserId, days = 7, today: string = todayKey()) {
  const range = lastNDays(days, today);
  return goals.map((goal) => ({
    goal,
    count: range.filter((date) => isActiveOn(goal, date) && logs.some((l) => l.userId === userId && l.goalId === goal._id && l.date === date && l.completed)).length,
    activeDays: range.filter((date) => isActiveOn(goal, date)).length,
  }));
}

// Geçmiş listesi: son N günde (bugün hariç) tamamlanan hedefler
export function history(logs: Log[], duoDays: DuoDay[], userId: UserId, days = 14, today: string = todayKey()) {
  return lastNDays(days, today)
    .slice(0, -1)
    .reverse()
    .map((date) => {
      const done = logs.filter((l) => l.userId === userId && l.date === date && l.completed);
      const duo = duoDays.find((d) => d.date === date);
      return {
        date,
        titles: done.map((l) => l.goalTitle),
        points: done.reduce((s, l) => s + l.points, 0) + (duo?.bonus ?? 0),
        duo: Boolean(duo),
      };
    })
    .filter((day) => day.titles.length > 0);
}
