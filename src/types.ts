import type { FunctionReturnType } from 'convex/server';

import type { api } from '@convex/_generated/api';
import type { Doc } from '@convex/_generated/dataModel';

// Uygulamada kullanılan veri tipleri; Convex şemasından otomatik türetilir.
export type Goal = Doc<'goals'>;
export type Log = Doc<'logs'>;
export type Nudge = Doc<'nudges'>;
export type DuoDay = Doc<'duoDays'>;

// auth.me sorgusunun döndürdüğü kullanıcı (şifre alanları olmadan)
export type Me = NonNullable<FunctionReturnType<typeof api.auth.me>>;

// duo.dashboard sorgusunun döndürdüğü tüm eşleşme verisi
export type Dashboard = NonNullable<FunctionReturnType<typeof api.duo.dashboard>>;
export type Partner = Dashboard['partner'];

// Hedef formunda düzenlenen alanlar
export type GoalInput = {
  title: string;
  category: string;
  target: number;
  unit: string;
  points: number;
  days: number[];
};
