import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from '../context/language';
import { Check } from 'lucide-react';
import { UIcon } from '../components/ui/UIcon';
import { GoogleReviewsSection } from '../components/GoogleReviewsSection';
import { ResultatenSlider } from '../components/ResultatenSlider';
import { KnifeRuler } from '../components/knife-ruler';
import { KnifeMilestone } from '../components/knife-milestone';
import { WebPhoto } from '../components/web-photo';
import { InstagramReels } from '../components/InstagramReels';
import { OrganicSectionDivider } from '../components/OrganicSectionDivider';
import { TrustBar } from '../components/TrustBar';
import { PageId } from '../types';
import { createWhatsAppUrl } from '../utils/contact';
import { getPrices } from '../data/site-data-en';
import { formatEuro } from '../utils/format';

interface HomePageProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
}

const heroPhoto = '/assets/slijpmaat-homepage-hero.jpg';

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { t, paths, language } = useTranslation();
  const regularPrice = formatEuro(getPrices(language).normal.price, language);
  const textLink = 'font-semibold underline underline-offset-4';
  const quickSteps = [
    { title: t('Plan je slijpbeurt', 'Book a sharpening'), text: t('Kies je messen en stuur je aanvraag eenvoudig via WhatsApp.', 'Choose your knives and send your request via WhatsApp.') },
    { title: t('Ophalen of brengen', 'Collection or drop-off'), text: t('We spreken af wanneer we langskomen of wanneer jij je messen brengt.', 'We agree a time to collect your knives or for you to drop them off.') },
    { title: t('Met de hand geslepen', 'Sharpened by hand'), text: t(
      'We slijpen zorgvuldig op Japanse slijpstenen en stroppen de snede af.',
      'We sharpen carefully on Japanese whetstones and finish the edge on a leather strop.',
    ) },
    { title: t('Scherp terug', 'Back to you sharp'), text: t('Meestal heb je je messen binnen 24 tot 48 uur weer in huis.', 'We aim to have your knives back to you within 24–48 hours.') },
  ];

  const qualities = [
    { title: t('Lokaal in Utrecht', 'Local to Utrecht'), text: <>
      <a className={textLink} href={`${paths['ophalen-bezorgen']}#postcodecheck`}>{t('Check je postcode', 'Check your postcode')}</a>
      {t(' om te zien of we je messen ophalen en wat dat kost.', ' to see if we collect in your area and how much it costs.')}
    </> },
    { title: t('Makkelijk geregeld', 'Easy to arrange'), text: t('Snel contact via WhatsApp, duidelijke afspraken en geen ingewikkeld proces.', 'Get in touch via WhatsApp and agree a time with us directly.') },
    { title: t('Duidelijke prijzen', 'Clear prices'), text: <>
      {t(`Een mes met een lemmet van 18 cm slijpen we voor ${regularPrice}. `, `Sharpening a knife with an 18 cm blade costs ${regularPrice}. `)}
      <a className={textLink} href={`${paths.particulieren}#calculator`}>{t('Bereken je prijs', 'Calculate your price')}</a>
    </> },
    { title: t('Langer plezier van je mes', 'Get more life out of your knives'), text: <>
      {t('Zelf aan de slag? Lees ', 'Want to try it yourself? Learn ')}
      <a className={textLink} href={paths['blog-hoe-slijp-je-een-mes']} onClick={event => handleInternalClick(event, 'blog-hoe-slijp-je-een-mes')}>{t('hoe je een keukenmes slijpt op een slijpsteen', 'how to sharpen a kitchen knife on a whetstone')}</a>.
    </> },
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
        {import.meta.env.SSR && <link rel="preload" as="image" type="image/avif" href="/assets/web/gracht-smal.avif" media="(width < 64rem)" fetchPriority="high" />}
        <div className="home-city" aria-hidden="true" />
        <div className="home-cover">
          {import.meta.env.SSR && <link rel="preload" as="image" href={heroPhoto} media="(min-width: 48rem)" fetchPriority="high" />}
          <div className="home-knife">
            <img
              src={heroPhoto}
              alt={t("Koksmes naast een groen kaartje met het Slijpmaat-logo", "Chef’s knife beside a green card with the Slijpmaat logo")}
              width="1254" height="1254" loading="lazy" fetchPriority="high"
            />
            <div className="mates-rays" aria-hidden="true"><i /><i /><i /></div>
          </div>
          <div className="mates-intro">
            <h1>{t('Jouw messenslijper in Utrecht', 'Your knife sharpeners in Utrecht')}</h1>
            <p>
              {t(
                'Wil je je messen laten slijpen? We slijpen ze met de hand op Japanse slijpstenen. We halen ze op in Utrecht of je brengt ze zelf op afspraak.',
                'We sharpen kitchen knives by hand on Japanese whetstones. We can collect them in Utrecht, or you can drop them off by appointment.',
              )}
            </p>

            <div ref={planRef} className="mates-actions">
              <div className="relative">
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
                    </button>
                  </div>
                )}
              </div>

              <a
                href="#home-contact"
                onClick={() => setIsPlanExpanded(false)}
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
            icon: <UIcon name="knife-kitchen" />,
            text: <>{t('Gratis', 'Free')} <strong>{t('leenmessen', 'loan knives')}</strong></>,
          },
          {
            icon: <UIcon name="marker" />,
            text: <>{t('Gratis ophalen & bezorgen', 'Free collection & delivery')} <strong>{t('vanaf €35', 'on orders of €35 or more')}</strong></>,
          },
        ]}
      />

      <OrganicSectionDivider fromColor="#FFFFFF" middleColor="#E8EFE8" toColor="#F7F4EC" variant="calm" />

      <section className="home-choices home-block">
        <div className="home-width">
          <div className="mb-8 max-w-2xl sm:mb-10">
            <h2>{t('Thuiskeuken of professionele keuken?', 'Home or professional kitchen?')}</h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-7">
            {/* Particulieren Card */}
            <a
              href={paths.particulieren}
              onClick={event => handleInternalClick(event, 'particulieren')}
              className="home-choice group"
            >
              <UIcon name="utensils" className="home-symbol" />
              <span className="flex-1 min-w-0">
                <span className="home-choice-title">{t('Voor particulieren', 'For home cooks')}</span>
                <span className="home-choice-link">
                  {t('Bekijk de prijzen ', 'See sharpening prices ')}<UIcon name="arrow-small-right" className="text-lg transition-transform duration-200 group-hover:translate-x-1.5" aria-hidden="true" />
                </span>
              </span>
            </a>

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
                  {t('Naar horeca ', 'For restaurants ')}<UIcon name="arrow-small-right" className="text-lg transition-transform duration-200 group-hover:translate-x-1.5" aria-hidden="true" />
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
            <WebPhoto
              src="/assets/web/team.webp"
              alt={t("Teun en Mike staan voor een groene haag, met een keukenmes in de hand", 'Teun and Mike stand in front of a green hedge, holding a kitchen knife')}
              width="880" height="584"
              loading="lazy" fetchPriority="low"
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
            <a
              href={paths['over-ons']}
              onClick={event => handleInternalClick(event, 'over-ons')}
              className="home-button group mt-7"
            >
              <span>{t('Leer ons kennen', 'Get to know us')}</span>
              <UIcon name="arrow-small-right" className="text-lg transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <InstagramReels />

      <OrganicSectionDivider fromColor="#FAFAF8" middleColor="#E8EFE8" toColor="#FFFFFF" variant="scalloped" />

      <KnifeRuler />

      <OrganicSectionDivider fromColor="#FFFFFF" middleColor="#E8EFE8" toColor="#F7F4EC" variant="calm" />

      <section className="home-benefits home-block">
        <div className="home-width">
          <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <h2>{t('Goed slijpwerk, makkelijk geregeld', 'Careful sharpening, easy to arrange')}</h2>
            </div>
            <a
              href={paths.werkwijze}
              onClick={event => handleInternalClick(event, 'werkwijze')}
              className="home-link group"
            >
              <span>{t('Bekijk onze volledige werkwijze', 'See our full sharpening process')}</span>
              <UIcon name="arrow-small-right" className="text-lg transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </a>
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
            <a
              href={paths.faq}
              onClick={event => handleInternalClick(event, 'faq')}
              className="home-link group"
            >
              <span>{t('Bekijk alle vragen', 'See all FAQs')}</span>
              <UIcon name="arrow-small-right" className="text-lg transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </a>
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
