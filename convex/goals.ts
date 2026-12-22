import { ConvexError, v } from "convex/values";

import type { Doc } from "./_generated/dataModel";
import { mutation } from "./_generated/server";
import { requirePair, requireUser } from "./lib/auth";
import { isDateKey } from "./lib/dates";
import { syncDuoBonus } from "./lib/duoBonus";
import { GOAL_TITLE_MAX, MAX_TARGET, POINT_OPTIONS } from "./lib/rules";

// Ortak günlük hedefler: ekleme, düzenleme, silme.
// Hedef listesi eşleşmeye aittir; iki partner de aynı hedefleri görür.

const goalFields = {
  title: v.string(),
  category: v.string(),
  target: v.number(),
  unit: v.string(),
  points: v.number(),
  days: v.array(v.number()),
};

type GoalInput = { title: string; category: string; target: number; unit: string; points: number; days: number[] };

// Gelen veriyi doğrular ve temizler
function cleanGoal(input: GoalInput) {
  const title = input.title.trim();
  if (!title || title.length > GOAL_TITLE_MAX) throw new ConvexError("Hedef adı 1–40 karakter olmalı.");
  const target = Math.round(input.target);
  if (target < 1 || target > MAX_TARGET) throw new ConvexError("Günlük hedef 1–500 arasında olmalı.");
  if (!POINT_OPTIONS.includes(input.points)) throw new ConvexError("Geçersiz puan değeri.");
  const days = [...new Set(input.days)].filter((d) => d >= 0 && d <= 6).sort();
  if (days.length === 0) throw new ConvexError("Hedef en az bir gün aktif olmalı.");
  return { title, category: input.category, target, unit: input.unit.trim().slice(0, 12), points: input.points, days };
}

// Hedef listesi değişince bugünün DUO bonusu yeniden hesaplanır (`today` istemcinin yerel günüdür)
async function refreshBonus(ctx: Parameters<typeof syncDuoBonus>[0], pairId: Doc<"pairs">["_id"], today: string) {
  if (!isDateKey(today)) throw new ConvexError("Geçersiz tarih.");
  const pair = await ctx.db.get(pairId);
  if (pair) await syncDuoBonus(ctx, pair, today);
}

export const create = mutation({
  args: { token: v.string(), today: v.string(), ...goalFields },
  handler: async (ctx, { token, today, ...input }) => {
    const user = await requireUser(ctx, token);
    const pair = await requirePair(ctx, user);
    const goalId = await ctx.db.insert("goals", { ...cleanGoal(input), pairId: pair._id, createdBy: user._id });
    await refreshBonus(ctx, pair._id, today);
    return goalId;
  },
});

// Hedefin kullanıcının eşleşmesine ait olduğunu kontrol eder
async function getOwnGoal(ctx: Parameters<typeof requireUser>[0], goalId: Doc<"goals">["_id"], pairId: Doc<"pairs">["_id"]) {
  const goal = await ctx.db.get(goalId);
  if (!goal || goal.pairId !== pairId) throw new ConvexError("Hedef bulunamadı.");
  return goal;
}

export const update = mutation({
  args: { token: v.string(), today: v.string(), goalId: v.id("goals"), ...goalFields },
  handler: async (ctx, { token, today, goalId, ...input }) => {
    const user = await requireUser(ctx, token);
    const pair = await requirePair(ctx, user);
    await getOwnGoal(ctx, goalId, pair._id);
    await ctx.db.patch(goalId, cleanGoal(input));
    await refreshBonus(ctx, pair._id, today);
  },
});

// Hedef silinir; geçmiş kayıtlar (logs) hedef adını kendi içinde sakladığı için istatistikler bozulmaz.
export const remove = mutation({
  args: { token: v.string(), today: v.string(), goalId: v.id("goals") },
  handler: async (ctx, { token, today, goalId }) => {
    const user = await requireUser(ctx, token);
    const pair = await requirePair(ctx, user);
    await getOwnGoal(ctx, goalId, pair._id);
    await ctx.db.delete(goalId);
    await refreshBonus(ctx, pair._id, today);
  },
});
