import { ConvexError, v } from "convex/values";

import { mutation } from "./_generated/server";
import { requirePair, requireUser } from "./lib/auth";

// Partner eşleşmesi.
// Convex'te her mutation bir transaction'dır: içindeki okuma ve yazmalar ya hep birlikte
// gerçekleşir ya da hiç gerçekleşmez. Böylece iki kişi aynı anda aynı kullanıcıyla
// eşleşmeye çalışsa bile yalnızca biri başarılı olur.

export const pairWithCode = mutation({
  args: { token: v.string(), code: v.string() },
  handler: async (ctx, { token, code }) => {
    const me = await requireUser(ctx, token);
    if (me.pairId) throw new ConvexError("Zaten bir partnerin var.");

    const partner = await ctx.db
      .query("users")
      .withIndex("by_inviteCode", (q) => q.eq("inviteCode", code.trim().toUpperCase()))
      .unique();
    if (!partner) throw new ConvexError("Bu koda sahip bir kullanıcı bulunamadı.");
    if (partner._id === me._id) throw new ConvexError("Kendi kodunla eşleşemezsin 🙂");
    if (partner.pairId) throw new ConvexError(`${partner.name} zaten başka biriyle eşleşmiş.`);

    const pairId = await ctx.db.insert("pairs", {
      members: [me._id, partner._id],
      active: true,
      duoStreak: 0,
      duoLongestStreak: 0,
    });
    await ctx.db.patch(me._id, { pairId });
    await ctx.db.patch(partner._id, { pairId });
    return { partnerName: partner.name };
  },
});

// Partnerlikten ayrılma: eşleşme pasif yapılır (geçmiş silinmez), iki kullanıcı da boşa çıkar.
export const leave = mutation({
  args: { token: v.string() },
  handler: async (ctx, { token }) => {
    const me = await requireUser(ctx, token);
    const pair = await requirePair(ctx, me);
    await ctx.db.patch(pair._id, { active: false, endedAt: Date.now() });
    for (const memberId of pair.members) {
      await ctx.db.patch(memberId, { pairId: undefined });
    }
  },
});
