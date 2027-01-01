import React, { useRef } from 'react';
import { useTranslation } from '../context/language';
import { OrganicSectionDivider } from '../components/OrganicSectionDivider';
import { HeroVideo } from '../components/HeroVideo';
import { ResultatenSlider } from '../components/ResultatenSlider';
import { ZakelijkFormulier } from '../components/ZakelijkFormulier';
import { TrustBar } from '../components/TrustBar';
import { HorecaContactWidget } from '../components/HorecaContactWidget';
import { KnifeRuler } from '../components/knife-ruler';
import { createWhatsAppUrl } from '../utils/contact';
import { formatEuro } from '../utils/format';
import { getPrices } from '../data/site-data-en';
import { isLocalHorecaSlug, localHorecaLocations, localHorecaPath, type LocalHorecaSlug } from '../data/local-horeca';
import { UIcon } from '../components/ui/UIcon';
import {
  ArrowRight,
  Clock3,
  MessageCircle,
  Phone,
} from 'lucide-react';

type LocalHoreca = {
  slug: LocalHorecaSlug;
  place: string;
  intro: string;
  visitDetails: string;
  whatsappUrl: string;
  faqs: { question: string; answer: React.ReactNode }[];
};

export const HorecaPage: React.FC<{ local?: LocalHoreca }> = ({ local }) => {
  const { t, language, paths } = useTranslation();
  const prices = getPrices(language);
  const whatsappUrl = local?.whatsappUrl ?? createWhatsAppUrl(t(
    'Hoi Slijpmaat, ik wil graag overleggen over het slijpen van onze horecamessen.',
    'Hi Slijpmaat, I’d like to discuss sharpening the knives in our professional kitchen.',
  ));
  const quoteSectionRef = useRef<HTMLElement>(null);

  const steps = [
    {
      title: t('Vraag een offerte aan', 'Request a quote'),
      text: t('Hoeveel messen zijn het en van welk type? Vermeld ook eventuele schade en wanneer je ze weer nodig hebt.', 'List the number and types of knives, any damage and when you need them back.'),
    },
    {
      id: 'horeca-buiten-utrecht',
      title: local ? t('Brengen in Utrecht', 'Drop off in Utrecht') : t('Ophalen of langsbrengen', 'Collection or drop-off'),
      text: local
        ? t('We spreken af wanneer je de messen in Utrecht brengt en weer ophaalt.', 'We agree on a time for you to drop off and collect your knives in Utrecht.')
        : t('Binnen ons Utrechtse bezorggebied halen we de messen op. Zelf brengen kan op afspraak.', 'We collect within our Utrecht service area. You can also drop off your knives by appointment.'),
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
    ...(local?.faqs ?? [{
      question: t('Kunnen jullie het ophalen rond onze service plannen?', 'Can you arrange collection around our service?'),
      answer: (
        <>
          {t('We spreken samen af wanneer we de messen ophalen en terugbrengen. ', 'We agree on collection and delivery times with you. ')}
          <a href={`${paths['ophalen-bezorgen']}#postcodecheck`} className="font-semibold underline underline-offset-4">
            {t('Check of je keuken binnen ons bezorggebied valt', 'Check if your kitchen is in our service area')}
          </a>
          {t('. Daarbuiten kun je de messen op afspraak in Utrecht brengen en ophalen.', '. If you’re outside the area, you can drop off and collect your knives in Utrecht by appointment.')}
        </>
      ),
    }]),
    {
      question: t('Wat kost het om koksmessen te laten slijpen voor de horeca?', 'How much does restaurant knife sharpening cost?'),
      answer: (
        <>
          <a href="#horeca-prijzen" className="font-semibold underline underline-offset-4">
            {t('Bekijk het basistarief per mes', 'Check the base rate per knife')}
          </a>
          {t(
            '. Voor jullie keuken maken we een offerte op basis van het aantal messen, het type en de staat van de lemmeten. We spreken vooraf de prijs, planning en betaalwijze af en controleren eventuele factuurgegevens.',
            '. We quote for your kitchen based on the number, type and condition of your knives. We agree on the price, schedule and payment method and confirm any invoicing details before we start.',
          )}
        </>
      ),
    },
    {
      question: t('Wat kost het om een beschadigd mes te herstellen?', 'How much does it cost to repair a damaged knife?'),
      answer: t(
        `Een kleine chip herstellen kost bij een slijpbeurt ${formatEuro(prices.chipRepair.price, language)} extra per mes. Voor een nieuw profiel rekenen we ${formatEuro(prices.profileRepair.price, language)} extra per mes. Beide bedragen zijn inclusief btw. We bespreken de reparatie vooraf.`,
        `With sharpening, small chip repair costs an extra ${formatEuro(prices.chipRepair.price, language)} per knife. Reprofiling costs an extra ${formatEuro(prices.profileRepair.price, language)} per knife. Both rates include VAT. We discuss repairs with you in advance.`,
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
      question: t('Kunnen koks hun eigen messen tegelijk met die van het restaurant laten slijpen?', 'Do you sharpen restaurant knives as well as chefs’ own knives?'),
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
              <h1 className={local && local.place.length >= 16 ? 'long-place' : undefined}>
                {local
                  ? t(`Messen slijpen voor horeca uit ${local.place}`, `Knife sharpening for ${local.place} chefs`)
                  : t('Koksmessen laten slijpen voor horeca', 'Knife sharpening for restaurants')}
              </h1>
              <p>
                {local?.intro ?? t(
                  'Chefs uit heel Nederland zijn op afspraak welkom in Utrecht. We plannen rond jullie service.',
                  'Chefs across the Netherlands can drop off knives in Utrecht by appointment. We work around your service.',
                )}
              </p>
              <div className="mates-actions">
                <a href="#zakelijk-formulier" className="mates-button group">
                  <span>{t('Vraag een horecaofferte aan', 'Request a restaurant quote')}</span>
                  <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </a>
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
          <div id="horecamessen" className="home-width scroll-mt-32">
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

        <OrganicSectionDivider fromColor="#244A30" middleColor="#A9C89E" toColor="#FFFFFF" variant="rolling" mirror />
        <KnifeRuler horeca />
        <OrganicSectionDivider fromColor="#FFFFFF" middleColor="#E8EFE8" toColor="#FAFAF8" variant="calm" />
      </div>

      <section ref={quoteSectionRef} className="peer px-4 pt-5 pb-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 text-left">
            <h2 id="zakelijk-formulier" ref={(node) => { if (node) node.dataset.navigationReady = 'true'; }} tabIndex={-1} className="scroll-mt-28 font-heading text-3xl font-bold text-[#3B7F4B] focus:outline-none sm:scroll-mt-32 sm:text-4xl">{t('Offerte voor jullie keuken', 'A quote for your kitchen')}</h2>
            {local && <p className="mt-3 max-w-2xl leading-relaxed text-[#43594b]">{local.visitDetails}</p>}
          </div>

          <div className="sm:rounded-[2.5rem] sm:border sm:border-[#d9e1d7] sm:bg-white sm:p-8 sm:shadow-sm lg:p-10">
            <ZakelijkFormulier sourceSlug={local?.slug} />
          </div>
        </div>
      </section>

      <div className="home craft pricing">
        <OrganicSectionDivider fromColor="#FAFAF8" middleColor="#A9C89E" toColor="#FFFFFF" variant="calm" />
        <section id="slijpresultaten" aria-labelledby="horeca-slijpresultaten" className="home-block horeca-results scroll-mt-24">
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

          {!local && (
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
          )}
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
