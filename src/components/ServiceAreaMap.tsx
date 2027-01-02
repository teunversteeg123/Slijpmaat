import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Map as MapIcon, Maximize2, X } from 'lucide-react';
import { useTranslation } from '../context/language';
import { getDeliveryFeeCents, SERVICE_AREA_GROUPS } from '../data/delivery';
import { formatEuroCents } from '../utils/format';

type District = typeof SERVICE_AREA_GROUPS[number];
const districtName = (group: District) => group.district.split(' · ')[0].split(' & ')[0];

type ServiceAreaMapProps = {
  onPick: (postcode: string) => void;
  threshold: string;
};

export function ServiceAreaMap({ onPick, threshold }: ServiceAreaMapProps) {
  const { t, language } = useTranslation();
  const serviceMap = t('/assets/servicegebied-utrecht-overzicht.svg', '/assets/servicegebied-utrecht-overzicht-en.svg');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [district, setDistrict] = useState<District | null>(null);
  const pickerToggle = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [mapZoomed, setMapZoomed] = useState(false);
  const mapDialogRef = useRef<HTMLDialogElement>(null);
  const mapViewportRef = useRef<HTMLDivElement>(null);
  const mapTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isMapOpen) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMapOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    mapDialogRef.current?.showModal();
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      mapDialogRef.current?.close();
      document.removeEventListener('keydown', handleKeyDown);
      mapTriggerRef.current?.focus();
    };
  }, [isMapOpen]);

  useEffect(() => {
    const viewport = mapViewportRef.current;
    if (!viewport || !mapZoomed) return;
    // Both language versions place Utrecht in the middle of the map.
    viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
    viewport.scrollTop = (viewport.scrollHeight - viewport.clientHeight) / 2;
  }, [mapZoomed]);

  useEffect(() => {
    if (pickerOpen) heading.current?.focus({ preventScroll: true });
  }, [pickerOpen, district]);

  function closePicker() {
    setPickerOpen(false);
    setDistrict(null);
    pickerToggle.current?.focus({ preventScroll: true });
  }

  return (
    <figure className="area-map" onKeyDown={event => {
      if (event.key === 'Escape' && pickerOpen) closePicker();
    }}>
      <div className="area-atlas">
        <div className="area-stage" data-picker={pickerOpen}>
          <button
            type="button"
            ref={mapTriggerRef}
            onClick={() => { setMapZoomed(false); setIsMapOpen(true); }}
            aria-label={t('Vergroot de kaart van ons bezorggebied', 'Enlarge the delivery area map')}
            aria-haspopup="dialog"
            disabled={pickerOpen}
            aria-hidden={pickerOpen}
            className="area-map-view"
          >
            <img
              src={t('/assets/web/kaart.webp', '/assets/web/kaart-en.webp')}
              srcSet={t('/assets/web/kaart-960.webp 960w, /assets/web/kaart.webp 1500w', '/assets/web/kaart-en-960.webp 960w, /assets/web/kaart-en.webp 1500w')}
              sizes="(max-width: 640px) 90vw, (max-width: 1023px) 608px, min(48vw, 660px)"
              alt={t(
                'Utrecht in groen. In Vleuten, De Meern, Maarssen, De Bilt, Nieuwegein en Houten is vervoer op aanvraag.',
                'Utrecht in green. Transport to Vleuten, De Meern, Maarssen, De Bilt, Nieuwegein and Houten is on request.',
              )} width="1800" height="1100" fetchPriority="high" />
            <span><Maximize2 size={18} aria-hidden="true" /></span>
          </button>

          {pickerOpen && (
            <div className="area-picker" key={district?.district ?? 'districts'}>
              <div className="area-picker-title">
                <h2 tabIndex={-1} ref={heading}>{district ? districtName(district) : t('Kies je wijk', 'Choose your district')}</h2>
                {district && (
                  <button type="button" className="home-link" onClick={() => setDistrict(null)}>
                    <ArrowLeft size={16} aria-hidden="true" /> {t('Alle wijken', 'All districts')}
                  </button>
                )}
              </div>
              {district ? (
                <>
                  <p>{t(`Bezorgtarief bij bestellingen onder ${threshold}`, `Delivery fees for orders under ${threshold}`)}</p>
                  <div className="area-choices">
                    {district.postcodes.map(code => {
                      const fee = getDeliveryFeeCents(code, 0, false);
                      return (
                        <button key={code} type="button" onClick={() => {
                          closePicker();
                          onPick(code);
                        }}>
                          {code}
                          <span>{fee === null ? t('Op aanvraag', 'On request') : fee === 0 ? t('Gratis', 'Free') : formatEuroCents(fee, language)}</span>
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : (
                <div className="area-choices">
                  {SERVICE_AREA_GROUPS.map(group => (
                    <button key={group.district} type="button" onClick={() => setDistrict(group)}>
                      {districtName(group)}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="area-legend">
          {pickerOpen ? (
            <span className="area-hint">{district ? t('Kies je postcode voor details', 'Choose a postcode for details') : t('Bekijk de tarieven per wijk', 'Check fees by district')}</span>
          ) : (
            <>
              <span>{t('Vast gebied', 'Regular area')}</span>
              <span>{t('Op aanvraag', 'On request')}</span>
            </>
          )}
          <button ref={pickerToggle} type="button" className="home-link" aria-expanded={pickerOpen}
            onClick={() => pickerOpen ? closePicker() : setPickerOpen(true)}>
            {pickerOpen ? <><MapIcon size={16} aria-hidden="true" />{t('Toon kaart', 'Show map')}</>
              : <>{t('Kies je wijk', 'Districts')}<ArrowRight size={16} aria-hidden="true" /></>}
          </button>
        </div>
      </div>
      <figcaption>
        {t('Indicatieve kaart', 'Indicative map')} · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">{t('© OpenStreetMap-bijdragers', '© OpenStreetMap contributors')}</a> · CBS/PDOK 2024
      </figcaption>

      {isMapOpen && (
        <dialog
          ref={mapDialogRef}
          aria-modal="true"
          aria-label={t("Vergrote kaart van het Slijpmaat-bezorggebied", 'Enlarged map of the Slijpmaat delivery area')}
          onCancel={() => setIsMapOpen(false)}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsMapOpen(false);
          }}
          className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-[#203728] p-0 text-white backdrop:bg-[#203728]"
        >
          <div className="absolute right-3 top-3 z-10 flex gap-2 sm:right-6 sm:top-6">
            <button type="button" onClick={() => setMapZoomed(value => !value)} aria-pressed={mapZoomed} className="min-h-11 rounded-full bg-white px-4 py-2 text-sm font-bold text-[#244A30] shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              {mapZoomed ? t('Hele kaart', 'Show full map') : t('Inzoomen', 'Zoom in')}
            </button>
            <button
              type="button"
              onClick={() => setIsMapOpen(false)}
              autoFocus
              aria-label={t("Sluit de vergrote kaart", 'Close the enlarged map')}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-[#244A30] shadow-lg transition-colors hover:bg-[#E8EFE8] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
              {t('Sluiten', 'Close')}
            </button>
          </div>
          <div
            ref={mapViewportRef}
            className="absolute inset-x-0 bottom-4 top-16 overflow-auto sm:top-20"
            tabIndex={0}
            aria-label={t("Kaartweergave, scroll bij ingezoomde kaart", 'Map view. Scroll to move around when zoomed in.')}
          >
            <img
              src={serviceMap}
              alt={t(
                "Vergrote straatkaart van Utrecht met het vaste Slijpmaat-bezorggebied en de gebieden op aanvraag",
                'Enlarged street map of Utrecht showing the regular Slijpmaat delivery area and areas served on request',
              )}
              width={1800}
              height={1100}
              className={mapZoomed ? 'block w-[max(150vw,1100px)] max-w-none' : 'h-full w-full object-contain'}
            />
          </div>
        </dialog>
      )}
    </figure>
  );
}
