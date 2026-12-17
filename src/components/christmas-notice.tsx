import { useEffect, useLayoutEffect, useState, type CSSProperties } from 'react';
import { X } from 'lucide-react';
import { useCookieConsent } from '../context/CookieConsentContext';
import { useTranslation } from '../context/language';

// Announce the break before it begins. The notice expires at midnight Dutch time.
const BREAK_END = Date.parse('2027-01-04T00:00:00+01:00');
const APPEAR_DELAY = 2_000;
const DISMISS_KEY = 'slijpmaat-kerstpauze-2026-gesloten';

function isPreview() {
  return import.meta.env.DEV && new URLSearchParams(window.location.search).has('kerstpreview');
}

export function ChristmasNotice() {
  const { t } = useTranslation();
  const { cookieBannerRef, showBanner } = useCookieConsent();
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [bannerOffset, setBannerOffset] = useState(0);

  useEffect(() => {
    if (dismissed) return;

    const preview = isPreview();
    try {
      if (!preview && window.sessionStorage.getItem(DISMISS_KEY)) return;
    } catch {
      // The close button still works for the current page when storage is disabled.
    }

    if (!preview && Date.now() + APPEAR_DELAY >= BREAK_END) return;

    let hideTimer: number | undefined;
    const showTimer = window.setTimeout(() => {
      const timeLeft = BREAK_END - Date.now();
      if (!preview && timeLeft <= 0) return;
      setVisible(true);
      if (!preview) hideTimer = window.setTimeout(() => setVisible(false), timeLeft);
    }, APPEAR_DELAY);
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, [dismissed]);

  useLayoutEffect(() => {
    const banner = showBanner ? cookieBannerRef.current : null;
    if (!visible || dismissed || !banner) {
      setBannerOffset(0);
      return;
    }

    const measure = () => {
      setBannerOffset(Math.ceil(window.innerHeight - banner.getBoundingClientRect().top + 8));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(banner);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [cookieBannerRef, dismissed, showBanner, visible]);

  function close() {
    setDismissed(true);
    try {
      if (!isPreview()) window.sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // No storage is needed to dismiss the notice on the current page.
    }
  }

  if (!visible || dismissed) return null;

  return (
    <aside
      aria-labelledby="christmas-notice-heading"
      className="christmas-notice"
      style={{ '--cookie-banner-offset': `${bannerOffset}px` } as CSSProperties}
    >
      <button
        type="button"
        onClick={close}
        aria-label={t('Kerstmelding sluiten', 'Dismiss Christmas notice')}
        className="christmas-notice-close"
      >
        <X aria-hidden="true" size={18} />
      </button>
      <div role="status">
        <div className="christmas-notice-heading">
          <div className="grid size-14 shrink-0 place-items-center rounded-xl bg-[#E8EFE8]">
            <img src="/assets/slijpmaat-kerstmascotte.webp" alt="" className="h-14 w-14 object-contain" width={56} height={56} />
          </div>
          <div>
            <h2 id="christmas-notice-heading" className="font-heading text-lg font-bold leading-tight">
              {t('Je Maat heeft kerstpauze', 'We’re taking a Christmas break')}
            </h2>
            <p className="mt-1 text-xs font-medium text-[#526557]">
              {t('Geen slijpbeurten van 23 dec. t/m 3 jan.', 'No sharpening from 23 Dec to 3 Jan')}
            </p>
          </div>
        </div>
        <p className="mt-2.5 text-sm leading-5">
          <strong className="block">{t('We slijpen weer vanaf 4 januari.', 'We’ll start sharpening again on 4 January.')}</strong>
          {t('Bestellen en appen kan gewoon.', 'You can still order and reach us on WhatsApp.')}
        </p>
      </div>
    </aside>
  );
}
