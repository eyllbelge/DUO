import { ConvexError } from "convex/values";

import type { Doc } from "../_generated/dataModel";
import type { MutationCtx, QueryCtx } from "../_generated/server";

// Basit oturum sistemi:
// - Şifre, kullanıcıya özel rastgele bir "salt" ile birleştirilip SHA-256 ile hash'lenir.
//   Veri tabanında şifrenin kendisi asla saklanmaz.
// - Giriş yapan cihaza rastgele bir oturum anahtarı (token) verilir; sonraki her istekte bu anahtar gönderilir.

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

export function randomHex(byteCount: number): string {
  const bytes = new Uint8Array(byteCount);
  crypto.getRandomValues(bytes);
  return toHex(bytes);
}

export async function hashPassword(password: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return toHex(new Uint8Array(digest));
}

// Oturum anahtarından kullanıcıyı bulur; yoksa null döner.
export async function getUserByToken(ctx: QueryCtx, token: string): Promise<Doc<"users"> | null> {
  const session = await ctx.db
    .query("sessions")
    .withIndex("by_token", (q) => q.eq("token", token))
    .unique();
  if (!session) return null;
  return await ctx.db.get(session.userId);
}

// Giriş yapılmış olmasını zorunlu kılar.
export async function requireUser(ctx: QueryCtx | MutationCtx, token: string): Promise<Doc<"users">> {
  const user = await getUserByToken(ctx, token);
  if (!user) throw new ConvexError("Oturumun sona ermiş. Lütfen tekrar giriş yap.");
  return user;
}

// Kullanıcının aktif bir eşleşmesi olmasını zorunlu kılar.
export async function requirePair(ctx: QueryCtx | MutationCtx, user: Doc<"users">): Promise<Doc<"pairs">> {
  const pair = user.pairId ? await ctx.db.get(user.pairId) : null;
  if (!pair || !pair.active) throw new ConvexError("Henüz bir partnerin yok.");
  return pair;
}

// İstemciye gönderilecek kullanıcı bilgisi (şifre alanları çıkarılır)
export function publicUser(user: Doc<"users">) {
  const { passwordHash: _hash, salt: _salt, ...rest } = user;
  return rest;
}

export type PublicUser = ReturnType<typeof publicUser>;
