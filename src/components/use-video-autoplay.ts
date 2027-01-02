import { useEffect, useState } from 'react';

type Connection = EventTarget & { saveData?: boolean; effectiveType?: string };

// Keep the poster and play control available while the initial page is loading.
export function useVideoAutoplay() {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (navigator as Navigator & { connection?: Connection }).connection;
    const update = () => {
      const slow = ['slow-2g', '2g', '3g'].includes(connection?.effectiveType ?? '');
      setAllowed(document.readyState === 'complete' && !document.hidden &&
        !motion.matches && !connection?.saveData && !slow);
    };
    update();
    window.addEventListener('load', update);
    document.addEventListener('visibilitychange', update);
    motion.addEventListener('change', update);
    connection?.addEventListener('change', update);
    return () => {
      window.removeEventListener('load', update);
      document.removeEventListener('visibilitychange', update);
      motion.removeEventListener('change', update);
      connection?.removeEventListener('change', update);
    };
  }, []);
  return allowed;
}
