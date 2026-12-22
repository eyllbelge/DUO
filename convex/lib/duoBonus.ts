import type { Doc } from "../_generated/dataModel";
import type { MutationCtx } from "../_generated/server";
import { weekdayOf } from "./dates";
import { DUO_BONUS } from "./rules";
import { nextStreak } from "./streak";

// DUO bonusu: iki partner de o günün tüm aktif hedeflerini bitirdiyse her birine bonus puan verilir.
// Durum değişirse (biri tamamlamayı geri alırsa, yeni hedef eklenirse ya da hedef silinirse)
// bonus yeniden hesaplanır ve gerekirse geri alınır.
export async function syncDuoBonus(ctx: MutationCtx, pair: Doc<"pairs">, date: string): Promise<"awarded" | "revoked" | null> {
  const weekday = weekdayOf(date);
  const goals = await ctx.db
    .query("goals")
    .withIndex("by_pair", (q) => q.eq("pairId", pair._id))
    .collect();
  const activeGoals = goals.filter((g) => g.days.includes(weekday));
  const logs = await ctx.db
    .query("logs")
    .withIndex("by_pair_date", (q) => q.eq("pairId", pair._id).eq("date", date))
    .collect();

  const bothDone =
    activeGoals.length > 0 &&
    pair.members.every((memberId) =>
      activeGoals.every((goal) => logs.some((l) => l.userId === memberId && l.goalId === goal._id && l.completed)),
    );

  const existing = await ctx.db
    .query("duoDays")
    .withIndex("by_pair_date", (q) => q.eq("pairId", pair._id).eq("date", date))
    .unique();

  if (bothDone && !existing) {
    await ctx.db.insert("duoDays", { pairId: pair._id, date, bonus: DUO_BONUS });
    for (const memberId of pair.members) {
      const member = await ctx.db.get(memberId);
      if (member) await ctx.db.patch(memberId, { totalPoints: member.totalPoints + DUO_BONUS });
    }
    const streak = nextStreak({ current: pair.duoStreak, longest: pair.duoLongestStreak, lastDate: pair.lastDuoDate }, date);
    await ctx.db.patch(pair._id, { duoStreak: streak.current, duoLongestStreak: streak.longest, lastDuoDate: streak.lastDate });
    return "awarded";
  }

  if (!bothDone && existing) {
    await ctx.db.delete(existing._id);
    for (const memberId of pair.members) {
      const member = await ctx.db.get(memberId);
      if (member) await ctx.db.patch(memberId, { totalPoints: member.totalPoints - existing.bonus });
    }
    return "revoked";
  }
  return null;
}
