// Tarih yardımcıları. Günler, cihazın yerel saatine göre "YYYY-MM-DD" anahtarıyla tutulur
// (UTC kullanılsaydı gece 00.00–03.00 arası işaretlenen hedefler önceki güne yazılırdı).

const MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const DAYS = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
export const SHORT_DAYS = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];

const pad = (n: number) => String(n).padStart(2, '0');

export function toDateKey(date: Date = new Date()): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function fromDateKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(key: string, amount: number): string {
  const date = fromDateKey(key);
  date.setDate(date.getDate() + amount);
  return toDateKey(date);
}

export function todayKey(): string {
  return toDateKey(new Date());
}

// 0 = Pazar … 6 = Cumartesi
export function weekdayOf(key: string): number {
  return fromDateKey(key).getDay();
}

// Haftanın başlangıcı: Pazartesi
export function weekStartKey(key: string = todayKey()): string {
  const diff = (weekdayOf(key) + 6) % 7;
  return addDays(key, -diff);
}

// Belirtilen günden geriye doğru `count` günün anahtarları (eskiden yeniye)
export function lastNDays(count: number, endKey: string = todayKey()): string[] {
  return Array.from({ length: count }, (_, i) => addDays(endKey, i - (count - 1)));
}

export function formatLongDate(key: string): string {
  const date = fromDateKey(key);
  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${DAYS[date.getDay()]}`;
}

export function formatShortDay(key: string): string {
  return SHORT_DAYS[weekdayOf(key)];
}

export function formatRelativeDay(key: string): string {
  const today = todayKey();
  if (key === today) return 'Bugün';
  if (key === addDays(today, -1)) return 'Dün';
  const date = fromDateKey(key);
  return `${date.getDate()} ${MONTHS[date.getMonth()]}`;
}

export function formatFullDate(ms: number): string {
  const date = new Date(ms);
  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

// Milisaniye cinsinden zamanı "5 dk önce" gibi metne çevirir
export function timeAgo(ms: number): string {
  const seconds = Math.max(0, Math.floor((Date.now() - ms) / 1000));
  if (seconds < 60) return 'şimdi';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} dk önce`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} sa önce`;
  return `${Math.floor(hours / 24)} gün önce`;
}

export function greeting(date: Date = new Date()): string {
  const h = date.getHours();
  if (h < 6) return 'İyi geceler';
  if (h < 12) return 'Günaydın';
  if (h < 18) return 'İyi günler';
  return 'İyi akşamlar';
}
