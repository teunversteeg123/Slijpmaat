import { useEffect, useRef } from 'react';

export function usePageReveal<T extends HTMLElement = HTMLDivElement>() {
  const pageRef = useRef<T>(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page || typeof IntersectionObserver === 'undefined') return;

    const threshold = 0.28;
    const observer = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.intersectionRatio >= threshold).forEach(({ target }, index) => {
        const element = target as HTMLElement;
        element.style.setProperty('--page-reveal-delay', `${Math.min(index, 3) * 85}ms`);
        element.dataset.pageRevealed = '';
        observer.unobserve(element);
      });
    }, { threshold });

    page.querySelectorAll<HTMLElement>('[data-page-reveal]:not([data-page-revealed])')
      .forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return pageRef;
}
