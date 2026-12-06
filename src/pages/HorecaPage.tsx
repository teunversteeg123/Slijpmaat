import React, { useRef } from 'react';
import { useTranslation } from '../context/language';
import { getPrices } from '../data/site-data-en';
import { OrganicSectionDivider } from '../components/OrganicSectionDivider';
import { HeroVideo } from '../components/HeroVideo';
import { ResultatenSlider } from '../components/ResultatenSlider';
import { ZakelijkFormulier } from '../components/ZakelijkFormulier';
import { TrustBar } from '../components/TrustBar';
import { HorecaContactWidget } from '../components/HorecaContactWidget';
import { createWhatsAppUrl } from '../utils/contact';
import { formatEuro } from '../utils/format';
import {
  ArrowRight,
  Clock3,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  FileText,
  Plus,
} from 'lucide-react';

export const HorecaPage: React.FC = () => {
  const { t, language } = useTranslation();
  const whatsappUrl = createWhatsAppUrl(t(
    'Hoi Slijpmaat, ik wil graag overleggen over het slijpen van onze horecamessen.',
    'Hi Slijpmaat, I’d like to discuss sharpening the knives in our professional kitchen.',
  ));
  const quoteSectionRef = useRef<HTMLElement>(null);

  const prices = getPrices(language);
  const businessBasePrices = [prices.small, prices.normal, prices.large, prices.extraLarge];

  // 3 Korte stappen vooraf (Warm cream #F7F4EC)
  const stepsBefore = [
    {
      num: '1',
      title: t('Aanmelden & afstemmen', 'Get in touch and tell us what you need'),
      text: t(
        'Geef via het formulier of WhatsApp door hoeveel messen jullie hebben en welk haal- of brengmoment jullie voorkeur heeft.',
        'Use the form or WhatsApp to tell us how many knives you have and when you’d prefer to drop them off or have them collected.',
      ),
    },
    {
      num: '2',
      title: t('Brengen of lokale service', 'Drop-off or local collection'),
      text: t(
        'Horecaklanten uit heel Nederland kunnen op afspraak in Utrecht langskomen. Binnen Utrecht stemmen we desgewenst een haal- en brengmoment af.',
        'Restaurants anywhere in the Netherlands can bring their knives to Utrecht by appointment. Within Utrecht, we can arrange collection and return delivery.',
      ),
    },
    {
      num: '3',
      title: t('Scherp volgens afspraak', 'Sharp and back on schedule'),
      text: t(
        'Doorgaans leveren we de messen binnen 24 tot 48 uur weer vlijmscherp af, volgens de vooraf afgestemde planning en prijs.',
        'We usually return your knives within 24 to 48 hours, sharpened and ready to use. We agree the timing and price in advance.',
      ),
    },
  ];

  // 4 Stappen in de groene sectie (Na je aanvraag)
  const postOrderSteps = [
    {
      step: '1',
      title: t('Snel voorstel & planning', 'A clear quote and schedule'),
      desc: t(
        'Je ontvangt van Teun of Mike een helder voorstel en samen stemmen we de planning en de passende haal- of brengroute af.',
        'Teun or Mike sends you a clear quote and works with you to arrange the timing and the right collection or drop-off option.',
      ),
      icon: Clock3,
    },
    {
      step: '2',
      title: t('Brengen, ophalen of lokale service', 'Drop-off and collection in Utrecht'),
      desc: t(
        'Horecaklanten kunnen hun messen op afspraak in Utrecht brengen en ophalen. Binnen Utrecht is ook lokale haal- en brengservice mogelijk.',
        'Restaurants can drop off and collect knives in Utrecht by appointment. Local collection and return delivery are also available within Utrecht.',
      ),
      icon: MapPin,
    },
    {
      step: '3',
      title: t('Handmatig geslepen', 'Sharpened by hand'),
      desc: t(
        'Handmatig geslepen op Japanse slijpstenen van Shapton, met controle over slijphoek, profiel en materiaalafname.',
        'We sharpen by hand on Japanese Shapton whetstones, controlling the angle, blade profile and how much steel we remove.',
      ),
      icon: ShieldCheck,
    },
    {
      step: '4',
      title: t('Retour & betaling', 'Return and payment'),
      desc: t(
        'Je messen weer op tijd op de snijplank. Betaalwijze en eventuele factuurgegevens stemmen we vooraf duidelijk af.',
        'Get your knives back in time for service. We agree the payment method and any invoicing details with you in advance.',
      ),
      icon: FileText,
    },
  ];

  const appointmentSteps = [
    { title: t('Vertel wat je wilt laten slijpen', 'Tell us what you’d like sharpened'), text: t(
      'Geef het aantal messen, de soorten messen en eventuele schade door. Noem ook wanneer je de messen weer nodig hebt.',
      'Let us know how many knives you have, what types they are and whether there’s any damage. Tell us when you need them back.',
    ) },
    { title: t('Breng je messen naar Utrecht', 'Bring your knives to Utrecht'), text: t(
      'Kies ‘Zelf langskomen’ in het formulier. We spreken samen af wanneer je de messen brengt.',
      'Choose ‘Drop off in Utrecht’ in the form. We’ll arrange a time for you to bring your knives.',
    ) },
    { title: t('Haal je messen weer op', 'Collect your knives'), text: t(
      'We bevestigen het ophaalmoment vooraf, zodat je weet wanneer de messen weer beschikbaar zijn voor je keuken.',
      'We confirm the collection time in advance so you know when the knives will be back in your kitchen.',
    ) },
  ];

  // 5 Veelgestelde vragen voor Horeca & Horecaklanten
  const faqs = [
    {
      question: t('Kunnen jullie het ophalen rond onze service plannen?', 'Can you arrange collection around our service?'),
      answer: t(
        'Binnen Utrecht kunnen we een haal- en brengmoment afstemmen op jullie service. Kom je van buiten Utrecht, dan kun je de messen op afspraak in Utrecht brengen en ophalen. We spreken de planning altijd vooraf duidelijk af.',
        'Within Utrecht, we can arrange collection and return delivery around your service. If you’re coming from outside Utrecht, you can drop off and collect your knives in Utrecht by appointment. We always agree the timing in advance.',
      ),
    },
    {
      question: t('Hoe spreken we de horecaprijs en betaling af?', 'How do we agree the price and payment?'),
      answer: t(
        'Vooraf stemmen we aantallen, planning, prijs en betaalwijze met je af. Eventuele factuurgegevens bevestigen we voordat we starten.',
        'We agree the quantities, timing, price and payment method before sharpening. We also confirm any invoicing details before we start.',
      ),
    },
    {
      question: t('Waarom slijpen jullie op Japanse slijpstenen i.p.v. een snelle bandslijper?', 'Why do you use Japanese whetstones instead of a belt grinder?'),
      answer: t(
        'Bij machinaal slijpen hangen warmteontwikkeling en materiaalafname sterk af van de machine, korrel, snelheid en vakkennis. Wij kiezen voor handmatig slijpen op Japanse slijpstenen omdat we daarmee de slijphoek, het profiel en de materiaalafname per mes nauwkeurig kunnen sturen.',
        'With machine sharpening, heat and steel removal depend on the machine, grit, speed and operator. We sharpen by hand on Japanese whetstones so we can control the angle, blade profile and how much steel we remove from each knife.',
      ),
    },
    {
      question: t('Slijpen jullie zowel restaurant-messen als persoonlijke messen van koks?', 'Do you sharpen restaurant knives as well as chefs’ own knives?'),
      answer: t(
        'Ja. We kunnen zowel algemene messen van het restaurant als persoonlijke messen van koks beoordelen. We bekijken ieder mes afzonderlijk en stemmen de behandeling af op het type mes, het staal, de staat en het gebruik.',
        'Yes. We assess both the restaurant’s shared knives and chefs’ personal knives. We look at each one individually and tailor the work to its type, steel, condition and use.',
      ),
    },
    {
      question: t('Kunnen we een periodiek schema of vaste slijpronde afspreken?', 'Can we set up regular sharpening?'),
      answer: t(
        'Ja. Terugkerend onderhoud en grotere aantallen zijn maatwerk. We stemmen vooraf af welke frequentie, aantallen en rondes bij jullie keuken passen en bevestigen planning en prijs voordat we starten.',
        'Yes. We tailor regular sharpening and larger orders to your kitchen. We agree the number of knives, frequency and timing, then confirm the schedule and price before starting.',
      ),
    },
  ];

  return (
    <div className="overflow-hidden bg-[#FAFAF8]">
      {/* 1. HERO SECTION (Zelfde lay-out als Particulieren: tekst links, videocontainer rechts) */}
      <section className="site-hero site-hero-inset relative overflow-hidden bg-[#FAFAF8] pb-4 pt-2 sm:pb-8 sm:pt-4 lg:min-h-[580px] lg:pb-12">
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
          {/* Left: Copy & CTAs */}
          <div className="site-hero-copy order-1 px-4 sm:px-6 lg:order-1 lg:max-w-2xl lg:px-0">
            <h1 className="site-hero-title max-w-3xl font-heading text-4xl font-bold leading-[1.02] tracking-tight text-[#3B7F4B] sm:text-5xl lg:text-5xl xl:text-6xl">
              {t('Koksmessen laten slijpen voor horeca', 'Knife sharpening for restaurants')}
            </h1>
            <p className="site-hero-description mt-5 max-w-2xl text-base leading-7 text-[#657068] sm:text-lg lg:text-xl lg:leading-8">
              {t(
                'Wij slijpen jullie messen met de hand op Japanse slijpstenen. Horecaklanten uit heel Nederland kunnen hun messen op afspraak in Utrecht brengen en ophalen. Binnen Utrecht is ook lokale haal- en brengservice mogelijk.',
                'We sharpen your kitchen knives by hand on Japanese whetstones. Restaurants across the Netherlands can drop off and collect knives in Utrecht by appointment. We can also arrange collection and return delivery within Utrecht.',
              )}
            </p>

            <div className="site-hero-actions mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={() => document.getElementById('zakelijk-formulier')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                className="group inline-flex min-h-13 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#E87B5B] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#C95E3E] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#3B7F4B] active:scale-[0.98] sm:text-base cursor-pointer"
              >
                <span>{t('Vraag een horecaofferte aan', 'Request a restaurant quote')}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </button>

            </div>
          </div>

          {/* Right: Tomatenvideo in dezelfde begrensde kaartopmaak als Over ons */}
          <div className="site-hero-media site-hero-media-video relative order-2 mx-auto w-full max-w-xl px-4 sm:px-6 lg:order-2 lg:px-0">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-5 -left-5 sm:-bottom-7 sm:-left-7 h-40 w-40 sm:h-52 sm:w-52 rounded-[42%_58%_62%_38%/55%_42%_58%_45%] bg-[#A9C89E] opacity-90 z-0 transition-transform duration-500 hover:scale-105"
            />
            <div className="site-hero-video-frame mobile-media-frame relative z-10 aspect-[4/3] w-full overflow-hidden rounded-[2.5rem] border border-[#d9e1d7] bg-[#203728] shadow-lg lg:aspect-square">
              <HeroVideo
                src="/assets/tomaat-website-video.mp4"
                ariaLabel={t("Een scherp keukenmes snijdt soepel door een tomaat", 'A sharp kitchen knife slices smoothly through a tomato')}
              />
            </div>
          </div>
        </div>
      </section>

      <TrustBar
        items={[
          { icon: <Clock3 className="h-5 w-5 shrink-0 text-[#3B7F4B]" aria-hidden="true" />, text: t('Afgestemd op jullie planning', 'Scheduled around your kitchen') },
          { icon: <FileText className="h-5 w-5 shrink-0 text-[#3B7F4B]" aria-hidden="true" />, text: t('Duidelijke prijsafspraken', 'Clear, agreed prices') },
        ]}
      />

      <OrganicSectionDivider fromColor="#FAFAF8" middleColor="#E8EFE8" toColor="#F7F4EC" variant="scalloped" />

      {/* 3. VOORAF: KORTE BEZOEKERSFLOW (Warm cream #F7F4EC) - Compact & horizontaal */}
      <section className="relative overflow-hidden bg-[#F7F4EC] px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-1/4 h-72 w-72 rounded-[55%_45%_60%_40%/50%_55%_45%_50%] bg-[#E8EFE8]/70"
        />

        <div className="relative mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-8 max-w-2xl sm:mb-10">
            <h2 className="font-heading text-3xl font-bold text-[#3B7F4B] sm:text-4xl">{t('Zo werkt onze slijpservice voor horeca', 'How sharpening for restaurants works')}</h2>
          </div>

          {/* 3 Korte Stappen */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {stepsBefore.map((item) => (
              <div
                key={item.num}
                className="group relative flex items-start gap-3.5 rounded-2xl border border-[#d9e1d7] bg-white p-4 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3B7F4B]/50 hover:shadow-md sm:p-5"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F9E4DE] font-heading text-xs font-bold text-[#C95E3E]">
                  {item.num}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-heading text-base font-bold text-[#3B7F4B] sm:text-lg">{item.title}</h3>
                  <p className="mt-1 text-xs leading-5 text-[#657068] sm:text-sm sm:leading-6">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#F7F4EC" middleColor="#F9E4DE" toColor="#FAFAF8" variant="rolling" mirror />

      {/* 4. HET BESTELFORMULIER (ZAKELIJK FORMULIER) */}
      {/* 5. RESULTATEN SLIDER (Volledige breedte over de pagina) */}
      <section aria-labelledby="horeca-slijpresultaten" className="relative w-full overflow-hidden bg-[#FAFAF8] pb-8 pt-4 sm:pb-14 sm:pt-6">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="horeca-slijpresultaten" className="font-heading text-2xl font-bold text-[#3B7F4B] sm:text-3xl">
            {t('Koksmessen na een slijpbeurt', 'Chef’s knives after sharpening')}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#657068] sm:text-base">
            {t(
              'Bekijk het resultaat van handmatig messenslijpen. Van westerse koksmessen tot Japanse santoku’s, ook voor restaurants en andere horecakeukens.',
              'See what hand sharpening looks like, from Western chef’s knives to Japanese santoku knives. We sharpen for restaurants and other professional kitchens.',
            )}
          </p>
        </div>
        <ResultatenSlider />
      </section>

      <section aria-labelledby="horeca-buiten-utrecht" className="px-4 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 rounded-[2rem] border border-[#d9e1d7] bg-[#E8EFE8] p-5 sm:gap-8 sm:p-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start lg:gap-12 lg:p-10">
          <div className="min-w-0">
            <h2 id="horeca-buiten-utrecht" className="scroll-mt-28 font-heading text-3xl font-bold text-[#3B7F4B] sm:text-4xl">
              {t('Horeca buiten Utrecht? Breng je koksmessen op afspraak', 'Outside Utrecht? Drop off your knives by appointment')}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-[#657068] sm:text-base sm:leading-7">
              {t(
                'Ook voor restaurants uit Amsterdam en de rest van Nederland slijpen we koksmessen met de hand. Je brengt en haalt je messen op afspraak in Utrecht.',
                'We sharpen chef’s knives by hand for restaurants in Amsterdam and across the Netherlands. Drop off and collect your knives in Utrecht at an agreed time.',
              )}
            </p>
            <a href="#zakelijk-formulier" className="group mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#244A30] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#203728] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#244A30]">
              {t('Naar het horecaformulier', 'Go to the restaurant enquiry form')}
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
          <ol role="list" className="divide-y divide-[#d9e1d7] rounded-2xl border border-[#d9e1d7] bg-white px-4 sm:px-5">
            {appointmentSteps.map((step, index) => (
              <li key={step.title} className="flex items-start gap-3 py-4">
                <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F9E4DE] font-heading text-xs font-bold text-[#C95E3E]">
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="font-heading text-base font-bold text-[#3B7F4B]">{step.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-[#657068]">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section ref={quoteSectionRef} className="peer px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-left sm:mb-12">
            <h2 id="zakelijk-formulier" ref={(node) => { if (node) node.dataset.navigationReady = 'true'; }} tabIndex={-1} className="scroll-mt-28 font-heading text-3xl font-bold text-[#3B7F4B] focus:outline-none sm:scroll-mt-32 sm:text-4xl">{t('Vraag een offerte aan voor het slijpen van koksmessen', 'Request a quote for sharpening your chef’s knives')}</h2>
          </div>

          <div className="sm:rounded-[2.5rem] sm:border sm:border-[#d9e1d7] sm:bg-white sm:p-8 sm:shadow-sm lg:p-10">
            <ZakelijkFormulier />
          </div>

          {/* Duidelijke zakelijke prijslijst op bijbehorende stijlvolle wijze onder het formulier */}
          <section aria-labelledby="zakelijke-prijslijst" className="mt-10 sm:mt-12 rounded-[2rem] border border-[#d9e1d7] bg-white p-6 shadow-xs sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 border-b border-[#d9e1d7]/80 pb-5">
              <div>
                <h3 id="zakelijke-prijslijst" className="mt-1.5 font-heading text-2xl font-bold text-[#3B7F4B] sm:text-3xl">
                  {t('Prijslijst voor horeca', 'Restaurant price list')}
                </h3>
              </div>
              <p className="text-xs font-semibold text-[#657068]">
                {t('Basistarieven per mes · Alle prijzen incl. btw', 'Base rates per knife · All prices include VAT')}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {businessBasePrices.map((item) => (
                <div
                  key={item.name}
                  className="flex flex-col justify-between rounded-xl border border-[#d9e1d7] bg-[#FAFAF8] p-4 transition-all duration-200 hover:border-[#3B7F4B]/40 hover:bg-white"
                >
                  <div>
                    <span className="font-heading text-base font-bold text-[#244A30]">{item.name}</span>
                    <p className="mt-0.5 text-xs text-[#657068]">{item.size}</p>
                    {'desc' in item && item.desc && (
                      <p className="mt-2 text-[11px] leading-4 text-[#657068]/80 line-clamp-2">{item.desc}</p>
                    )}
                  </div>
                  <div className="mt-4 pt-2 border-t border-[#d9e1d7]/60 flex items-baseline justify-between">
                    <span className="font-heading text-lg font-bold text-[#3B7F4B]">
                      {'custom' in item && item.custom ? t('Op aanvraag', 'Price on request') : formatEuro(item.price, language)}
                    </span>
                    {!('custom' in item && item.custom) && (
                      <span className="text-[11px] font-semibold text-[#657068]">{t('incl. btw', 'incl. VAT')}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-[#3B7F4B]/20 bg-[#E8EFE8]/60 p-4 text-xs leading-relaxed text-[#244A30] sm:text-sm">
              <p>
                <strong>{t('Extra reparaties (incl. btw):', 'Additional repairs (including VAT):')}</strong>
                {t(' Kleine chip herstellen: ', ' Small chip repair: ')}
                <strong className="text-[#3B7F4B]">+{formatEuro(prices.chipRepair.price, language)}</strong>
                {t(' per mes (in combinatie met een slijpbeurt). Nieuw profiel aanbrengen: ', ' per knife when booked with sharpening. Reprofiling: ')}
                <strong className="text-[#3B7F4B]">+{formatEuro(prices.profileRepair.price, language)}</strong>
                {t(' per mes (altijd vooraf besproken).', ' per knife, always discussed in advance.')}
              </p>
              <p className="mt-1.5 text-[#657068]">
                {t(
                  'Grote aantallen of terugkerend onderhoud? Vermeld het aantal messen en gewenste planning in het formulier. Je ontvangt eerst een duidelijke offerte; we starten pas na akkoord.',
                  'For larger orders or regular sharpening, tell us how many knives you have and when you’ll need them back. We’ll send you a clear quote and start once you approve it.',
                )}
              </p>
            </div>
          </section>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#FAFAF8" middleColor="#A9C89E" toColor="#3B7F4B" variant="calm" />

      {/* 6. WAT GEBEURT ER NA JE AANVRAAG? (Green section with wave dividers) - Compact & horizontaal */}
      <section className="relative overflow-hidden bg-[#3B7F4B] px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8">
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-8 max-w-2xl sm:mb-10">
            <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">{t('Wat gebeurt er na je aanvraag?', 'What happens after you enquire?')}</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 md:gap-5">
            {postOrderSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.step}
                  className="group relative flex items-start gap-3.5 rounded-2xl bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:p-5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F9E4DE] font-heading text-xs font-bold text-[#C95E3E]">
                    {step.step}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-heading text-base font-bold text-[#3B7F4B]">
                        {step.title}
                      </h3>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#E8EFE8] text-[#3B7F4B]">
                        <Icon strokeWidth={1.75} className="h-4 w-4" />
                      </span>
                    </div>

                    <p className="mt-1 text-xs leading-5 text-[#657068] sm:text-sm sm:leading-6">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#3B7F4B" middleColor="#E8EFE8" toColor="#FFFFFF" variant="scalloped" mirror />

      {/* 7. VEELGESTELDE VRAGEN VOOR HORECAKLANTEN (Exacte Particulieren-stijl met plusje) */}
      <section id="faq" ref={(node) => { if (node) node.dataset.navigationReady = 'true'; }} className="relative scroll-mt-24 overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-1/3 h-64 w-64 rounded-full bg-[#F4F7F4] opacity-80"
        />

        <div className="relative z-10 mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div className="max-w-md">
            <h2 className="font-heading text-3xl font-bold text-[#3B7F4B] sm:text-4xl">{t('Veelgestelde vragen over messen slijpen voor horeca', 'FAQs about knife sharpening for restaurants')}</h2>
            <p className="mt-4 text-base leading-7 text-[#657068]">
              {t(
                'Hier vind je direct antwoord op de meest gestelde vragen van chefs en ondernemers over planning, Japanse slijpstenen, prijzen en betaling.',
                'Answers to common questions from chefs and restaurant owners about scheduling, Japanese whetstones, prices and payment.',
              )}
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#3B7F4B] transition-colors hover:text-[#315F3B]"
            >
              <span>{t('Bespreek direct via WhatsApp met Teun of Mike', 'Talk to Teun or Mike on WhatsApp')}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-[#d9e1d7]/60 bg-[#FAFAF8] p-5 shadow-xs transition-all duration-200 hover:border-[#3B7F4B]/40 hover:bg-white open:border-[#3B7F4B]/50 open:bg-white open:shadow-md"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-heading text-base font-bold text-[#3B7F4B] marker:hidden sm:text-lg">
                  <span>{faq.question}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E8EFE8] text-[#3B7F4B] transition-transform duration-200 group-open:rotate-45">
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-[#657068]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#FFFFFF" middleColor="#F9E4DE" toColor="#E87B5B" variant="rolling" />

      {/* 8. BOTTOM CONTACT BANNER with top and bottom wave dividers */}
      <section id="horeca-contact" className="relative scroll-mt-20 overflow-hidden bg-[#E87B5B] px-4 pb-24 pt-20 text-white sm:px-6 sm:pb-32 sm:pt-28 lg:px-8">
        <div className="relative z-10 mx-auto max-w-7xl">
          <h2 className="max-w-5xl font-heading text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
            {t('Direct afstemmen met je Maat', 'Talk directly to the people sharpening your knives')}
          </h2>
          <p className="mt-6 max-w-4xl text-lg leading-relaxed text-white/95 sm:text-xl">
            {t(
              'Geen tussenpersonen of wachttijden. Bel of app direct met Teun of Mike over jullie keukenschema.',
              'Call or message Teun or Mike directly to discuss your kitchen’s schedule.',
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

      <OrganicSectionDivider fromColor="#E87B5B" middleColor="#F9E4DE" toColor="#FFFFFF" variant="calm" mirror />
      <HorecaContactWidget whatsappUrl={whatsappUrl} protectedSectionRef={quoteSectionRef} />
    </div>
  );
};
