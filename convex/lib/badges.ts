import type { Id } from "../_generated/dataModel";
import type { MutationCtx } from "../_generated/server";
import type { BadgeKey } from "./rules";

// Kullanıcının kazanmayı hak ettiği ama henüz almadığı rozetleri verir.
// Yeni kazanılan rozetlerin anahtarlarını döndürür (istemci "Yeni rozet!" bildirimi gösterir).
export async function awardBadges(ctx: MutationCtx, userId: Id<"users">): Promise<BadgeKey[]> {
  const user = await ctx.db.get(userId);
  if (!user) return [];

  const owned = await ctx.db
    .query("badges")
    .withIndex("by_user", (q) => q.eq("userId", userId))
    .collect();
  const has = new Set(owned.map((b) => b.key));

  const pair = user.pairId ? await ctx.db.get(user.pairId) : null;

  // Her rozetin koşulu: true dönerse rozet kazanılmıştır
  const rules: Record<BadgeKey, () => Promise<boolean> | boolean> = {
    first_goal: async () => {
      const done = await ctx.db
        .query("logs")
        .withIndex("by_user_goal_date", (q) => q.eq("userId", userId))
        .filter((q) => q.eq(q.field("completed"), true))
        .first();
      return done !== null;
    },
    streak_3: () => user.longestStreak >= 3,
    streak_7: () => user.longestStreak >= 7,
    points_100: () => user.totalPoints >= 100,
    points_500: () => user.totalPoints >= 500,
    duo_first: () => (pair?.duoLongestStreak ?? 0) >= 1,
    duo_streak_3: () => (pair?.duoLongestStreak ?? 0) >= 3,
    nudge_5: async () => {
      const sent = await ctx.db
        .query("nudges")
        .withIndex("by_from", (q) => q.eq("from", userId))
        .take(5);
      return sent.length >= 5;
    },
  };

  const earned: BadgeKey[] = [];
  for (const key of Object.keys(rules) as BadgeKey[]) {
    if (!has.has(key) && (await rules[key]())) {
      await ctx.db.insert("badges", { userId, key });
      earned.push(key);
    }
  }
  return earned;
}
