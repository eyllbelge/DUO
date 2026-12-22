export type MascotKind = 'gunes' | 'alev' | 'bulut' | 'nane' | 'lila' | 'mavi';

export type MascotInfo = {
  key: MascotKind;
  kind: MascotKind;
  name: string;
};

// Kullanıcıların profil avatarı olarak seçebildiği 3D kil karakterler
export const MASCOTS: MascotInfo[] = [
  { key: 'gunes', kind: 'gunes', name: 'Güneş' },
  { key: 'alev', kind: 'alev', name: 'Alev' },
  { key: 'bulut', kind: 'bulut', name: 'Bulut' },
  { key: 'nane', kind: 'nane', name: 'Nane' },
  { key: 'lila', kind: 'lila', name: 'Lila' },
  { key: 'mavi', kind: 'mavi', name: 'Mavi' },
];

export const DEFAULT_MASCOT: MascotKind = 'gunes';

// Eski sürümde kayıt olmuş kullanıcıların maskotları yenilerine eşlenir
const LEGACY: Record<string, MascotKind> = {
  fistik: 'nane',
  mandalina: 'alev',
  lokum: 'lila',
  papatya: 'gunes',
};

export function getMascot(key: string | undefined): MascotInfo {
  const resolved = key && LEGACY[key] ? LEGACY[key] : key;
  return MASCOTS.find((m) => m.key === resolved) ?? MASCOTS[0];
}
