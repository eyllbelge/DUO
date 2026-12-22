import { useQuery } from 'convex/react';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

import { api } from '@convex/_generated/api';
import type { Dashboard } from '@/types';
import { todayKey } from '@/utils/date';
import { useSession } from './AuthContext';
import { useToast } from './ToastContext';

// Eşleşmeye ait tüm veriler tek bir Convex sorgusuyla (duo.dashboard) alınır.
// Sorgu reaktif olduğu için partner bir şey değiştirdiğinde ekranlar kendiliğinden güncellenir.

type DuoValue = Dashboard & { today: string; token: string };

const DuoContext = createContext<DuoValue | null>(null);

// Gün değiştiğinde (gece yarısı) "bugün" bilgisini günceller
function useToday(): string {
  const [today, setToday] = useState(todayKey);
  useEffect(() => {
    const interval = setInterval(() => setToday(todayKey()), 60 * 1000);
    return () => clearInterval(interval);
  }, []);
  return today;
}

export function DuoProvider({ children, fallback }: { children: ReactNode; fallback: ReactNode }) {
  const { token } = useSession();
  const toast = useToast();
  const today = useToday();
  const data = useQuery(api.duo.dashboard, { token, today });

  // Uygulama açıkken gelen yeni dürtmeler ekranın üstünde bildirim olarak gösterilir
  const [sessionStart] = useState(() => Date.now());
  const shown = useRef(new Set<string>());
  useEffect(() => {
    data?.nudges
      .filter((n) => !n.read && !shown.current.has(n._id))
      .forEach((n) => {
        shown.current.add(n._id);
        if (n._creationTime >= sessionStart - 5000) {
          toast.show({ title: `${n.fromName} seni dürttü!`, message: n.message, type: 'nudge' });
        }
      });
  }, [data?.nudges, toast, sessionStart]);

  if (!data) return <>{fallback}</>;
  return <DuoContext.Provider value={{ ...data, today, token }}>{children}</DuoContext.Provider>;
}

export function useDuo(): DuoValue {
  const context = useContext(DuoContext);
  if (!context) throw new Error('useDuo, DuoProvider içinde kullanılmalı.');
  return context;
}
