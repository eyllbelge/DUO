import { v } from "convex/values";

import { query } from "./_generated/server";
import { getUserByToken, publicUser } from "./lib/auth";
import { addDaysToKey, isDateKey } from "./lib/dates";

const HISTORY_DAYS = 30;

// Uygulamanın ana sorgusu: eşleşmeye ait tüm veriler tek seferde döner.
// Convex sorguları "reaktif"tir: veri tabanında bu sorguyu etkileyen bir değişiklik olduğunda
// (ör. partner bir hedef tamamladığında) sonuç tüm açık ekranlara otomatik olarak yeniden gönderilir.
export const dashboard = query({
  args: { token: v.string(), today: v.string() },
  handler: async (ctx, { token, today }) => {
    const user = await getUserByToken(ctx, token);
    if (!user || !user.pairId || !isDateKey(today)) return null;

    const pair = await ctx.db.get(user.pairId);
    if (!pair || !pair.active) return null;

    const partnerId = pair.members.find((id) => id !== user._id);
    const partner = partnerId ? await ctx.db.get(partnerId) : null;
    if (!partner) return null;

    const fromDate = addDaysToKey(today, -(HISTORY_DAYS - 1));

    const [goals, logs, duoDays, nudges, myBadges] = await Promise.all([
      ctx.db
        .query("goals")
        .withIndex("by_pair", (q) => q.eq("pairId", pair._id))
        .collect(),
      ctx.db
        .query("logs")
        .withIndex("by_pair_date", (q) => q.eq("pairId", pair._id).gte("date", fromDate))
        .collect(),
      ctx.db
        .query("duoDays")
        .withIndex("by_pair_date", (q) => q.eq("pairId", pair._id).gte("date", fromDate))
        .collect(),
      ctx.db
        .query("nudges")
        .withIndex("by_to", (q) => q.eq("to", user._id))
        .order("desc")
        .take(20),
      ctx.db
        .query("badges")
        .withIndex("by_user", (q) => q.eq("userId", user._id))
        .collect(),
    ]);

    return {
      me: publicUser(user),
      partner: { _id: partner._id, name: partner.name, mascot: partner.mascot, totalPoints: partner.totalPoints, currentStreak: partner.currentStreak, lastActiveDate: partner.lastActiveDate },
      pair: { _id: pair._id, _creationTime: pair._creationTime, duoStreak: pair.duoStreak, duoLongestStreak: pair.duoLongestStreak, lastDuoDate: pair.lastDuoDate },
      goals,
      logs,
      duoDays,
      nudges,
      badges: myBadges.map((b) => ({ key: b.key, earnedAt: b._creationTime })),
    };
  },
});
