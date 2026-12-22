import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from '../context/language';
import { Check } from 'lucide-react';
import { UIcon } from '../components/ui/UIcon';
import { GoogleReviewsSection } from '../components/GoogleReviewsSection';
import { ResultatenSlider } from '../components/ResultatenSlider';
import { KnifeMilestone } from '../components/knife-milestone';
import { InstagramReels } from '../components/InstagramReels';
import { OrganicSectionDivider } from '../components/OrganicSectionDivider';
import { TrustBar } from '../components/TrustBar';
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
    { title: t('Scherp terug', 'Back to you sharp'), text: t('Meestal heb je je messen binnen 24 tot 48 uur weer in huis.', 'We aim to have your knives back to you within 24–48 hours.') },
  ];

  const qualities = [
    { title: t('Lokaal in Utrecht', 'Local to Utrecht'), text: t(
      'Ophalen en terugbrengen binnen het Utrechtse servicegebied, zonder pakket of winkelbezoek.',
      'We collect and return knives within our Utrecht service area. There’s no need to post them or visit a shop.',
    ) },
    { title: t('Makkelijk geregeld', 'Easy to arrange'), text: t('Snel contact via WhatsApp, duidelijke afspraken en geen ingewikkeld proces.', 'Get in touch via WhatsApp and agree a time with us directly.') },
    { title: t('Duidelijke prijzen', 'Clear prices'), text: t('Je ziet vooraf wat het slijpen kost. Reparaties bespreken we altijd eerst.', 'See the sharpening price upfront. We always discuss repairs with you first.') },
    { title: t('Langer plezier van je mes', 'Get more life out of your knives'), text: t(
      'Goed onderhoud verlengt de levensduur van je messen en voorkomt onnodig vervangen.',
      'Good maintenance helps your knives last longer, so you can keep using the ones you already own.',
    ) },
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
  const planRef = useRef<HTMLDivElement>(null);
  const planButtonRef = useRef<HTMLButtonElement>(null);
  const firstPlanChoiceRef = useRef<HTMLAnchorElement>(null);
  const restorePlanFocusRef = useRef(false);
  const homeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const home = homeRef.current;
    if (!home || !window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio < 0.22) continue;
        observer.unobserve(entry.target);
        entry.target.classList.add('home-arrived');
      }
    }, { threshold: 0.22 });
    home.querySelectorAll('.home-team .home-photo, .reels-phone').forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);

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
    <div className="home" ref={homeRef}>
      <section className="home-hero">
        <div className="home-city" aria-hidden="true" />
        <div className="home-cover">
          <div className="home-knife">
            <img
              src="/assets/slijpmaat-homepage-hero.jpg"
              alt={t("Koksmes naast een groen kaartje met het Slijpmaat-logo", "Chef’s knife beside a green card with the Slijpmaat logo")}
              width="1254" height="1254" fetchPriority="high"
            />
            <div className="mates-rays" aria-hidden="true"><i /><i /><i /></div>
          </div>
          <div className="mates-intro">
            <h1>{t('Jouw messenslijper in Utrecht', 'Your knife sharpeners in Utrecht')}</h1>
            <p>
              {t(
                'Voor chefs, thuiskoks en horeca. Slijpmaat haalt je messen thuis of op de zaak op, slijpt ze zorgvuldig met de hand op Japanse slijpstenen en brengt ze vlijmscherp terug.',
                'For chefs, home cooks and restaurants. Slijpmaat collects your knives from your home or workplace, sharpens them carefully by hand on Japanese whetstones and returns them ready to use.',
              )}
            </p>

            <div className="mates-actions">
              <div ref={planRef} className="relative">
                {!isPlanExpanded ? (
                  <button
                    ref={planButtonRef}
                    type="button"
                    aria-expanded={isPlanExpanded}
                    onClick={() => setIsPlanExpanded(true)}
                    className="mates-button group"
                  >
                    <span>{t('Plan mijn slijpbeurt', 'Book my sharpening')}</span>
                    <UIcon name="arrow-small-right" className="text-lg transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </button>
                ) : (
                  <div id="home-plan-options" role="group" aria-label={t("Kies je slijpbeurt", 'Choose a sharpening service')} className="home-options">
                    <a
                      ref={firstPlanChoiceRef}
                      href={`${paths.particulieren}#calculator`}
                      onClick={(event) => handleInternalClick(event, 'particulieren', 'calculator')}
                      className="home-option"
                    >
                      {t('Particulier', 'Home cooks')}
                    </a>
                    <a
                      href={`${paths.horeca}#zakelijk-formulier`}
                      onClick={(event) => handleInternalClick(event, 'horeca', 'zakelijk-formulier')}
                      className="home-option"
                    >
                      {t('Horeca', 'Restaurants')}
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        restorePlanFocusRef.current = true;
                        setIsPlanExpanded(false);
                      }}
                      className="home-close"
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
                className="mates-app group"
              >
                <span>{t('Ik heb een vraag', 'I have a question')}</span>
                <UIcon name="arrow-small-down" className="text-lg transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <TrustBar
        className="home-trust"
        items={[
          {
            icon: <UIcon name="clock-three" />,
            text: <>{t('Vaak binnen', 'Often back within')} <strong>{t('24 tot 48 uur weer retour', '24 to 48 hours')}</strong></>,
          },
          {
            icon: <UIcon name="marker" />,
            text: <>{t('Gratis ophalen & bezorgen', 'Free collection & delivery')} <strong>{t('vanaf €35', 'on orders of €35 or more')}</strong></>,
          },
        ]}
      />

      <OrganicSectionDivider fromColor="#FAFAF8" middleColor="#E8EFE8" toColor="#F7F4EC" variant="calm" />

      <section className="home-choices home-block">
        <div className="home-width">
          <div className="mb-8 max-w-2xl sm:mb-10">
            <h2>{t('Thuiskeuken of professionele keuken?', 'Home or professional kitchen?')}</h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-7">
            {/* Particulieren Card */}
            <button
              type="button"
              onClick={() => onNavigate('particulieren')}
              className="home-choice group"
            >
              <UIcon name="utensils" className="home-symbol" />
              <span className="flex-1 min-w-0">
                <span className="home-choice-title">{t('Voor particulieren', 'For home cooks')}</span>
                <span className="home-choice-link">
                  {t('Naar particulier ', 'Explore home sharpening ')}<UIcon name="arrow-small-right" className="text-lg transition-transform duration-200 group-hover:translate-x-1.5" aria-hidden="true" />
                </span>
              </span>
            </button>

            {/* Horeca Card */}
            <a
              href={paths.horeca}
              onClick={(event) => handleInternalClick(event, 'horeca')}
              className="home-choice group"
            >
              <UIcon name="building" className="home-symbol" />
              <span className="flex-1 min-w-0">
                <span className="home-choice-title">{t('Voor horeca', 'For restaurants')}</span>
                <span className="home-choice-link">
                  {t('Messen laten slijpen voor horeca ', 'Knife sharpening for restaurants ')}<UIcon name="arrow-small-right" className="text-lg transition-transform duration-200 group-hover:translate-x-1.5" aria-hidden="true" />
                </span>
              </span>
            </a>
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#F7F4EC" middleColor="#A9C89E" toColor="#244A30" variant="rolling" />

      <section className="home-steps home-block home-route">
        <div className="home-width">
          <div className="mb-10 max-w-2xl sm:mb-12">
            <h2>{t('Zo eenvoudig werkt het', 'How it works')}</h2>
          </div>

          <ol className="steps-route">
            {quickSteps.map((step, index) => (
              <li key={step.title}>
                <span className="home-number">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#244A30" middleColor="#A9C89E" toColor="#FAFAF8" variant="rolling" mirror />

      <section className="home-team home-block">
        <div className="home-width grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <div className="home-photo">
            <img
              src="/assets/web/team.webp"
              alt={t("Teun en Mike staan voor een groene haag, met een keukenmes in de hand", 'Teun and Mike stand in front of a green hedge, holding a kitchen knife')}
              width="1200" height="797"
              loading="lazy"
            />
            <KnifeMilestone />
          </div>
          <div className="max-w-xl">
            <h2>{t('Wij zijn Teun en Mike', 'We’re Teun and Mike')}</h2>
            <p className="home-description">
              {t(
                'Slijpmaat begon aan onze eigen keukentafel in Utrecht. We merkten hoeveel fijner koken is met een scherp mes. Nu slijpen we met de hand de messen van thuiskoks en chefs die dat verschil ook willen voelen.',
                'Slijpmaat started at our own kitchen table in Utrecht. We noticed how much nicer it is to cook with a sharp knife. Now we sharpen knives by hand for home cooks and chefs who want to feel that difference too.',
              )}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('over-ons')}
              className="home-button group mt-7"
            >
              <span>{t('Leer ons kennen', 'Get to know us')}</span>
              <UIcon name="arrow-small-right" className="text-lg transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <InstagramReels />

      <OrganicSectionDivider fromColor="#FAFAF8" middleColor="#E8EFE8" toColor="#FFFFFF" variant="scalloped" />

      <section id="home-prijzen" className="home-prices home-block scroll-mt-24">
        <div className="home-width grid overflow-hidden rounded-[2rem] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative px-7 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="relative max-w-xl">
              <h2>{t('Bekijk direct wat jouw slijpbeurt kost', 'See what your sharpening will cost')}</h2>
              <a
                href={`${paths.particulieren}#calculator`}
                onClick={(event) => handleInternalClick(event, 'particulieren', 'calculator')}
                className="home-button group mt-7"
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

          <div className="home-rates grid grid-cols-3 divide-x divide-white/25 text-center">
            <div className="px-1 sm:px-2">
              <span className="home-rate">{t('€6,50', '€6.50')}</span>
              <span className="mt-1 block text-sm font-bold">{t('Klein', 'Small')}</span>
              <span className="mt-1 block text-xs">{t('tot 15 cm', 'under 15 cm')}</span>
            </div>
            <div className="px-1 sm:px-2">
              <span className="home-rate">{t('€8,50', '€8.50')}</span>
              <span className="mt-1 block text-sm font-bold">{t('Normaal', 'Medium')}</span>
              <span className="mt-1 block text-xs">{t('15-19,99 cm', '15–19.99 cm')}</span>
            </div>
            <div className="px-1 sm:px-2">
              <span className="home-rate">{t('€10,50', '€10.50')}</span>
              <span className="mt-1 block text-sm font-bold">{t('Groot', 'Large')}</span>
              <span className="mt-1 block text-xs">{t('20–24,99 cm', '20–24.99 cm')}</span>
            </div>
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#FFFFFF" middleColor="#E8EFE8" toColor="#F7F4EC" variant="calm" />

      <section className="home-benefits home-block">
        <div className="home-width">
          <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <h2>{t('Goed slijpwerk, makkelijk geregeld', 'Careful sharpening, easy to arrange')}</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('werkwijze')}
              className="home-link group"
            >
              <span>{t('Bekijk onze volledige werkwijze', 'See our full sharpening process')}</span>
              <UIcon name="arrow-small-right" className="text-lg transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </div>

          <div className="home-reasons">
            {qualities.map((quality) => (
              <article key={quality.title}>
                <Check aria-hidden="true" />
                <h3>{quality.title}</h3>
                <p>{quality.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#F7F4EC" middleColor="#F9E4DE" toColor="#FFFFFF" variant="scalloped" mirror />

      <GoogleReviewsSection />

      <section className="relative w-full overflow-hidden bg-white pb-6 pt-2 sm:pb-12 sm:pt-4">
        <ResultatenSlider />
      </section>

      <section className="home-faq home-block">
        <div className="home-width grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div className="max-w-md">
            <h2>{t('Eerst nog iets weten?', 'Still have a question?')}</h2>
            <button
              type="button"
              onClick={() => onNavigate('faq')}
              className="home-link group"
            >
              <span>{t('Bekijk alle vragen', 'See all FAQs')}</span>
              <UIcon name="arrow-small-right" className="text-lg transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </div>

          <div>
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>
                  <span>{faq.question}</span>
                  <UIcon name="plus" />
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#FFFFFF" middleColor="#F9E4DE" toColor="#E87B5B" variant="calm" />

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
