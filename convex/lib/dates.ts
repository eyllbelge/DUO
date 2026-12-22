// "YYYY-MM-DD" biçimindeki gün anahtarlarıyla çalışan yardımcılar.
// Sunucu kullanıcının saat dilimini bilmediği için gün anahtarını istemci gönderir;
// burada sadece anahtarlar üzerinde (UTC ile) hesap yapılır.

export function isDateKey(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value);
}

function toUtcDate(key: string): Date {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export function addDaysToKey(key: string, amount: number): string {
  const date = toUtcDate(key);
  date.setUTCDate(date.getUTCDate() + amount);
  return date.toISOString().slice(0, 10);
}

// 0 = Pazar … 6 = Cumartesi
export function weekdayOf(key: string): number {
  return toUtcDate(key).getUTCDay();
}
