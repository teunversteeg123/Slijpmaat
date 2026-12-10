import { useEffect, useRef } from 'react';

export function usePageReveal<T extends HTMLElement = HTMLDivElement>() {
  const pageRef = useRef<T>(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page || typeof IntersectionObserver === 'undefined') return;

    const mobile = window.matchMedia('(width < 40rem)').matches;
    const observer = new IntersectionObserver((entries) => {
      let staggerIndex = 0;
      entries.forEach(({ target, intersectionRatio }) => {
        const element = target as HTMLElement;
        const startsEarly = mobile || element.dataset.pageReveal === 'step';
        if (intersectionRatio < (startsEarly ? 0.04 : 0.28)) return;
        if (!startsEarly) {
          element.style.setProperty('--page-reveal-delay', `${Math.min(staggerIndex++, 3) * 85}ms`);
        }
        element.dataset.pageRevealed = '';
        observer.unobserve(element);
      });
    }, { threshold: mobile ? 0.04 : [0.04, 0.28] });

    page.querySelectorAll<HTMLElement>('[data-page-reveal]:not([data-page-revealed])')
      .forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return pageRef;
}
