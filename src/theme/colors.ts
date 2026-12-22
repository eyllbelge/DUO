// DUO renk paletleri — açık ve karanlık tema.
// İki palet de aynı anahtarlara sahiptir; ekranlar rengi useTheme() ile alır,
// böylece tema değişince bütün uygulama yeni renklerle yeniden çizilir.

export const lightColors = {
  background: '#F2F1EF',
  surface: '#FFFFFF',
  surfaceMuted: '#F6F4F9',
  ink: '#2E2A4F', // koyu mor: başlıklar, ana butonlar
  onInk: '#FFFFFF', // ana butonun üstündeki yazı
  text: '#2E2A4F',
  textMuted: '#8E8A9C',
  textSoft: '#BDB9C8',
  border: '#E9E6EF',
  track: '#EDEAF3', // ilerleme çubuğu / halkası zemini
  completed: '#F6F3FF', // tamamlanan hedef kartı
  glass: 'rgba(255,255,255,0.7)', // gradyan üstündeki yarı saydam yüzeyler
  backdrop: 'rgba(14,14,14,0.35)', // onay penceresi arkası
  dangerBorder: '#F8C9C2',

  danger: '#E5576B',
  success: '#3FBF8A',
  warning: '#F2A65A',

  // pasteller
  lilac: '#E9E3FF',
  peach: '#FFE3D3',
  sky: '#DCEEFF',
  butter: '#FFF3C4',
  rose: '#FFE0EC',
  mint: '#DDF5EA',
  cream: '#F6EBD2', // ana butonun dış halkası

  // vurgu tonları (ikonlar ve grafikler için, iki temada aynı)
  violet: '#8B7CF6',
  orange: '#FF9A6B',
  blue: '#6FA8FF',
  pink: '#F28DB8',
  yellow: '#F5C443',
  green: '#4CC9A0',
};

export type Palette = typeof lightColors;

export const darkColors: Palette = {
  background: '#14121D',
  surface: '#211E30',
  surfaceMuted: '#2A2740',
  ink: '#E6E0FF', // karanlıkta ana butonlar açık lavanta
  onInk: '#1B1830',
  text: '#F1EEFF',
  textMuted: '#9D98B6',
  textSoft: '#5F5A78',
  border: '#332F48',
  track: '#332F48',
  completed: '#2A2547',
  glass: 'rgba(255,255,255,0.12)',
  backdrop: 'rgba(0,0,0,0.6)',
  dangerBorder: '#5A2E3A',

  danger: '#FF7A8C',
  success: '#4CD69C',
  warning: '#F2A65A',

  lilac: '#302A55',
  peach: '#3D2B2E',
  sky: '#1F2C44',
  butter: '#3A3220',
  rose: '#3B2436',
  mint: '#1C3530',
  cream: '#3A3358',

  violet: '#8B7CF6',
  orange: '#FF9A6B',
  blue: '#6FA8FF',
  pink: '#F28DB8',
  yellow: '#F5C443',
  green: '#4CC9A0',
};

export type Gradient = readonly [string, string, ...string[]];

export type Gradients = {
  pastel: Gradient;
  progress: Gradient;
  versus: Gradient;
  partner: Gradient;
  top: Gradient;
  partnerRing: Gradient;
};

// Gradyanlar: [başlangıç, …, bitiş]
export const lightGradients: Gradients = {
  pastel: ['#E9E3FF', '#FFE3D3', '#DCEEFF'], // giriş ekranı başlığı
  progress: ['#B9A8FF', '#FFB59A'], // ilerleme halkası ve çubukları
  versus: ['#E9E3FF', '#FFE3D3'], // haftalık rekabet kartı
  partner: ['#FFE3D3', '#F2F1EF'], // partner ekranı üst kısmı
  top: ['#E9E3FF', '#F2F1EF'], // açılış ekranı üst ışığı
  partnerRing: ['#FFB59A', '#FF8FB1'], // partnerin ilerleme halkası
};

export const darkGradients: Gradients = {
  pastel: ['#3A3170', '#4D2F45', '#22365E'],
  progress: ['#B9A8FF', '#FFB59A'],
  versus: ['#3A3170', '#4D2F45'],
  partner: ['#4D2F45', '#14121D'],
  top: ['#3A3170', '#14121D'],
  partnerRing: ['#FFB59A', '#FF8FB1'],
};
