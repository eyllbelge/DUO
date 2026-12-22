import type { ComponentProps } from 'react';
import type { Ionicons } from '@expo/vector-icons';

type IconName = ComponentProps<typeof Ionicons>['name'];

export type Category = {
  key: string;
  label: string;
  icon: IconName;
  unit: string;
  defaultTarget: number;
  color: string;
};

// Hedef kategorileri — proje fikrindeki örnek hedeflerden (ders, kitap, su, proje, spor) alındı.
export const CATEGORIES: Category[] = [
  { key: 'study', label: 'Ders', icon: 'school', unit: 'dk', defaultTarget: 60, color: '#6FA8FF' },
  { key: 'read', label: 'Kitap', icon: 'book', unit: 'sayfa', defaultTarget: 20, color: '#F28DB8' },
  { key: 'water', label: 'Su', icon: 'water', unit: 'bardak', defaultTarget: 8, color: '#5BB8F5' },
  { key: 'project', label: 'Proje', icon: 'code-slash', unit: 'görev', defaultTarget: 1, color: '#8B7CF6' },
  { key: 'sport', label: 'Spor', icon: 'barbell', unit: 'dk', defaultTarget: 30, color: '#4CC9A0' },
  { key: 'other', label: 'Diğer', icon: 'sparkles', unit: 'kez', defaultTarget: 1, color: '#FF9A6B' },
];

export const DEFAULT_POINTS = 10;

export function getCategory(key: string): Category {
  return CATEGORIES.find((c) => c.key === key) ?? CATEGORIES[CATEGORIES.length - 1];
}
