import { useEffect, useRef, useState } from 'react';
import { useTranslation } from '../context/language';

const milestone = 500;

export function KnifeMilestone() {
  const { t } = useTranslation();
  const label = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(milestone);

  useEffect(() => {
    const element = label.current;
    if (!element || !('IntersectionObserver' in window) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.35) return;
      observer.disconnect();
      const start = performance.now();
      function tick(now: number) {
        const progress = Math.min(1, Math.max(0, (now - start) / 2400));
        setCount(Math.floor(milestone * (1 - (1 - progress) ** 2)));
        if (progress < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.35 });
    setCount(0);
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="knife-milestone" ref={label}>
      <span className="sr-only">
        {t(`Meer dan ${milestone} messen geslepen`, `Over ${milestone} knives sharpened`)}
      </span>
      <span aria-hidden="true">
        <strong>{count}+</strong>
        {t('messen geslepen', 'knives sharpened')}
      </span>
    </div>
  );
}
