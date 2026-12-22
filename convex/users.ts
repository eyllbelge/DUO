import { ConvexError, v } from "convex/values";

import { mutation } from "./_generated/server";
import { requireUser } from "./lib/auth";
import { NAME_MAX } from "./lib/rules";

// Profil güncelleme: ad ve maskot
export const updateProfile = mutation({
  args: { token: v.string(), name: v.optional(v.string()), mascot: v.optional(v.string()) },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx, args.token);
    const changes: { name?: string; mascot?: string } = {};

    if (args.name !== undefined) {
      const name = args.name.trim();
      if (name.length < 2 || name.length > NAME_MAX) throw new ConvexError("Ad 2–24 karakter olmalı.");
      changes.name = name;
    }
    if (args.mascot !== undefined) changes.mascot = args.mascot;

    await ctx.db.patch(user._id, changes);
  },
});
