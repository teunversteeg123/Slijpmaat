import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from '../context/language';
import { UIcon, UIconBadge } from '../components/ui/UIcon';
import { GoogleReviewsSection } from '../components/GoogleReviewsSection';
import { ResultatenSlider } from '../components/ResultatenSlider';
import { InstagramReels } from '../components/InstagramReels';
import { OrganicSectionDivider } from '../components/OrganicSectionDivider';
import { TrustBar } from '../components/TrustBar';
import { usePageReveal } from '../hooks/usePageReveal';
import { PageId } from '../types';
import { createWhatsAppUrl } from '../utils/contact';

interface HomePageProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { t, paths } = useTranslation();
  const quickSteps = [
    { title: t('Plan je slijpbeurt', 'Book a sharpening'), text: t('Kies je messen en stuur je aanvraag eenvoudig via WhatsApp.', 'Choose your knives and send your request via WhatsApp.') },
    { title: t('Wij halen ze op', 'We collect your knives'), text: t('We spreken een duidelijk ophaalmoment in Utrecht met je af.', 'We agree a convenient collection time in Utrecht with you.') },
    { title: t('Met de hand geslepen', 'Sharpened by hand'), text: t(
      'We slijpen zorgvuldig op Japanse slijpstenen en stroppen de snede af.',
      'We sharpen carefully on Japanese whetstones and finish the edge on a leather strop.',
    ) },
    { title: t('Scherp terug', 'Back to you sharp'), text: t('We proberen jouw messen binnen 24-48 uur weer terug te leveren.', 'We aim to have your knives back to you within 24–48 hours.') },
  ];

  const qualities = [
    { title: t('Lokaal in Utrecht', 'Local to Utrecht'), text: t(
      'Ophalen en terugbrengen binnen het Utrechtse servicegebied, zonder pakket of winkelbezoek.',
      'We collect and return knives within our Utrecht service area. There’s no need to post them or visit a shop.',
    ), icon: 'marker' },
    { title: t('Makkelijk geregeld', 'Easy to arrange'), text: t('Snel contact via WhatsApp, duidelijke afspraken en geen ingewikkeld proces.', 'Get in touch via WhatsApp and agree a time with us directly.'), icon: 'comment-alt' },
    { title: t('Duidelijke prijzen', 'Clear prices'), text: t('Je ziet vooraf wat het slijpen kost. Reparaties bespreken we altijd eerst.', 'See the sharpening price upfront. We always discuss repairs with you first.'), icon: 'euro' },
    { title: t('Langer plezier van je mes', 'Get more life out of your knives'), text: t(
      'Goed onderhoud verlengt de levensduur van je messen en voorkomt onnodig vervangen.',
      'Good maintenance helps your knives last longer, so you can keep using the ones you already own.',
    ), icon: 'leaf' },
  ];

  const faqs = [
    { question: t('Hoe geef ik mijn messen veilig mee?', 'How should I pack my knives safely?'), answer: t(
      'We vervoeren je messen veilig in onze eigen ophaal- en bezorgtas. Verpak je messen bij voorkeur extra in een theedoek, krant of messenhoes. Zo blijven je messen én onze vingers heel.',
      'We transport your knives in our own collection and delivery bag. We recommend wrapping them in a tea towel, newspaper or knife sheath to protect both your knives and our hands.',
    ) },
    { question: t('Welke soorten messen slijpt mijn Maat?', 'What kinds of knives can you sharpen?'), answer: t(
      'Wij slijpen gladde messen, zoals koksmessen en schilmessen. Speciale messen beoordelen we vooraf. Kartelmessen slijpen we op dit moment niet.',
      'We sharpen straight-edged knives, including chef’s knives and paring knives. We assess specialist knives first. We don’t currently sharpen serrated knives.',
    ) },
    { question: t('Slijpt mijn Maat ook Japanse messen?', 'Do you sharpen Japanese knives?'), answer: t(
      'Ja, Japanse messen slijpen we, maar door het staal en de slijphoek vragen ze vaak om een andere aanpak. Stuur daarom vooraf via WhatsApp een foto en het merk of type van je mes. Je Maat beoordeelt dan of we het mes zorgvuldig kunnen slijpen.',
      'Yes. The steel and edge angle often call for a different approach. Send us a photo and the brand or type of knife on WhatsApp beforehand so we can assess it.',
    ) },
    { question: t('Hoe lang duurt het voordat ik weer scherpe messen heb?', 'How soon will I get my knives back?'), answer: t(
      'Doorgaans brengen we je messen binnen 24 tot 48 uur na het ophalen weer vlijmscherp terug. De exacte doorlooptijd kan variëren door drukte. We spreken vooraf duidelijk af wanneer je messen worden opgehaald en teruggebracht.',
      'We usually return your knives sharp within 24 to 48 hours of collection. It can take longer at busy times. We’ll agree the collection and return times with you in advance.',
    ) },
  ];
  const whatsappUrl = createWhatsAppUrl(t('Hoi Teun en Mike, ik wil graag mijn messen laten slijpen!', 'Hi Teun and Mike, I’d like to have my knives sharpened!'));
  const [isPlanExpanded, setIsPlanExpanded] = useState(false);
  const homeRef = usePageReveal();
  const planRef = useRef<HTMLDivElement>(null);
  const planButtonRef = useRef<HTMLButtonElement>(null);
  const firstPlanChoiceRef = useRef<HTMLAnchorElement>(null);
  const restorePlanFocusRef = useRef(false);

  useEffect(() => {
    if (!isPlanExpanded) {
      if (restorePlanFocusRef.current) {
        planButtonRef.current?.focus({ preventScroll: true });
        restorePlanFocusRef.current = false;
      }
      return;
    }

    firstPlanChoiceRef.current?.focus({ preventScroll: true });
    const handleClickOutside = (e: MouseEvent) => {
      if (planRef.current && !planRef.current.contains(e.target as Node)) {
        setIsPlanExpanded(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      restorePlanFocusRef.current = true;
      setIsPlanExpanded(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isPlanExpanded]);

  const handleInternalClick = (event: React.MouseEvent<HTMLAnchorElement>, page: PageId, sectionId?: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setIsPlanExpanded(false);
    onNavigate(page, sectionId);
  };

  return (
    <div ref={homeRef} className="overflow-hidden bg-[#FAFAF8]">
      {/* 1. HERO SECTION (Image 2) */}
      <section className="site-hero site-hero-home relative overflow-hidden bg-[#FAFAF8] pb-4 pt-2 sm:pb-8 sm:pt-4 lg:min-h-[580px] lg:pb-12">
        <svg
          aria-hidden="true"
          viewBox="0 0 520 520"
          className="pointer-events-none absolute -right-36 top-10 hidden h-[520px] w-[520px] text-[#E8EFE8]/70 lg:block"
        >
          <path
            fill="currentColor"
            d="M416 72c58 48 88 135 78 213-11 78-62 147-132 181-69 34-157 34-221-4-64-39-104-116-100-193 4-76 53-151 120-194 67-42 197-51 255-3Z"
          />
        </svg>

        <div className="site-hero-grid relative z-10 grid grid-cols-1 items-center gap-7 py-6 sm:py-10 lg:min-h-[540px] lg:grid-cols-2 lg:gap-12 lg:py-8 xl:gap-20">
          {/* Left: Knife revealing brand */}
          <div className="order-2 w-full lg:order-1">
            <img
              src="/assets/slijpmaat-homepage-hero.jpg"
              alt={t("Koksmes naast een groen kaartje met het Slijpmaat-logo", 'Chef’s knife beside a green card with the Slijpmaat logo')}
              className="aspect-[4/3] w-full object-cover object-[38%_53%] sm:aspect-[16/11] lg:aspect-square lg:object-[40%_53%]"
              fetchPriority="high"
            />
          </div>

          {/* Right: Copy & CTAs */}
          <div className="site-hero-copy order-1 px-4 sm:px-6 lg:order-2 lg:max-w-2xl lg:px-0 lg:pr-10 xl:pr-16">
            <h1 data-page-intro className="site-hero-title max-w-3xl font-heading text-4xl font-bold leading-[1.02] tracking-tight text-[#3B7F4B] sm:text-5xl lg:text-5xl xl:text-6xl">
              {t('Jouw messenslijper in Utrecht', 'Your knife sharpeners in Utrecht')}
            </h1>
            <p data-page-intro className="site-hero-description mt-5 max-w-2xl text-base leading-7 text-[#657068] sm:text-lg lg:text-xl lg:leading-8">
              {t(
                'Voor chefs, thuiskoks en horeca. Slijpmaat haalt je messen thuis of op de zaak op, slijpt ze zorgvuldig met de hand op Japanse slijpstenen en brengt ze vlijmscherp terug.',
                'For chefs, home cooks and restaurants. Slijpmaat collects your knives from your home or workplace, sharpens them carefully by hand on Japanese whetstones and returns them ready to use.',
              )}
            </p>

            <div className="site-hero-actions mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <div ref={planRef} className="relative">
                {!isPlanExpanded ? (
                  <button
                    ref={planButtonRef}
                    type="button"
                    aria-expanded={isPlanExpanded}
                    onClick={() => setIsPlanExpanded(true)}
                    className="group inline-flex min-h-13 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#E87B5B] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#C95E3E] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#3B7F4B] active:scale-[0.98] sm:text-base cursor-pointer"
                  >
                    <span>{t('Plan mijn slijpbeurt', 'Book my sharpening')}</span>
                    <UIcon name="arrow-small-right" className="text-lg transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </button>
                ) : (
                  <div id="home-plan-options" role="group" aria-label={t("Kies je slijpbeurt", 'Choose a sharpening service')} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-2 rounded-2xl sm:rounded-full bg-[#E87B5B] p-2.5 sm:p-1.5 shadow-md transition-all duration-300 ease-out animate-in fade-in zoom-in-95">
                    <a
                      ref={firstPlanChoiceRef}
                      href={`${paths.particulieren}#calculator`}
                      onClick={(event) => handleInternalClick(event, 'particulieren', 'calculator')}
                      className="w-full sm:w-auto text-center rounded-xl sm:rounded-full bg-white px-5 sm:px-6 py-3 sm:py-2.5 text-sm sm:text-base font-bold text-[#E87B5B] shadow-2xs hover:bg-[#FFF4EF] active:scale-95 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#203728] cursor-pointer whitespace-nowrap"
                    >
                      {t('Particulier', 'Home cooks')}
                    </a>
                    <a
                      href={`${paths.horeca}#zakelijk-formulier`}
                      onClick={(event) => handleInternalClick(event, 'horeca', 'zakelijk-formulier')}
                      className="w-full sm:w-auto text-center rounded-xl sm:rounded-full bg-[#C95E3E] px-5 sm:px-6 py-3 sm:py-2.5 text-sm sm:text-base font-bold text-white hover:bg-white hover:text-[#E87B5B] active:scale-95 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#203728] cursor-pointer whitespace-nowrap"
                    >
                      {t('Horeca', 'Restaurants')}
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        restorePlanFocusRef.current = true;
                        setIsPlanExpanded(false);
                      }}
                      className="flex min-h-11 sm:min-h-0 items-center justify-center gap-1.5 py-1 sm:p-2 text-xs sm:text-sm font-semibold text-white/80 hover:text-white rounded-full hover:bg-white/20 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#203728] cursor-pointer"
                      aria-label={t("Sluiten", 'Close')}
                    >
                      <UIcon name="cross-small" className="text-lg" />
                      <span className="sm:hidden">{t('Sluiten', 'Close')}</span>
                    </button>
                  </div>
                )}
              </div>

              <a
                href="#home-contact"
                className="group inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-[#E87B5B]/20 bg-[#FCEEE8] px-7 py-3.5 text-sm font-bold text-[#C95E3E] transition-all duration-200 hover:bg-[#F8DFD6] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#3B7F4B] sm:text-base"
              >
                <span>{t('Ik heb een vraag', 'I have a question')}</span>
                <UIcon name="arrow-small-down" className="text-lg transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <TrustBar
        items={[
          { icon: <UIcon name="clock-three" className="text-lg text-[#3B7F4B] shrink-0" aria-hidden="true" />, text: t('Doorgaans binnen 24-48 uur retour', 'Usually back within 24–48 hours') },
          { icon: <UIcon name="marker" className="text-lg text-[#3B7F4B] shrink-0" aria-hidden="true" />, text: t('Gratis ophalen & bezorgen vanaf €35', 'Free collection & delivery on orders of €35 or more') },
        ]}
      />

      <OrganicSectionDivider
        fromColor="#FAFAF8"
        middleColor="#E8EFE8"
        toColor="#F7F4EC"
        variant="calm"
      />

      {/* 3. KIES WAT BIJ JE PAST (Particulieren vs Horeca) */}
      <section className="relative overflow-hidden bg-[#F7F4EC] px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24 lg:px-8">
        {/* Soft subtle background blob */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-1/4 h-72 w-72 rounded-[55%_45%_60%_40%/50%_55%_45%_50%] bg-[#E8EFE8]/70 blur-2xl"
        />

        <div className="relative mx-auto max-w-7xl">
          <div data-page-reveal className="mb-8 max-w-2xl sm:mb-10">
            <h2 className="font-heading text-3xl font-bold text-[#3B7F4B] sm:text-4xl">{t('Thuiskeuken of professionele keuken?', 'Home or professional kitchen?')}</h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-7">
            {/* Particulieren Card */}
            <button
              type="button"
              onClick={() => onNavigate('particulieren')}
              className="group flex items-center gap-4 sm:gap-6 rounded-[2rem] border border-[#d9e1d7] bg-white p-5 sm:p-7 text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#3B7F4B]/50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#3B7F4B] cursor-pointer"
            >
              <UIconBadge
                name="utensils"
                variant="soft"
                size="xl"
                rounded="2xl"
                className="shrink-0 transition-transform duration-300 group-hover:scale-105"
              />
              <span className="flex-1 min-w-0">
                <span className="block font-heading text-xl sm:text-2xl font-bold text-[#3B7F4B]">{t('Voor particulieren', 'For home cooks')}</span>
                <span className="mt-1 sm:mt-1.5 inline-flex items-center gap-1.5 text-sm font-bold text-[#3B7F4B]">
                  {t('Naar particulier ', 'Explore home sharpening ')}<UIcon name="arrow-small-right" className="text-lg transition-transform duration-200 group-hover:translate-x-1.5" aria-hidden="true" />
                </span>
              </span>
            </button>

            {/* Horeca Card */}
            <a
              href={paths.horeca}
              onClick={(event) => handleInternalClick(event, 'horeca')}
              className="group flex items-center gap-4 sm:gap-6 rounded-[2rem] border border-[#E87B5B]/35 bg-white p-5 sm:p-7 text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#E87B5B] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#C95E3E] cursor-pointer"
            >
              <UIconBadge
                name="building"
                variant="coral"
                size="xl"
                rounded="2xl"
                className="shrink-0 transition-transform duration-300 group-hover:scale-105"
              />
              <span className="flex-1 min-w-0">
                <span className="block font-heading text-xl sm:text-2xl font-bold text-[#C95E3E]">{t('Voor horeca', 'For restaurants')}</span>
                <span className="mt-1 sm:mt-1.5 inline-flex items-center gap-1.5 text-sm font-bold text-[#C95E3E]">
                  {t('Messen laten slijpen voor horeca ', 'Knife sharpening for restaurants ')}<UIcon name="arrow-small-right" className="text-lg transition-transform duration-200 group-hover:translate-x-1.5" aria-hidden="true" />
                </span>
              </span>
            </a>
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#F7F4EC" middleColor="#A9C89E" toColor="#3B7F4B" variant="rolling" />

      {/* 4. ZO EENVOUDIG WERKT HET - Vibrant Slijpmaat Green #3B7F4B with organic wave dividers top and bottom */}
      <section className="relative overflow-hidden bg-[#3B7F4B] px-4 pb-28 pt-20 sm:px-6 sm:pb-36 sm:pt-24 lg:px-8">
        <div className="relative z-10 mx-auto max-w-7xl">
          <div data-page-reveal className="mb-10 max-w-2xl sm:mb-12">
            <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">{t('Zo eenvoudig werkt het', 'How it works')}</h2>
          </div>

          <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {quickSteps.map((step, index) => (
              <li
                key={step.title}
                data-page-reveal="step"
                className="group relative rounded-[1.75rem] bg-white p-6 shadow-sm transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F9E4DE] font-heading text-sm font-bold text-[#C95E3E]">
                    {index + 1}
                  </span>
                  {index < quickSteps.length - 1 ? (
                    <UIcon name="arrow-small-right" className="hidden text-xl text-[#A9C89E] transition-transform duration-200 group-hover:translate-x-1 xl:block" aria-hidden="true" />
                  ) : (
                    <UIcon name="badge-check" className="text-xl text-[#3B7F4B]" aria-hidden="true" />
                  )}
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold text-[#3B7F4B]">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#657068]">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#3B7F4B" middleColor="#A9C89E" toColor="#FAFAF8" variant="rolling" mirror />

      {/* 5. TEAM SECTION "WIJ ZIJN TEUN EN MIKE" */}
      <section className="relative overflow-hidden bg-[#FAFAF8] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          {/* Left: Photo with organic sage-green blob peeking behind bottom-left (Image 1) */}
          <div className="relative isolate max-sm:-mx-4">
            <div
              className="pointer-events-none absolute -bottom-6 -left-6 sm:-bottom-8 sm:-left-8 h-40 w-40 sm:h-52 sm:w-52 rounded-[42%_58%_62%_38%/55%_42%_58%_45%] bg-[#A9C89E] opacity-95 transition-transform duration-500 hover:scale-105 z-0"
              aria-hidden="true"
            />
            <img
              src="/assets/team/teun-en-mike-met-mes.webp"
              alt={t("Teun en Mike staan voor een groene haag, met een keukenmes in de hand", 'Teun and Mike stand in front of a green hedge, holding a kitchen knife')}
              className="mobile-media-frame relative z-10 aspect-[3/2] w-full rounded-[2rem] object-cover shadow-sm transition-transform duration-500 sm:hover:scale-[1.01]"
              loading="lazy"
            />
          </div>

          {/* Right: Team story & forest green CTA button */}
          <div className="max-w-xl">
              <h2 className="font-heading text-3xl font-bold text-[#3B7F4B] sm:text-4xl">{t('Wij zijn Teun en Mike', 'We’re Teun and Mike')}</h2>
            <p className="mt-5 text-base leading-8 text-[#657068] sm:text-lg">
              {t(
                'Slijpmaat begon aan onze eigen keukentafel in Utrecht. We merkten hoeveel fijner koken is met een scherp mes. Nu slijpen we met de hand de messen van thuiskoks en chefs die dat verschil ook willen voelen.',
                'Slijpmaat started at our own kitchen table in Utrecht. We noticed how much nicer it is to cook with a sharp knife. Now we sharpen knives by hand for home cooks and chefs who want to feel that difference too.',
              )}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('over-ons')}
              className="group mt-7 inline-flex items-center gap-2 rounded-full bg-[#3B7F4B] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#315F3B] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#3B7F4B] cursor-pointer"
            >
              <span>{t('Leer ons kennen', 'Get to know us')}</span>
              <UIcon name="arrow-small-right" className="text-lg transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <InstagramReels />

      <OrganicSectionDivider fromColor="#FAFAF8" middleColor="#E8EFE8" toColor="#FFFFFF" variant="scalloped" />

      {/* 6. CALCULATOR CTA SECTION */}
      <section id="home-prijzen" className="relative scroll-mt-24 overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] border border-[#E87B5B]/20 bg-[#FFF7F3] shadow-sm lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative px-7 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="relative max-w-xl">
              <h2 className="font-heading text-3xl font-bold text-[#3B7F4B] sm:text-4xl">{t('Bekijk direct wat jouw slijpbeurt kost', 'See what your sharpening will cost')}</h2>
              <a
                href={`${paths.particulieren}#calculator`}
                onClick={(event) => handleInternalClick(event, 'particulieren', 'calculator')}
                className="group mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#E87B5B] px-7 py-3 text-sm font-bold text-white transition-all duration-200 hover:bg-[#C95E3E] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#244A30] cursor-pointer"
              >
                <span>{t('Bereken mijn prijs', 'Calculate my price')}</span>
                <UIcon name="arrow-small-right" className="text-lg transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <a
                href={`${paths.horeca}#zakelijk-formulier`}
                onClick={(event) => handleInternalClick(event, 'horeca', 'zakelijk-formulier')}
                className="mt-4 block min-h-11 text-sm font-bold text-[#3B7F4B] underline decoration-[#A9C89E] decoration-2 underline-offset-4 hover:text-[#3B7F4B] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#3B7F4B] sm:min-h-0 cursor-pointer"
              >
                {t('Horeca of grotere aantallen?', 'Restaurants or larger orders?')}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-3 divide-x divide-white/25 bg-[#E87B5B] px-4 py-9 text-center sm:px-8 lg:items-center lg:py-12">
            <div className="px-1 sm:px-2">
              <span className="block font-heading text-2xl font-bold text-white sm:text-3xl">{t('€6,50', '€6.50')}</span>
              <span className="mt-1 block text-xs font-semibold text-white/85">{t('Klein', 'Small')}</span>
              <span className="mt-1 block text-xs text-white/70 sm:text-[11px]">{t('tot 15 cm', 'under 15 cm')}</span>
            </div>
            <div className="px-1 sm:px-2">
              <span className="block font-heading text-2xl font-bold text-white sm:text-3xl">{t('€8,50', '€8.50')}</span>
              <span className="mt-1 block text-xs font-semibold text-white/85">{t('Normaal', 'Medium')}</span>
              <span className="mt-1 block text-xs text-white/70 sm:text-[11px]">{t('15-19,99 cm', '15–19.99 cm')}</span>
            </div>
            <div className="px-1 sm:px-2">
              <span className="block font-heading text-2xl font-bold text-white sm:text-3xl">{t('€10,50', '€10.50')}</span>
              <span className="mt-1 block text-xs font-semibold text-white/85">{t('Groot', 'Large')}</span>
              <span className="mt-1 block text-xs text-white/70 sm:text-[11px]">{t('20-25 cm', '20–25 cm')}</span>
            </div>
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#FFFFFF" middleColor="#E8EFE8" toColor="#F7F4EC" variant="calm" />

      {/* 7. WAAROM SLIJPMAAT */}
      <section className="relative overflow-hidden bg-[#F7F4EC] px-4 pb-20 pt-20 sm:px-6 sm:pb-28 sm:pt-28 lg:px-8">
        {/* Subtle decorative curved blob */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-[48%_52%_45%_55%/52%_48%_52%_48%] bg-[#E8EFE8]/70 blur-2xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <h2 className="font-heading text-3xl font-bold text-[#3B7F4B] sm:text-4xl">{t('Goed slijpwerk, makkelijk geregeld', 'Careful sharpening, easy to arrange')}</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('werkwijze')}
              className="group inline-flex min-h-11 w-fit items-center gap-2 text-sm font-bold text-[#3B7F4B] transition-colors hover:text-[#3B7F4B] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#3B7F4B] sm:min-h-0 cursor-pointer"
            >
              <span>{t('Bekijk onze volledige werkwijze', 'See our full sharpening process')}</span>
              <UIcon name="arrow-small-right" className="text-lg transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {qualities.map((quality) => (
              <article
                key={quality.title}
                className="rounded-[1.75rem] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <UIconBadge
                  name={quality.icon}
                  variant="soft"
                  size="md"
                  rounded="2xl"
                  className="mb-4"
                />
                <h3 className="font-heading text-xl font-bold text-[#3B7F4B]">{quality.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#657068]">{quality.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#F7F4EC" middleColor="#F9E4DE" toColor="#FFFFFF" variant="scalloped" mirror />

      {/* 8. GOOGLE REVIEWS SECTION */}
      <GoogleReviewsSection />

      {/* 8B. RESULTATEN FOTO SLIDER (Volledige breedte over de pagina) */}
      <section className="relative w-full overflow-hidden bg-white pb-6 pt-2 sm:pb-12 sm:pt-4">
        <ResultatenSlider />
      </section>

      {/* 9. VEELGESTELDE VRAGEN (FAQ) - No hard top borders, modern card layout */}
      <section className="relative overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        {/* Soft background blob */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-1/3 h-64 w-64 rounded-full bg-[#F4F7F4] opacity-80 blur-2xl"
        />

        <div className="relative z-10 mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div className="max-w-md">
              <h2 className="font-heading text-3xl font-bold text-[#3B7F4B] sm:text-4xl">{t('Eerst nog iets weten?', 'Still have a question?')}</h2>
            <button
              type="button"
              onClick={() => onNavigate('faq')}
              className="group mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#3B7F4B] transition-colors hover:text-[#3B7F4B] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#3B7F4B] sm:min-h-0 cursor-pointer"
            >
              <span>{t('Bekijk alle vragen', 'See all FAQs')}</span>
              <UIcon name="arrow-small-right" className="text-lg transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </button>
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
                    <UIcon name="plus" className="text-sm" aria-hidden="true" />
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-[#657068]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#FFFFFF" middleColor="#F9E4DE" toColor="#E87B5B" variant="calm" />

      {/* 10. BOTTOM CONTACT BANNER with top and bottom wave dividers */}
      <section id="home-contact" ref={(node) => { if (node) node.dataset.navigationReady = 'true'; }} className="relative scroll-mt-20 overflow-hidden bg-[#E87B5B] px-4 pb-24 pt-20 text-white sm:px-6 sm:pb-32 sm:pt-28 lg:px-8">
        <div className="relative z-10 mx-auto max-w-7xl">
          <h2 className="max-w-5xl font-heading text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
            {t('Neem contact op met je Maat', 'Get in touch')}
          </h2>
          <p className="mt-6 max-w-4xl text-lg leading-relaxed text-white/95 sm:text-xl">
            {t(
              'Stuur ons een WhatsApp-bericht of bel direct. Je krijgt persoonlijk contact met Teun of Mike.',
              'Send us a WhatsApp message or give us a call. You’ll speak directly with Teun or Mike.',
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
              <UIcon name="whatsapp" brand className="text-2xl sm:text-3xl text-[#3B7F4B] transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
            </a>
            <a
              href="tel:+31682074967"
              className="group inline-flex min-h-[72px] items-center justify-between gap-4 rounded-full bg-white px-7 py-4 font-heading text-lg font-bold text-[#3B7F4B] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFF7F3] hover:shadow-lg sm:px-10 sm:text-xl"
            >
              <span>{t('Bel je Maat', 'Call us')}</span>
              <UIcon name="phone-call" className="text-2xl sm:text-3xl text-[#3B7F4B] transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#E87B5B" middleColor="#F9E4DE" toColor="#FFFFFF" variant="scalloped" mirror />
    </div>
  );
};
