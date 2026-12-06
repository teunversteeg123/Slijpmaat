import React, { useState, useRef, useEffect } from 'react';
import { PAGE_PATHS } from '../seo';
import { SERVICEGEBIED_FAQS } from '../data/siteData';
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

const serviceMap = '/assets/servicegebied-utrecht-overzicht.svg';
const freeDeliveryThreshold = formatEuroCents(FREE_DELIVERY_THRESHOLD_CENTS).replace(/,00$/, '');

const serviceSteps = [
  {
    number: '01',
    title: 'Aanvraag & afspraak',
    text: 'Stuur een berichtje via WhatsApp of bereken je prijs. We stemmen direct een ophaalmoment af dat jou uitkomt.'
  },
  {
    number: '02',
    title: 'Wij halen ze op',
    text: 'Binnen Utrecht komen we op de fiets langs aan je voordeur of horecakeuken.'
  },
  {
    number: '03',
    title: 'Met de hand geslepen',
    text: 'We kiezen per mes een passende Japanse slijpsteen en werken de snede af op leer.'
  },
  {
    number: '04',
    title: 'Vlijmscherp retour',
    text: 'Doorgaans brengen we je messen binnen 24-48 uur veilig verpakt terug. Betalen kan met contant, Tikkie of een betaalverzoek.'
  },
];

export const ServicegebiedPage: React.FC = () => {
  const whatsappUrl = createWhatsAppUrl('Hoi Teun en Mike, ik heb een vraag over het servicegebied!');

  const [zipInput, setZipInput] = useState('');
  const [searchResult, setSearchResult] = useState<{ status: 'success' | 'warning' | 'info'; text: string } | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [mapZoomed, setMapZoomed] = useState(false);
  const mapDialogRef = useRef<HTMLDialogElement>(null);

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

  const handleCheckZip = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = zipInput.trim().toUpperCase();

    if (!isValidDutchPostcode(clean)) {
      setSearchResult({
        status: 'warning',
        text: 'Vul een geldige Nederlandse postcode in, bijvoorbeeld 3511 of 3511 AB.'
      });
      return;
    }

    const fee = getDeliveryFeeCents(clean, 0, false);

    if (fee === null) {
      setSearchResult({
        status: 'info',
        text: 'Deze postcode valt buiten ons vaste bezorggebied. Je kunt vervoer apart aanvragen.'
      });
      return;
    }

    setSearchResult({
      status: 'success',
      text: fee === 0
        ? 'Voor jouw postcode is ophalen en bezorgen altijd gratis.'
        : `Onder ${freeDeliveryThreshold} betaal je ${formatEuroCents(fee)} voor ophalen en terugbrengen. Vanaf ${freeDeliveryThreshold} is het gratis.`,
    });
  };

  return (
    <div className="overflow-hidden bg-[#FAFAF8]">
      <section className="site-hero site-hero-inset site-hero-servicegebied relative overflow-hidden bg-[#FAFAF8] pb-4 pt-2 sm:pb-8 sm:pt-4 lg:min-h-[580px] lg:pb-12">
        {/* Crisp organic SVG blob in top-right background (geen wazige gloed) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 520 520"
          className="pointer-events-none absolute -right-20 top-4 hidden h-[520px] w-[520px] text-[#E8EFE8] opacity-75 lg:block"
        >
          <path
            fill="currentColor"
            d="M416 72c58 48 88 135 78 213-11 78-62 147-132 181-69 34-157 34-221-4-64-39-104-116-100-193 4-76 53-151 120-194 67-42 197-51 255-3Z"
          />
        </svg>

        <div className="site-hero-grid relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-7 py-6 sm:py-10 lg:min-h-[540px] lg:grid-cols-2 lg:gap-14 lg:py-8 xl:gap-20">
          <div className="site-hero-copy px-4 pt-2! sm:px-6 sm:pt-0! lg:max-w-2xl lg:px-0">
            <h1 className="site-hero-title max-w-3xl font-heading text-4xl font-bold leading-[1.02] tracking-tight text-[#3B7F4B] sm:text-5xl lg:text-5xl xl:text-6xl">
              Messen ophalen en bezorgen in Utrecht
            </h1>
            <p className="site-hero-description mt-5 max-w-2xl text-base leading-7 text-[#657068] sm:text-lg lg:text-xl lg:leading-8">
              Laat je messen ophalen in Utrecht of breng ze zelf langs op afspraak. Ook thuiskoks en horeca uit de rest van Nederland kunnen hun messen in Utrecht brengen en ophalen.
            </p>

            <div className="site-hero-actions mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a href="#postcodecheck" className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-[#E87B5B] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#C95E3E] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#3B7F4B] sm:text-base">
                Check je postcode
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#langskomen-van-buiten-utrecht" className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-[#E87B5B]/20 bg-[#FCEEE8] px-7 py-3.5 text-sm font-bold text-[#C95E3E] transition-colors hover:bg-[#F8DFD6] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#3B7F4B] sm:text-base">
                Langsbrengen op afspraak
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="site-hero-media site-hero-media-wide relative -order-1 mx-auto w-full max-w-xl px-4 sm:px-6 lg:order-1 lg:px-0">
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-5 -left-5 hidden h-40 w-40 rounded-[42%_58%_62%_38%/55%_42%_58%_45%] bg-[#A9C89E] sm:block sm:h-52 sm:w-52" />
            <div className="mobile-media-frame relative aspect-[3/2] overflow-hidden rounded-[2.5rem] border border-[#d9e1d7] bg-[#E8EFE8] shadow-lg">
              <img src="/assets/team/teun-en-mike-samen.webp" alt="Slijpmaat-oprichters Teun en Mike staan naast elkaar voor een groene haag" fetchPriority="high" className="h-full w-full object-cover object-[center_35%]" />
            </div>
          </div>
        </div>
      </section>

      {isMapOpen && (
        <dialog
          ref={mapDialogRef}
          aria-modal="true"
          aria-label="Vergrote kaart van het Slijpmaat-bezorggebied"
          onCancel={() => setIsMapOpen(false)}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsMapOpen(false);
          }}
          className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-[#203728] p-0 text-white backdrop:bg-[#203728]"
        >
          <div className="absolute right-3 top-3 z-10 flex gap-2 sm:right-6 sm:top-6">
            <button type="button" onClick={() => setMapZoomed(value => !value)} aria-pressed={mapZoomed} className="min-h-11 rounded-full bg-white px-4 py-2 text-sm font-bold text-[#244A30] shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              {mapZoomed ? 'Hele kaart' : 'Inzoomen'}
            </button>
            <button
              type="button"
              onClick={() => setIsMapOpen(false)}
              autoFocus
              aria-label="Sluit de vergrote kaart"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-[#244A30] shadow-lg transition-colors hover:bg-[#E8EFE8] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
              Sluiten
            </button>
          </div>
            <div className="h-full w-full overflow-auto pt-16 pb-8" tabIndex={0} aria-label="Kaartweergave, scroll bij ingezoomde kaart">
              <img
                src={serviceMap}
                alt="Vergrote straatkaart van Utrecht met het vaste Slijpmaat-bezorggebied en de gebieden op aanvraag"
                className={mapZoomed ? 'block w-[max(150vw,1100px)] max-w-none' : 'h-full w-full object-contain'}
              />
            </div>
        </dialog>
      )}

      <TrustBar
        items={[
          { icon: <Clock3 className="h-5 w-5 shrink-0 text-[#3B7F4B]" aria-hidden="true" />, text: 'Doorgaans binnen 24-48 uur retour' },
          { icon: <Bike className="h-5 w-5 shrink-0 text-[#3B7F4B]" aria-hidden="true" />, text: 'Ophalen & bezorgen binnen Utrecht' },
        ]}
      />

      <section id="postcodecheck" aria-labelledby="postcodecheck-titel" className="scroll-mt-28 bg-white px-4 pb-6 pt-12 sm:px-6 sm:pt-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 id="postcodecheck-titel" className="font-heading text-3xl font-bold text-[#3B7F4B] sm:text-4xl">Postcodecheck &amp; bezorgtarieven</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#657068]">
            Binnen ons vaste bezorggebied in Utrecht zijn ophalen en terugbrengen gratis vanaf {freeDeliveryThreshold} bestelwaarde. Onder dat bedrag hangt het tarief af van je postcode.
          </p>
          <form onSubmit={handleCheckZip} className="mt-6 min-w-0 rounded-[2rem] border border-[#d9e1d7] bg-[#FAFAF8] p-5 shadow-xs sm:p-7">
            <label htmlFor="service-postcode" className="mb-2 block font-heading text-lg font-bold text-[#244A30]">Jouw postcode</label>
            <div className="flex max-w-xl min-w-0 flex-col gap-3 sm:flex-row">
              <input
                id="service-postcode"
                type="text"
                autoComplete="postal-code"
                maxLength={7}
                placeholder="Bijv. 3511 of 3511 AB"
                value={zipInput}
                onChange={(event) => {
                  setZipInput(event.target.value);
                  setSearchResult(null);
                }}
                className="w-full min-w-0 flex-1 rounded-2xl border border-[#d9e1d7] bg-white px-4 py-3.5 font-mono text-base uppercase text-[#244A30] placeholder-[#657068]/60 focus:border-[#3B7F4B] focus:outline-none focus:ring-2 focus:ring-[#3B7F4B]/20"
              />
              <button type="submit" className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#3B7F4B] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#315F3B]">
                Controleer tarief
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div role="status">
              {searchResult && (
                <p className={`mt-4 rounded-2xl border p-4 text-sm font-semibold leading-relaxed ${searchResult.status === 'warning' ? 'border-[#E87B5B]/30 bg-[#FFF4EF] text-[#C95E3E]' : 'border-[#3B7F4B]/30 bg-[#E8EFE8] text-[#244A30]'}`}>
                  {searchResult.text}
                  {searchResult.status === 'info' && (
                    <> <a href="#langskomen-van-buiten-utrecht" className="underline underline-offset-4">Bekijk hoe langsbrengen werkt.</a></>
                  )}
                </p>
              )}
            </div>
          </form>
        </div>
      </section>

      <section aria-labelledby="servicekaart-titel" className="bg-white py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <h2 id="servicekaart-titel" className="font-heading text-3xl font-bold text-[#3B7F4B] sm:text-4xl">Kaart van het Utrechtse bezorggebied</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#657068]">Groen is ons vaste bezorggebied. In de lichtgroene gebieden kijken we samen wat mogelijk is. Met de postcodecheck hierboven zie je welk tarief voor jouw adres geldt.</p>
        </div>
        <figure className="mx-auto mt-7 max-w-7xl sm:px-6 lg:px-8">
          <button type="button" onClick={(event) => { mapTriggerRef.current = event.currentTarget; setMapZoomed(false); setIsMapOpen(true); }} aria-label="Open de grote servicegebiedkaart op volledig scherm" className="group relative block w-full cursor-zoom-in overflow-hidden bg-[#E8EFE8] sm:rounded-[2rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B7F4B]">
            <img src={serviceMap} alt="Servicegebied rond Utrecht: vaste postcodes in groen; Vleuten, De Meern, Maarssen, De Bilt, Nieuwegein en Houten lichtgroen op aanvraag. Overige gebieden behouden hun kaartkleur." width="1800" height="1100" loading="lazy" className="block h-auto w-full" />
            <span className="absolute right-3 top-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-bold text-[#3B7F4B] shadow-sm sm:right-5 sm:top-5"><Maximize2 className="h-4 w-4" aria-hidden="true" />Vergroot de kaart</span>
          </button>
          <figcaption className="px-5 pt-3 text-sm leading-relaxed text-[#657068] sm:px-0">De kaart is een overzicht; de postcodecheck is leidend. Kaart: <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline">© OpenStreetMap-bijdragers</a> · grenzen: CBS/PDOK 2024.</figcaption>
        </figure>
      </section>

      <OrganicSectionDivider fromColor="#FFFFFF" middleColor="#E8EFE8" toColor="#3B7F4B" variant="scalloped" />

      {/* 6. HOE WERKT DE OPHAALSERVICE (Green section with organic wave dividers matching HomePage) */}
      <section className="relative overflow-hidden bg-[#3B7F4B] px-4 pb-28 pt-20 sm:px-6 sm:pb-36 sm:pt-24 lg:px-8">
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-8 max-w-2xl sm:mb-10">
            <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">Zo werkt ophalen en bezorgen in Utrecht</h2>
          </div>

          <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {serviceSteps.map((step, index) => (
              <li
                key={step.title}
                className="group relative rounded-[1.75rem] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F9E4DE] font-heading text-sm font-bold text-[#C95E3E]">
                    {step.number}
                  </span>
                  {index < serviceSteps.length - 1 ? (
                    <ArrowRight className="hidden h-5 w-5 text-[#A9C89E] transition-transform duration-200 group-hover:translate-x-1 xl:block" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="h-5 w-5 text-[#3B7F4B]" aria-hidden="true" />
                  )}
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-[#3B7F4B]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#657068]">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`${PAGE_PATHS.particulieren}#calculator`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#3B7F4B] transition-colors hover:bg-[#E8EFE8] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white">
              Bereken je prijs als particulier
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <a href={PAGE_PATHS.horeca} className="inline-flex min-h-12 items-center justify-center rounded-full border border-white px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white">
              Bekijk de mogelijkheden voor horeca
            </a>
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#3B7F4B" middleColor="#A9C89E" toColor="#FFFFFF" variant="rolling" mirror />

      <section id="langskomen-van-buiten-utrecht" aria-labelledby="langsbrengen-titel" className="scroll-mt-28 bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 rounded-[2rem] border border-[#d9e1d7] bg-[#E8EFE8] p-5 sm:gap-8 sm:p-8 lg:grid-cols-2 lg:items-start lg:gap-12 lg:p-10">
          <div>
            <h2 id="langsbrengen-titel" className="font-heading text-3xl font-bold text-[#3B7F4B] sm:text-4xl">Messen langsbrengen in Utrecht op afspraak</h2>
            <p className="mt-4 text-base leading-7 text-[#657068]">
              Thuiskoks, chefs en restaurants uit heel Nederland kunnen hun messen zelf brengen en ophalen aan de Gerard Noodtstraat in Utrecht. We werken vanuit huis en spreken vooraf met je af wanneer je kunt langskomen.
            </p>
            <a href={createWhatsAppUrl('Hoi Teun en Mike, ik wil graag een afspraak maken om mijn messen in Utrecht te brengen en later op te halen.')} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#244A30] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#203728] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#244A30]">
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              Plan een afspraak via WhatsApp
            </a>
          </div>
          <ol className="list-decimal space-y-3 rounded-2xl border border-[#d9e1d7] bg-white py-5 pl-10 pr-5 text-sm leading-6 text-[#657068] marker:font-bold marker:text-[#3B7F4B] sm:text-base">
            <li><strong className="text-[#244A30]">Spreek een moment af.</strong> Geef door hoeveel messen je hebt en wanneer je ze nodig hebt.</li>
            <li><strong className="text-[#244A30]">Breng je messen.</strong> Geef ze persoonlijk af bij Teun of Mike.</li>
            <li><strong className="text-[#244A30]">Haal ze weer op.</strong> We spreken vooraf af wanneer je je geslepen messen kunt ophalen.</li>
          </ol>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center sm:mb-12">
            <h2 className="font-heading text-3xl font-bold text-[#3B7F4B] sm:text-4xl">Vragen over ophalen, bezorgen en langsbrengen</h2>
          </div>

          <div className="space-y-3.5">
            {SERVICEGEBIED_FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-[#d9e1d7] bg-[#FAFAF8] transition-colors hover:border-[#3B7F4B]/40"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between p-5 text-left font-heading text-base font-bold text-[#3B7F4B] sm:p-6 sm:text-lg cursor-pointer"
                    aria-expanded={isOpen}
                    aria-controls={`servicegebied-faq-${index}`}
                  >
                    <span>{faq.q}</span>
                    <span className={`ml-4 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#3B7F4B] shadow-2xs transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}>
                      <Plus className="h-5 w-5" />
                    </span>
                  </button>
                    <div
                      id={`servicegebied-faq-${index}`}
                      hidden={!isOpen}
                      className="border-t border-[#d9e1d7]/60 px-5 pb-6 pt-3 sm:px-6"
                    >
                      <p className="text-sm leading-relaxed text-[#657068] sm:text-base">
                        {faq.a}
                      </p>
                    </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#FFFFFF" middleColor="#F9E4DE" toColor="#E87B5B" variant="calm" />

      {/* 8. BOTTOM CONTACT BANNER with top and bottom wave dividers (Matching HomePage) */}
      <section id="service-contact" className="relative scroll-mt-20 overflow-hidden bg-[#E87B5B] px-4 pb-24 pt-20 text-white sm:px-6 sm:pb-32 sm:pt-28 lg:px-8">
        <div className="relative z-10 mx-auto max-w-7xl">
          <h2 className="max-w-5xl font-heading text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
            Vraag het direct aan je Maat
          </h2>
          <p className="mt-6 max-w-4xl text-lg leading-relaxed text-white/95 sm:text-xl">
            Wil je vervoer buiten het vaste bezorggebied aanvragen? Stuur je postcode en het aantal messen via WhatsApp. Dan laten we weten of vervoer mogelijk is en wat het kost.
          </p>

          <div className="mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[72px] items-center justify-between gap-4 rounded-full bg-white px-7 py-4 font-heading text-lg font-bold text-[#3B7F4B] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFF7F3] hover:shadow-lg sm:px-10 sm:text-xl"
            >
              <span>Stuur je Maat een appje</span>
              <MessageCircle className="h-8 w-8 shrink-0 text-[#3B7F4B] transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
            </a>
            <a
              href="tel:+31682074967"
              className="group inline-flex min-h-[72px] items-center justify-between gap-4 rounded-full bg-white px-7 py-4 font-heading text-lg font-bold text-[#3B7F4B] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFF7F3] hover:shadow-lg sm:px-10 sm:text-xl"
            >
              <span>Bel je Maat</span>
              <Phone className="h-8 w-8 shrink-0 text-[#3B7F4B] transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#E87B5B" middleColor="#F9E4DE" toColor="#FFFFFF" variant="scalloped" mirror />
    </div>
  );
};
