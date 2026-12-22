import { useEffect, useState, type RefObject } from 'react';
import { Phone, X } from 'lucide-react';
import { SLIJPMAAT_INFO } from '../data/siteData';
import { useTranslation } from '../context/language';

const EXPAND_DELAY_MS = 4000;

interface HorecaContactWidgetProps {
  protectedSectionRef: RefObject<HTMLElement | null>;
}

export function HorecaContactWidget({ protectedSectionRef }: HorecaContactWidgetProps) {
  const { t } = useTranslation();
  const [hasWaited, setHasWaited] = useState(false);
  const [isSectionVisible, setIsSectionVisible] = useState(true);
  const [isDismissed, setIsDismissed] = useState(false);
  const [coversAction, setCoversAction] = useState(false);

  useEffect(() => {
    const page = protectedSectionRef.current?.parentElement;
    if (!page || isDismissed) return;

    // Observe the bottom corner occupied by the expanded widget and its close button.
    const actions = page.querySelectorAll('.mates-button, .home-button, .home-faq summary, .home-faq a, #horeca-contact a, [aria-labelledby="zakelijke-prijslijst"]');
    let observer: IntersectionObserver;
    const observeCorner = () => {
      observer?.disconnect();
      const covered = new Set<Element>();
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) covered.add(entry.target);
          else covered.delete(entry.target);
        }
        setCoversAction(covered.size > 0);
      }, { rootMargin: `${110 - window.innerHeight}px 0px 0px ${192 - window.innerWidth}px` });
      actions.forEach(action => observer.observe(action));
    };

    observeCorner();
    window.addEventListener('resize', observeCorner);
    return () => {
      window.removeEventListener('resize', observeCorner);
      observer.disconnect();
    };
  }, [isDismissed, protectedSectionRef]);

  useEffect(() => {
    const section = protectedSectionRef.current;
    if (!section || isDismissed) return;

    const timer = window.setTimeout(() => setHasWaited(true), EXPAND_DELAY_MS);
    const observer = new IntersectionObserver(([entry]) => setIsSectionVisible(entry.isIntersecting));
    observer.observe(section);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [isDismissed, protectedSectionRef]);

  if (isDismissed) return null;

  const isExpanded = hasWaited && !isSectionVisible;

  return (
    <aside
      hidden={coversAction}
      aria-label={t('Vragen over horeca', 'Restaurant enquiries')}
      className="horeca-contact-widget peer-focus-within:invisible fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] right-[max(0.75rem,env(safe-area-inset-right))] z-40 sm:bottom-5 sm:right-5"
    >
      <a
        href={`tel:${SLIJPMAAT_INFO.whatsappNumber}`}
        aria-label={t('Even bellen? Bel Slijpmaat', 'Call us at Slijpmaat')}
        className={`relative flex h-12 items-center justify-end overflow-hidden rounded-full bg-[#3B7F4B] text-white shadow-lg transition-[width] duration-300 ease-out hover:bg-[#315F3B] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#244A30] motion-reduce:transition-none ${isExpanded ? 'w-40' : 'w-12'}`}
      >
        <span aria-hidden="true" className={`pointer-events-none absolute inset-y-0 left-0 right-12 grid place-items-center overflow-hidden whitespace-nowrap pl-3 text-sm font-bold transition-opacity motion-reduce:transition-none ${isExpanded ? 'opacity-100 delay-100' : 'opacity-0'}`}>
          {t('Even bellen?', 'Call us')}
        </span>
        <span className="grid size-12 shrink-0 place-items-center">
          <Phone className="size-6" aria-hidden="true" />
        </span>
      </a>
      {isExpanded && (
        <button
          type="button"
          aria-label={t('Sluit de belknop', 'Close the call button')}
          onClick={() => setIsDismissed(true)}
          className="absolute bottom-[calc(100%+2px)] left-0 grid size-11 cursor-pointer place-items-end justify-items-start rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244A30]"
        >
          <span className="grid size-6 place-items-center rounded-full bg-[#244A30] text-white shadow-sm">
            <X className="size-4" aria-hidden="true" />
          </span>
        </button>
      )}
    </aside>
  );
}
