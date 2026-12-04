import { useEffect, useState, type RefObject } from 'react';
import { MessageCircleMore, X } from 'lucide-react';

const EXPAND_DELAY_MS = 4000;

interface HorecaContactWidgetProps {
  whatsappUrl: string;
  protectedSectionRef: RefObject<HTMLElement | null>;
}

export function HorecaContactWidget({ whatsappUrl, protectedSectionRef }: HorecaContactWidgetProps) {
  const [hasWaited, setHasWaited] = useState(false);
  const [isSectionVisible, setIsSectionVisible] = useState(true);
  const [isDismissed, setIsDismissed] = useState(false);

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
      aria-label="Vragen over horeca"
      className="horeca-contact-widget peer-focus-within:invisible fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] right-[max(0.75rem,env(safe-area-inset-right))] z-40 sm:bottom-5 sm:right-5"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Stel je horecavraag via WhatsApp"
        className={`relative flex h-12 items-center justify-end overflow-hidden rounded-full bg-[#3B7F4B] text-white shadow-lg transition-[width] duration-300 ease-out hover:bg-[#315F3B] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#244A30] motion-reduce:transition-none ${isExpanded ? 'w-33' : 'w-12'}`}
      >
        <span aria-hidden="true" className={`pointer-events-none absolute inset-y-0 left-0 right-12 grid place-items-center overflow-hidden whitespace-nowrap pl-3 text-sm font-bold transition-opacity motion-reduce:transition-none ${isExpanded ? 'opacity-100 delay-100' : 'opacity-0'}`}>
          Vragen?
        </span>
        <span className="grid size-12 shrink-0 place-items-center">
          <MessageCircleMore className="size-6" aria-hidden="true" />
        </span>
      </a>
      {isExpanded && (
        <button
          type="button"
          aria-label="Sluit de vragenknop"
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
