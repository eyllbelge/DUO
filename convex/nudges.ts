import { ConvexError, v } from "convex/values";

import { mutation } from "./_generated/server";
import { requirePair, requireUser } from "./lib/auth";
import { awardBadges } from "./lib/badges";
import { NUDGE_COOLDOWN_MS } from "./lib/rules";

// "Dürtme": partnere gönderilen kısa motivasyon mesajı

export const send = mutation({
  args: { token: v.string(), message: v.string() },
  handler: async (ctx, { token, message }) => {
    const user = await requireUser(ctx, token);
    const pair = await requirePair(ctx, user);
    const text = message.trim().slice(0, 80);
    if (!text) throw new ConvexError("Mesaj boş olamaz.");

    // Arka arkaya mesaj gönderilmesini engelle
    const last = await ctx.db
      .query("nudges")
      .withIndex("by_from", (q) => q.eq("from", user._id))
      .order("desc")
      .first();
    const waitMs = last ? NUDGE_COOLDOWN_MS - (Date.now() - last._creationTime) : 0;
    if (waitMs > 0) throw new ConvexError(`${Math.ceil(waitMs / 1000)} saniye sonra tekrar dürtebilirsin.`);

    const partnerId = pair.members.find((id) => id !== user._id);
    if (!partnerId) throw new ConvexError("Partner bulunamadı.");

    await ctx.db.insert("nudges", { pairId: pair._id, from: user._id, to: partnerId, fromName: user.name, message: text, read: false });
    return { newBadges: await awardBadges(ctx, user._id) };
  },
});

// Kullanıcıya gelen okunmamış dürtmeleri okundu yapar
export const markAllRead = mutation({
  args: { token: v.string() },
  handler: async (ctx, { token }) => {
    const user = await requireUser(ctx, token);
    const unread = await ctx.db
      .query("nudges")
      .withIndex("by_to", (q) => q.eq("to", user._id))
      .filter((q) => q.eq(q.field("read"), false))
      .collect();
    for (const nudge of unread) await ctx.db.patch(nudge._id, { read: true });
  },
});
