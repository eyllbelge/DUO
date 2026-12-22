import { ConvexError, v } from "convex/values";

import type { Id } from "./_generated/dataModel";
import type { MutationCtx } from "./_generated/server";
import { mutation, query } from "./_generated/server";
import { getUserByToken, hashPassword, publicUser, randomHex } from "./lib/auth";
import { NAME_MAX } from "./lib/rules";

// Kayıt, giriş, çıkış ve "ben kimim" sorgusu

const INVITE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // 0/O ve 1/I karışmasın diye çıkarıldı

async function createUniqueInviteCode(ctx: MutationCtx): Promise<string> {
  for (let attempt = 0; attempt < 10; attempt += 1) {
    let code = "";
    for (let i = 0; i < 6; i += 1) code += INVITE_ALPHABET[Math.floor(Math.random() * INVITE_ALPHABET.length)];
    const taken = await ctx.db
      .query("users")
      .withIndex("by_inviteCode", (q) => q.eq("inviteCode", code))
      .unique();
    if (!taken) return code;
  }
  throw new ConvexError("Davet kodu oluşturulamadı, tekrar dene.");
}

async function createSession(ctx: MutationCtx, userId: Id<"users">): Promise<string> {
  const token = randomHex(32);
  await ctx.db.insert("sessions", { userId, token });
  return token;
}

export const register = mutation({
  args: { name: v.string(), email: v.string(), password: v.string(), mascot: v.string() },
  handler: async (ctx, args) => {
    const name = args.name.trim();
    const email = args.email.trim().toLowerCase();
    if (name.length < 2 || name.length > NAME_MAX) throw new ConvexError("Ad 2–24 karakter olmalı.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new ConvexError("Geçerli bir e-posta adresi yaz.");
    if (args.password.length < 6) throw new ConvexError("Şifre en az 6 karakter olmalı.");

    const existing = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", email))
      .unique();
    if (existing) throw new ConvexError("Bu e-posta ile zaten bir hesap var.");

    const salt = randomHex(16);
    const userId = await ctx.db.insert("users", {
      name,
      email,
      salt,
      passwordHash: await hashPassword(args.password, salt),
      mascot: args.mascot,
      inviteCode: await createUniqueInviteCode(ctx),
      totalPoints: 0,
      currentStreak: 0,
      longestStreak: 0,
    });
    return { token: await createSession(ctx, userId) };
  },
});

export const login = mutation({
  args: { email: v.string(), password: v.string() },
  handler: async (ctx, args) => {
    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", args.email.trim().toLowerCase()))
      .unique();
    // Güvenlik için "e-posta yok" ile "şifre yanlış" aynı mesajı verir
    if (!user || (await hashPassword(args.password, user.salt)) !== user.passwordHash) {
      throw new ConvexError("E-posta veya şifre hatalı.");
    }
    return { token: await createSession(ctx, user._id) };
  },
});

export const logout = mutation({
  args: { token: v.string() },
  handler: async (ctx, { token }) => {
    const session = await ctx.db
      .query("sessions")
      .withIndex("by_token", (q) => q.eq("token", token))
      .unique();
    if (session) await ctx.db.delete(session._id);
  },
});

// Giriş yapmış kullanıcının bilgileri (oturum geçersizse null)
export const me = query({
  args: { token: v.string() },
  handler: async (ctx, { token }) => {
    const user = await getUserByToken(ctx, token);
    return user ? publicUser(user) : null;
  },
});
