import { GOAL_TITLE_MAX, NAME_MAX } from '@convex/lib/rules';

// Form doğrulama — her fonksiyon hata mesajı ya da null döndürür.
// (Aynı kontroller sunucuda da yapılır; burada kullanıcıya hızlı geri bildirim için tekrarlanır.)

export function validateName(name: string): string | null {
  const value = name.trim();
  if (!value) return 'Adını yazmalısın.';
  if (value.length < 2) return 'Ad en az 2 karakter olmalı.';
  if (value.length > NAME_MAX) return `Ad en fazla ${NAME_MAX} karakter olabilir.`;
  return null;
}

export function validateEmail(email: string): string | null {
  const value = email.trim();
  if (!value) return 'E-posta adresini yazmalısın.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Geçerli bir e-posta adresi yaz.';
  return null;
}

export function validatePassword(password: string): string | null {
  if (!password) return 'Şifreni yazmalısın.';
  if (password.length < 6) return 'Şifre en az 6 karakter olmalı.';
  return null;
}

export function validateGoalTitle(title: string): string | null {
  const value = title.trim();
  if (!value) return 'Hedefe bir ad ver.';
  if (value.length > GOAL_TITLE_MAX) return `Hedef adı en fazla ${GOAL_TITLE_MAX} karakter olabilir.`;
  return null;
}

export const INVITE_CODE_LENGTH = 6;

export function normalizeInviteCode(value: string): string {
  return value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, INVITE_CODE_LENGTH);
}
