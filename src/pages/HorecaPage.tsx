import React, { useRef } from 'react';
import { useTranslation } from '../context/language';
import { OrganicSectionDivider } from '../components/OrganicSectionDivider';
import { HeroVideo } from '../components/HeroVideo';
import { ResultatenSlider } from '../components/ResultatenSlider';
import { ZakelijkFormulier } from '../components/ZakelijkFormulier';
import { TrustBar } from '../components/TrustBar';
import { HorecaContactWidget } from '../components/HorecaContactWidget';
import { createWhatsAppUrl } from '../utils/contact';
import { isLocalHorecaSlug, localHorecaLocations, localHorecaPath } from '../data/local-horeca';
import { UIcon } from '../components/ui/UIcon';
import {
  ArrowRight,
  Clock3,
  MessageCircle,
  Phone,
} from 'lucide-react';

export const HorecaPage: React.FC = () => {
  const { t, language } = useTranslation();
  const whatsappUrl = createWhatsAppUrl(t(
    'Hoi Slijpmaat, ik wil graag overleggen over het slijpen van onze horecamessen.',
    'Hi Slijpmaat, I’d like to discuss sharpening the knives in our professional kitchen.',
  ));
  const quoteSectionRef = useRef<HTMLElement>(null);

  const steps = [
    {
      title: t('Vraag een offerte aan', 'Request a quote'),
      text: t('Geef aan hoeveel messen jullie hebben en wanneer je ze weer nodig hebt.', 'Tell us how many knives you have and when you need them back.'),
    },
    {
      id: 'horeca-buiten-utrecht',
      title: t('Ophalen of langsbrengen', 'Collection or drop-off'),
      text: t('In Utrecht halen we de messen op. Van buiten de stad? Breng ze op afspraak naar Utrecht.', 'We collect within Utrecht. From outside the city, drop off your knives in Utrecht by appointment.'),
    },
    {
      title: t('Met de hand geslepen', 'Sharpened by hand'),
      text: t('We slijpen elk mes op Japanse slijpstenen en werken de snede af op leer.', 'We sharpen each knife on Japanese whetstones and finish the edge on leather.'),
    },
    {
      title: t('Terug in de keuken', 'Back in the kitchen'),
      text: t('Meestal zijn jullie messen binnen 24 tot 48 uur weer klaar. We spreken de planning vooraf af.', 'Your knives are usually ready within 24 to 48 hours. We agree on timing in advance.'),
    },
  ];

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
    <div className="horeca-page overflow-hidden bg-[#FAFAF8]">
      <div className="home craft pricing">
        <section className="home-hero">
          <div className="home-width craft-intro">
            <div className="mates-intro">
              <h1>{t('Koksmessen laten slijpen voor horeca', 'Knife sharpening for restaurants')}</h1>
              <p>
                {t(
                  'We plannen de slijpbeurt rond jullie service. Je krijgt vooraf een offerte en kunt gratis leenmessen aanvragen.',
                  'We schedule sharpening around your kitchen service. We’ll quote upfront and you can request free loan knives.',
                )}
              </p>
              <div className="mates-actions">
                <button
                  type="button"
                  onClick={() => document.getElementById('zakelijk-formulier')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  className="mates-button group"
                >
                  <span>{t('Vraag een horecaofferte aan', 'Request a restaurant quote')}</span>
                  <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="craft-film">
              <div className="mates-rays" aria-hidden="true"><i /><i /><i /></div>
              <div className="craft-screen">
                <HeroVideo
                  className="price-film"
                  src="/assets/web/tomaat-website-video-960.mp4"
                  mobileSrc="/assets/web/tomaat-website-video-640.mp4"
                  ariaLabel={t('Een scherp keukenmes snijdt soepel door een tomaat', 'A sharp kitchen knife slices smoothly through a tomato')}
                />
              </div>
            </div>
          </div>
        </section>

        <TrustBar
          className="home-trust"
          items={[
            {
              icon: <Clock3 aria-hidden="true" />,
              text: <>{t('Afgestemd op', 'Scheduled around')} <strong>{t('jullie planning', 'your kitchen')}</strong></>,
            },
            {
              icon: <UIcon name="knife-kitchen" />,
              text: <>{t('Krijg', 'Borrow knives')} <strong>{t('gratis leenmessen', 'free of charge')}</strong></>,
            },
          ]}
        />
      </div>
      <div className="home">
        <OrganicSectionDivider fromColor="#FAFAF8" middleColor="#A9C89E" toColor="#244A30" variant="calm" />
        <section className="home-steps home-block home-route" id="horeca-stappen">
          <div className="home-width">
            <div className="mb-10 max-w-2xl sm:mb-12">
              <h2>{t('Eenvoudig van bot naar vlijmscherp', 'From dull to razor sharp')}</h2>
            </div>

            <ol className="steps-route">
              {steps.map((step, index) => (
                <li key={step.title} id={step.id} className="scroll-mt-32">
                  <span className="home-number">{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <OrganicSectionDivider fromColor="#244A30" middleColor="#A9C89E" toColor="#FAFAF8" variant="rolling" mirror />
      </div>

      {/* Keep the V1 quote form and its widget behaviour outside the redesign. */}
      <section ref={quoteSectionRef} className="peer px-4 pt-5 pb-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 text-left">
            <h2 id="zakelijk-formulier" ref={(node) => { if (node) node.dataset.navigationReady = 'true'; }} tabIndex={-1} className="scroll-mt-28 font-heading text-3xl font-bold text-[#3B7F4B] focus:outline-none sm:scroll-mt-32 sm:text-4xl">{t('Offerte voor jullie keuken', 'A quote for your kitchen')}</h2>
          </div>

          <div className="sm:rounded-[2.5rem] sm:border sm:border-[#d9e1d7] sm:bg-white sm:p-8 sm:shadow-sm lg:p-10">
            <ZakelijkFormulier />
          </div>
        </div>
      </section>

      <div className="home craft pricing">
        <OrganicSectionDivider fromColor="#FAFAF8" middleColor="#A9C89E" toColor="#FFFFFF" variant="calm" />
        <section aria-labelledby="horeca-slijpresultaten" className="home-block horeca-results">
          <div className="home-width mb-7">
            <h2 id="horeca-slijpresultaten">{t('Koksmessen na een slijpbeurt', 'Freshly sharpened chef’s knives')}</h2>
          </div>
          <ResultatenSlider />
        </section>

        <section id="faq" ref={(node) => { if (node) node.dataset.navigationReady = 'true'; }} className="home-faq home-block scroll-mt-24">
          <div className="home-width grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <h2>{t('Veelgestelde vragen van chefs', 'Questions from chefs')}</h2>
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

          <div className="home-width mt-10">
            <details>
              <summary>
                <span>{t('Horecaslijpservice per plaats', 'Restaurant knife sharpening by town')}</span>
                <UIcon name="plus" />
              </summary>
              <ul className="grid gap-x-4 pb-5 sm:grid-cols-2 lg:grid-cols-4">
                {Object.keys(localHorecaLocations).filter(isLocalHorecaSlug)
                  .sort((a, b) => localHorecaLocations[a].place.localeCompare(localHorecaLocations[b].place, language))
                  .map((slug) => (
                    <li key={slug}>
                      <a href={localHorecaPath(slug, language)} className="inline-flex min-h-11 items-center font-semibold text-[#244A30] underline-offset-4 hover:underline">
                        {localHorecaLocations[slug].place}
                      </a>
                    </li>
                  ))}
              </ul>
            </details>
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
      </div>
      <HorecaContactWidget protectedSectionRef={quoteSectionRef} />
    </div>
  );
};
