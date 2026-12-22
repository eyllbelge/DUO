import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

// DUO veri tabanı şeması.
// Convex her belgeye otomatik olarak `_id` ve `_creationTime` alanlarını ekler.
export default defineSchema({
  // Kullanıcılar
  users: defineTable({
    name: v.string(),
    email: v.string(), // küçük harfe çevrilmiş hâli saklanır
    passwordHash: v.string(),
    salt: v.string(),
    mascot: v.string(),
    inviteCode: v.string(),
    pairId: v.optional(v.id("pairs")),
    totalPoints: v.number(),
    currentStreak: v.number(),
    longestStreak: v.number(),
    lastActiveDate: v.optional(v.string()), // "YYYY-MM-DD"
  })
    .index("by_email", ["email"])
    .index("by_inviteCode", ["inviteCode"]),

  // Oturumlar: giriş yapan cihaza verilen rastgele anahtar (token)
  sessions: defineTable({
    userId: v.id("users"),
    token: v.string(),
  })
    .index("by_token", ["token"])
    .index("by_user", ["userId"]),

  // Eşleşmeler (iki partner)
  pairs: defineTable({
    members: v.array(v.id("users")),
    active: v.boolean(),
    endedAt: v.optional(v.number()),
    // Ortak (DUO) seri: iki partnerin de tüm hedeflerini bitirdiği ardışık günler
    duoStreak: v.number(),
    duoLongestStreak: v.number(),
    lastDuoDate: v.optional(v.string()),
  }),

  // Ortak günlük hedefler
  goals: defineTable({
    pairId: v.id("pairs"),
    title: v.string(),
    category: v.string(),
    target: v.number(),
    unit: v.string(),
    points: v.number(),
    days: v.array(v.number()), // aktif günler: 0 = Pazar … 6 = Cumartesi
    createdBy: v.id("users"),
  }).index("by_pair", ["pairId"]),

  // Günlük ilerleme kayıtları: bir kullanıcının bir hedef için bir günlük durumu
  logs: defineTable({
    pairId: v.id("pairs"),
    goalId: v.id("goals"),
    goalTitle: v.string(), // hedef silinse de geçmişte adı görünsün diye
    userId: v.id("users"),
    date: v.string(),
    count: v.number(),
    target: v.number(),
    completed: v.boolean(),
    points: v.number(),
  })
    .index("by_pair_date", ["pairId", "date"])
    .index("by_user_goal_date", ["userId", "goalId", "date"]),

  // İki partnerin de günün tüm hedeflerini bitirdiği günler (DUO bonusu)
  duoDays: defineTable({
    pairId: v.id("pairs"),
    date: v.string(),
    bonus: v.number(),
  }).index("by_pair_date", ["pairId", "date"]),

  // Dürtmeler (partnere gönderilen motivasyon mesajları)
  nudges: defineTable({
    pairId: v.id("pairs"),
    from: v.id("users"),
    to: v.id("users"),
    fromName: v.string(),
    message: v.string(),
    read: v.boolean(),
  })
    .index("by_to", ["to"])
    .index("by_from", ["from"]),

  // Kazanılan rozetler
  badges: defineTable({
    userId: v.id("users"),
    key: v.string(),
  }).index("by_user", ["userId"]),
});
