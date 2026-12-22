import { useCallback } from 'react';

import { BADGES } from '@convex/lib/rules';
import { useToast } from '@/context/ToastContext';

// Sunucu yeni rozet kazanıldığını bildirince "Yeni rozet!" bildirimi gösterir
export default function useBadgeToast() {
  const toast = useToast();
  return useCallback(
    (keys: string[]) => {
      const badge = BADGES.find((b) => b.key === keys[0]);
      if (!badge) return;
      setTimeout(() => toast.show({ title: `Yeni rozet: ${badge.title} 🏅`, message: badge.description, type: 'badge' }), 2300);
    },
    [toast],
  );
}
