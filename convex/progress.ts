import { ConvexError, v } from "convex/values";

import { mutation } from "./_generated/server";
import { requirePair, requireUser } from "./lib/auth";
import { awardBadges } from "./lib/badges";
import { isDateKey, weekdayOf } from "./lib/dates";
import { syncDuoBonus } from "./lib/duoBonus";
import { nextStreak } from "./lib/streak";

// Günlük ilerleme: bir hedefin sayacını güncelleme, puan, seri ve DUO bonusu.

export const setCount = mutation({
  args: { token: v.string(), goalId: v.id("goals"), date: v.string(), count: v.number() },
  handler: async (ctx, { token, goalId, date, count }) => {
    if (!isDateKey(date)) throw new ConvexError("Geçersiz tarih.");
    const user = await requireUser(ctx, token);
    const pair = await requirePair(ctx, user);
    const goal = await ctx.db.get(goalId);
    if (!goal || goal.pairId !== pair._id) throw new ConvexError("Hedef bulunamadı.");
    if (!goal.days.includes(weekdayOf(date))) throw new ConvexError("Bu hedef bugün aktif değil.");

    const safeCount = Math.max(0, Math.min(goal.target, Math.round(count)));
    const completed = safeCount >= goal.target;

    // Kayıt varsa güncellenir, yoksa oluşturulur
    const existing = await ctx.db
      .query("logs")
      .withIndex("by_user_goal_date", (q) => q.eq("userId", user._id).eq("goalId", goalId).eq("date", date))
      .unique();
    const wasCompleted = existing?.completed ?? false;
    const points = existing?.points ?? goal.points;
    const log = { count: safeCount, target: goal.target, completed, goalTitle: goal.title, points };

    if (existing) await ctx.db.patch(existing._id, log);
    else await ctx.db.insert("logs", { ...log, pairId: pair._id, goalId, userId: user._id, date });

    // Puan ve kişisel seri
    if (completed && !wasCompleted) {
      const streak = nextStreak({ current: user.currentStreak, longest: user.longestStreak, lastDate: user.lastActiveDate }, date);
      await ctx.db.patch(user._id, {
        totalPoints: user.totalPoints + points,
        currentStreak: streak.current,
        longestStreak: streak.longest,
        lastActiveDate: streak.lastDate,
      });
    } else if (!completed && wasCompleted) {
      await ctx.db.patch(user._id, { totalPoints: user.totalPoints - points });
    }

    const duoBonus = await syncDuoBonus(ctx, pair, date);

    // Rozet kontrolü (bonus kazanıldıysa partner de rozet kazanmış olabilir)
    const newBadges = await awardBadges(ctx, user._id);
    if (duoBonus === "awarded") {
      for (const memberId of pair.members) {
        if (memberId !== user._id) await awardBadges(ctx, memberId);
      }
    }

    return { justCompleted: completed && !wasCompleted, points, duoBonus, newBadges };
  },
});
