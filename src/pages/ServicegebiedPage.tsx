import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from '../context/language';
import { SERVICEGEBIED_FAQS } from '../data/siteData';
import { EN_SERVICEGEBIED_FAQS } from '../data/site-data-en';
import { FREE_DELIVERY_THRESHOLD_CENTS, getDeliveryFeeCents, isValidDutchPostcode } from '../data/delivery';
import { OrganicSectionDivider } from '../components/OrganicSectionDivider';
import { TrustBar } from '../components/TrustBar';
import { createWhatsAppUrl } from '../utils/contact';
import { formatEuroCents } from '../utils/format';
import {
  MapPin,
  Clock3,
  CheckCircle2,
  MessageCircle,
  ArrowRight,
  ArrowDown,
  Phone,
  Bike,
  Plus,
  X,
  Maximize2
} from 'lucide-react';

type PostcodeResult = { status: 'warning' } | { status: 'info' } | { status: 'success'; fee: number };

export const ServicegebiedPage: React.FC = () => {
  const { t, paths, language } = useTranslation();
  const serviceMap = t('/assets/servicegebied-utrecht-overzicht.svg', '/assets/servicegebied-utrecht-overzicht-en.svg');
  const freeDeliveryThreshold = formatEuroCents(FREE_DELIVERY_THRESHOLD_CENTS, language).replace(/[,.]00$/, '');
  const faqs = language === 'en' ? EN_SERVICEGEBIED_FAQS : SERVICEGEBIED_FAQS;
  const serviceSteps = [
    {
      number: '01',
      title: t('Aanvraag & afspraak', 'Request and arrange a time'),
      text: t(
        'Stuur een berichtje via WhatsApp of bereken je prijs. We stemmen direct een ophaalmoment af dat jou uitkomt.',
        'Message us on WhatsApp or calculate your price. We’ll agree a convenient collection time with you.',
      )
    },
    {
      number: '02',
      title: t('Wij halen ze op', 'We collect your knives'),
      text: t('Binnen Utrecht komen we op de fiets langs aan je voordeur of horecakeuken.', 'Within Utrecht, we cycle to your home or professional kitchen.')
    },
    {
      number: '03',
      title: t('Met de hand geslepen', 'Sharpened by hand'),
      text: t(
        'We kiezen per mes een passende Japanse slijpsteen en werken de snede af op leer.',
        'We choose a suitable Japanese whetstone for each knife and finish the edge on leather.',
      )
    },
    {
      number: '04',
      title: t('Vlijmscherp retour', 'Back to you sharp'),
      text: t(
        'Doorgaans brengen we je messen binnen 24-48 uur veilig verpakt terug. Betalen kan met contant, Tikkie of een betaalverzoek.',
        'We usually return your knives safely wrapped within 24–48 hours. You can pay in cash, via Tikkie or with a payment request.',
      )
    },
  ];
  const whatsappUrl = createWhatsAppUrl(t('Hoi Teun en Mike, ik heb een vraag over het servicegebied!', 'Hi Teun and Mike, I have a question about your service area!'));

  const [zipInput, setZipInput] = useState('');
  const [searchResult, setSearchResult] = useState<PostcodeResult | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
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

  const handleCheckZip = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = zipInput.trim().toUpperCase();

    if (!isValidDutchPostcode(clean)) {
      setSearchResult({ status: 'warning' });
      return;
    }

    const fee = getDeliveryFeeCents(clean, 0, false);

    setSearchResult(fee === null ? { status: 'info' } : { status: 'success', fee });
  };

  const getSearchResultText = (result: PostcodeResult) => {
    if (result.status === 'warning') {
      return t(
        'Vul een geldige Nederlandse postcode in, bijvoorbeeld 3511 of 3511 AB.',
        'Enter a valid Dutch postcode, such as 3511 or 3511 AB.',
      );
    }
    if (result.status === 'info') {
      return t(
        'Deze postcode valt buiten ons vaste bezorggebied. Je kunt vervoer apart aanvragen.',
        'This postcode is outside our regular delivery area. Contact us to ask about transport.',
      );
    }
    if (result.fee === 0) {
      return t('Voor jouw postcode is ophalen en bezorgen altijd gratis.', 'Collection and delivery are always free for your postcode.');
    }
    const formattedFee = formatEuroCents(result.fee, language);
    return t(
      `Onder ${freeDeliveryThreshold} betaal je ${formattedFee} voor ophalen en terugbrengen. Vanaf ${freeDeliveryThreshold} is het gratis.`,
      `Collection and delivery cost ${formattedFee} on orders under ${freeDeliveryThreshold}. It’s free on orders of ${freeDeliveryThreshold} or more.`,
    );
  };

  return (
    <div className="home area">
      <section className="home-hero">
        <div className="home-width area-intro">
          <div className="mates-intro">
            <h1>
              {t('Messen ophalen en bezorgen in Utrecht', 'Knife collection and delivery in Utrecht')}
            </h1>
            <p>
              {t(
                'Laat je messen ophalen in Utrecht of breng ze zelf langs op afspraak. Ook thuiskoks en horeca uit de rest van Nederland kunnen hun messen in Utrecht brengen en ophalen.',
                'Have your knives collected in Utrecht or drop them off by appointment. Home cooks and restaurants from anywhere in the Netherlands can drop off and collect knives in Utrecht.',
              )}
            </p>

            <div className="mates-actions">
              <a href="#postcodecheck" className="mates-button">
                {t('Check je postcode', 'Check your postcode')}
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#langskomen-van-buiten-utrecht" className="mates-app">
                {t('Langsbrengen op afspraak', 'Drop off by appointment')}
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="home-photo area-portrait">
            <img
              src="/assets/web/samen.webp"
              alt={t("Slijpmaat-oprichters Teun en Mike staan naast elkaar voor een groene haag", 'Slijpmaat founders Teun and Mike stand together in front of a green hedge')}
              width="1100"
              height="730"
              fetchPriority="high"
            />
            <div className="mates-rays" aria-hidden="true"><i /><i /><i /></div>
            <img className="home-signature" src="/assets/over-ons/mike-en-teun-handtekening.png" width="640" height="160" alt="" />
          </div>
        </div>
      </section>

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

      <TrustBar
        className="home-trust"
        items={[
          {
            icon: <Clock3 aria-hidden="true" />,
            text: <>{t('Vaak binnen', 'Often back within')} <strong>{t('24 tot 48 uur weer retour', '24 to 48 hours')}</strong></>,
          },
          {
            icon: <Bike aria-hidden="true" />,
            text: <>{t('Ophalen & bezorgen', 'Collection & delivery')} <strong>{t('binnen Utrecht', 'within Utrecht')}</strong></>,
          },
        ]}
      />

      <OrganicSectionDivider fromColor="#FAFAF8" middleColor="#E8EFE8" toColor="#FFFFFF" variant="calm" />

      <section id="postcodecheck" aria-labelledby="postcodecheck-titel" className="home-block area-check scroll-mt-28">
        <div className="home-width area-pair">
          <div>
            <h2 id="postcodecheck-titel">{t('Postcodecheck & bezorgtarieven', 'Postcode checker & delivery fees')}</h2>
            <p className="home-description">
              {t(
                'Binnen ons vaste bezorggebied in Utrecht zijn ophalen en terugbrengen gratis vanaf ',
                'Within our regular Utrecht delivery area, collection and delivery are free on orders of ',
              )}{freeDeliveryThreshold}{t(' bestelwaarde. Onder dat bedrag hangt het tarief af van je postcode.', ' or more. Below that amount, the fee depends on your postcode.')}
            </p>
          </div>
          <form onSubmit={handleCheckZip} className="area-form">
            <label htmlFor="service-postcode">
              <MapPin size={24} aria-hidden="true" />
              {t('Jouw postcode', 'Your postcode')}
            </label>
            <div className="area-fields">
              <input
                id="service-postcode"
                type="text"
                autoComplete="postal-code"
                maxLength={7}
                placeholder={t("Bijv. 3511 of 3511 AB", 'E.g. 3511 or 3511 AB')}
                value={zipInput}
                onChange={(event) => {
                  setZipInput(event.target.value);
                  setSearchResult(null);
                }}
                aria-invalid={searchResult?.status === 'warning'}
                aria-describedby={searchResult ? 'postcode-result' : undefined}
              />
              <button type="submit" className="home-button">
                {t('Controleer tarief', 'Check delivery fee')}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div id="postcode-result" role="status">
              {searchResult && (
                <p data-status={searchResult.status}>
                  {getSearchResultText(searchResult)}
                  {searchResult.status === 'info' && (
                    <> <a href="#langskomen-van-buiten-utrecht" className="underline underline-offset-4">{t('Bekijk hoe langsbrengen werkt.', 'See how drop-off works.')}</a></>
                  )}
                </p>
              )}
            </div>
          </form>
        </div>
      </section>

      <section aria-labelledby="servicekaart-titel" className="home-block area-map">
        <div className="home-width area-pair">
          <h2 id="servicekaart-titel">{t('Kaart van het Utrechtse bezorggebied', 'Map of the Utrecht delivery area')}</h2>
          <p className="home-description">{t(
            'Groen is ons vaste bezorggebied. In de lichtgroene gebieden kijken we samen wat mogelijk is. Met de postcodecheck hierboven zie je welk tarief voor jouw adres geldt.',
            'Green shows our regular delivery area. For light green areas, contact us to discuss what’s possible. The postcode checker above shows the fee for your address.',
          )}</p>
        </div>
        <figure className="home-width">
          <button
            type="button"
            ref={mapTriggerRef}
            onClick={() => { setMapZoomed(false); setIsMapOpen(true); }}
            aria-label={t("Open de grote servicegebiedkaart op volledig scherm", 'Open the full-screen service area map')}
            aria-haspopup="dialog"
            className="area-map-view"
          >
            <img src={t('/assets/web/kaart.webp', '/assets/web/kaart-en.webp')} alt={t(
              "Servicegebied rond Utrecht: vaste postcodes in groen; Vleuten, De Meern, Maarssen, De Bilt, Nieuwegein en Houten lichtgroen op aanvraag. Overige gebieden behouden hun kaartkleur.",
              'Utrecht service area. The regular delivery area is green. Vleuten, De Meern, Maarssen, De Bilt, Nieuwegein and Houten are light green and served on request. The rest of the map is unshaded.',
            )} width="1800" height="1100" loading="lazy" className="block h-auto w-full" />
            <span><Maximize2 className="h-4 w-4" aria-hidden="true" />{t('Vergroot de kaart', 'Enlarge the map')}</span>
          </button>
          <figcaption className="pt-3 text-sm leading-relaxed text-[#657068]">{t('De kaart is een overzicht; de postcodecheck is leidend. Kaart: ', 'The map is a guide. Use the postcode checker to confirm your fee. Map: ')}<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline">{t('© OpenStreetMap-bijdragers', '© OpenStreetMap contributors')}</a>{t(' · grenzen: CBS/PDOK 2024.', ' · boundaries: CBS/PDOK 2024.')}</figcaption>
        </figure>
      </section>

      <OrganicSectionDivider fromColor="#FFFFFF" middleColor="#E8EFE8" toColor="#3B7F4B" variant="scalloped" />

      <section className="home-block home-steps area-steps">
        <div className="home-width">
          <h2 className="mb-10 max-w-3xl">{t('Zo werkt ophalen en bezorgen in Utrecht', 'How collection and delivery in Utrecht work')}</h2>

          <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {serviceSteps.map((step, index) => (
              <li key={step.title} className="group">
                <div className="flex items-center justify-between">
                  <span className="home-number">
                    {step.number}
                  </span>
                  {index < serviceSteps.length - 1 ? (
                    <ArrowRight className="hidden h-5 w-5 text-[#A9C89E] transition-transform duration-200 group-hover:translate-x-1 xl:block" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="h-5 w-5 text-[#3B7F4B]" aria-hidden="true" />
                  )}
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="area-links">
            <a href={`${paths.particulieren}#calculator`} className="home-button">
              {t('Bereken je prijs als particulier', 'Calculate your price for home sharpening')}
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <a href={paths.horeca} className="home-button">
              {t('Bekijk de mogelijkheden voor horeca', 'See sharpening for restaurants')}
            </a>
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#3B7F4B" middleColor="#A9C89E" toColor="#FFFFFF" variant="rolling" mirror />

      <section id="langskomen-van-buiten-utrecht" aria-labelledby="langsbrengen-titel" className="home-block area-drop scroll-mt-28">
        <div className="home-width area-pair">
          <div>
            <h2 id="langsbrengen-titel">{t('Messen langsbrengen in Utrecht op afspraak', 'Drop off your knives in Utrecht by appointment')}</h2>
            <p className="home-description">
              {t(
                'Thuiskoks, chefs en restaurants uit heel Nederland kunnen hun messen zelf brengen en ophalen aan de Gerard Noodtstraat in Utrecht. We werken vanuit huis en spreken vooraf met je af wanneer je kunt langskomen.',
                'Home cooks, chefs and restaurants from anywhere in the Netherlands can drop off and collect knives on Gerard Noodtstraat in Utrecht. We work from home, so we arrange a time before you come by.',
              )}
            </p>
            <a href={createWhatsAppUrl(t(
              'Hoi Teun en Mike, ik wil graag een afspraak maken om mijn messen in Utrecht te brengen en later op te halen.',
              'Hi Teun and Mike, I’d like to arrange to drop off my knives in Utrecht and collect them later.',
            ))} target="_blank" rel="noopener noreferrer" className="home-button">
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              {t('Plan een afspraak via WhatsApp', 'Book a time via WhatsApp')}
            </a>
          </div>
          <ol role="list">
            <li><strong className="text-[#244A30]">{t('Spreek een moment af.', 'Agree a time.')}</strong>{t(' Geef door hoeveel messen je hebt en wanneer je ze nodig hebt.', ' Tell us how many knives you have and when you need them.')}</li>
            <li><strong className="text-[#244A30]">{t('Breng je messen.', 'Bring your knives.')}</strong>{t(' Geef ze persoonlijk af bij Teun of Mike.', ' Hand them directly to Teun or Mike.')}</li>
            <li><strong className="text-[#244A30]">{t('Haal ze weer op.', 'Collect your knives.')}</strong>{t(' We spreken vooraf af wanneer je je geslepen messen kunt ophalen.', ' We’ll agree when you can pick up your sharpened knives.')}</li>
          </ol>
        </div>
      </section>

      <section className="home-block home-faq area-faq">
        <div className="home-width grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <h2>{t('Vragen over ophalen, bezorgen en langsbrengen', 'Questions about collection, delivery and drop-off')}</h2>
          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.q} className="area-answer">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={`servicegebied-faq-${index}`}
                  >
                    <span>{faq.q}</span>
                    <Plus size={20} aria-hidden="true" />
                  </button>
                  <div id={`servicegebied-faq-${index}`} hidden={!isOpen}>
                    <p>{faq.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#FFFFFF" middleColor="#F9E4DE" toColor="#E87B5B" variant="calm" />

      <section id="service-contact" className="relative scroll-mt-20 overflow-hidden bg-[#E87B5B] px-4 pb-24 pt-20 text-white sm:px-6 sm:pb-32 sm:pt-28 lg:px-8">
        <div className="relative z-10 mx-auto max-w-7xl">
          <h2 className="max-w-5xl font-heading text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
            {t('Vraag het direct aan je Maat', 'Ask us directly')}
          </h2>
          <p className="mt-6 max-w-4xl text-lg leading-relaxed text-white/95 sm:text-xl">
            {t(
              'Wil je vervoer buiten het vaste bezorggebied aanvragen? Stuur je postcode en het aantal messen via WhatsApp. Dan laten we weten of vervoer mogelijk is en wat het kost.',
              'Need transport outside the regular delivery area? Send us your postcode and the number of knives on WhatsApp. We’ll tell you if we can arrange transport and what it would cost.',
            )}
          </p>

          <div className="mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[72px] items-center justify-between gap-4 rounded-full bg-white px-7 py-4 font-heading text-lg font-bold text-[#3B7F4B] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFF7F3] hover:shadow-lg sm:px-10 sm:text-xl"
            >
              <span>{t('Stuur je Maat een appje', 'Message us on WhatsApp')}</span>
              <MessageCircle className="h-8 w-8 shrink-0 text-[#3B7F4B] transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
            </a>
            <a
              href="tel:+31682074967"
              className="group inline-flex min-h-[72px] items-center justify-between gap-4 rounded-full bg-white px-7 py-4 font-heading text-lg font-bold text-[#3B7F4B] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFF7F3] hover:shadow-lg sm:px-10 sm:text-xl"
            >
              <span>{t('Bel je Maat', 'Call us')}</span>
              <Phone className="h-8 w-8 shrink-0 text-[#3B7F4B] transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#E87B5B" middleColor="#F9E4DE" toColor="#FFFFFF" variant="scalloped" mirror />
    </div>
  );
};
