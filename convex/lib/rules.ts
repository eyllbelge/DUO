// Uygulamanın kuralları — sunucu ve istemci aynı değerleri kullanır.

export const DUO_BONUS = 20; // iki partner de günün tüm hedeflerini bitirirse her birine verilen puan
export const MAX_TARGET = 500;
export const POINT_OPTIONS = [5, 10, 15, 20];
export const NAME_MAX = 24;
export const GOAL_TITLE_MAX = 40;
export const NUDGE_COOLDOWN_MS = 30 * 1000;
export const ALL_DAYS = [0, 1, 2, 3, 4, 5, 6];

// Rozetler: anahtar, başlık, açıklama ve ikon (Ionicons adı)
export const BADGES = [
  { key: "first_goal", title: "İlk adım", description: "İlk hedefini tamamla", icon: "footsteps" },
  { key: "streak_3", title: "Isınıyoruz", description: "3 günlük seri yap", icon: "flame" },
  { key: "streak_7", title: "Bir hafta!", description: "7 günlük seri yap", icon: "bonfire" },
  { key: "points_100", title: "Yüzlük", description: "100 puana ulaş", icon: "star" },
  { key: "points_500", title: "Puan avcısı", description: "500 puana ulaş", icon: "trophy" },
  { key: "duo_first", title: "Takım ruhu", description: "İlk DUO bonusunu kazan", icon: "people" },
  { key: "duo_streak_3", title: "Uyumlu ikili", description: "3 günlük ortak seri yap", icon: "heart" },
  { key: "nudge_5", title: "Moral koçu", description: "Partnerini 5 kez dürt", icon: "megaphone" },
] as const;

export type BadgeKey = (typeof BADGES)[number]["key"];
