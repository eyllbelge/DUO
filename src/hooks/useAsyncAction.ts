import { useCallback, useState } from 'react';

import { useToast } from '@/context/ToastContext';
import { getErrorMessage } from '@/utils/errors';

// Sunucu çağrılarını "yükleniyor" durumu ve hata bildirimiyle saran yardımcı hook.
//   const [run, loading] = useAsyncAction('Hedef eklenemedi');
//   const ok = await run(() => createGoal({ token, ...goal }));
// Başarılıysa sonucu, hata olduysa undefined döndürür (hata zaten bildirim olarak gösterilir).
export default function useAsyncAction(errorTitle = 'İşlem başarısız') {
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  const run = useCallback(
    async <T,>(action: () => Promise<T>): Promise<T | undefined> => {
      setLoading(true);
      try {
        return await action();
      } catch (error) {
        console.warn(`[DUO] ${errorTitle}:`, error);
        toast.show({ title: errorTitle, message: getErrorMessage(error), type: 'error', duration: 5000 });
        return undefined;
      } finally {
        setLoading(false);
      }
    },
    [errorTitle, toast],
  );

  return [run, loading] as const;
}
