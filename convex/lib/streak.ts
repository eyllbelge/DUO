import { addDaysToKey } from "./dates";

// Seri (streak) kuralı: art arda gelen aktif günler.
// Hem kişisel seri hem de ortak (DUO) seri için aynı fonksiyon kullanılır.
export type StreakState = {
  current: number;
  longest: number;
  lastDate?: string;
};

// `today` günü aktif geçtiğinde serinin yeni hâlini hesaplar.
export function nextStreak(state: StreakState, today: string): StreakState {
  if (state.lastDate === today) return state;
  const continues = state.lastDate === addDaysToKey(today, -1);
  const current = continues ? state.current + 1 : 1;
  return { current, longest: Math.max(state.longest, current), lastDate: today };
}

// Ekranda gösterilecek seri: son aktif gün dünden eskiyse seri bozulmuştur.
export function visibleStreak(current: number, lastDate: string | undefined, today: string): number {
  if (!lastDate) return 0;
  const alive = lastDate === today || lastDate === addDaysToKey(today, -1);
  return alive ? current : 0;
}
