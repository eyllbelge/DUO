import { ConvexError } from 'convex/values';

// Hataları kullanıcıya gösterilecek Türkçe mesaja çevirir.
// Sunucu (convex/) beklenen hataları ConvexError ile Türkçe mesaj olarak gönderir.
export function getErrorMessage(error: unknown): string {
  if (error instanceof ConvexError) return String(error.data);
  const message = error instanceof Error ? error.message : String(error);
  if (/network|fetch|connect|offline/i.test(message)) return 'Sunucuya ulaşılamıyor. İnternet bağlantını kontrol et.';
  return `Bir şeyler ters gitti (${message.slice(0, 80)}).`;
}
