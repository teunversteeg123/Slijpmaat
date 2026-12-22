import React, { useRef } from 'react';
import { useTranslation } from '../context/language';
import { HorecaPrijslijst } from '../components/horeca-prijslijst';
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
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  FileText,
} from 'lucide-react';

export const HorecaPage: React.FC = () => {
  const { t, language } = useTranslation();
  const whatsappUrl = createWhatsAppUrl(t(
    'Hoi Slijpmaat, ik wil graag overleggen over het slijpen van onze horecamessen.',
    'Hi Slijpmaat, I’d like to discuss sharpening the knives in our professional kitchen.',
  ));
  const quoteSectionRef = useRef<HTMLElement>(null);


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
    <div className="horeca-page overflow-hidden bg-[#FAFAF8]">
      <div className="home craft pricing">
        <section className="home-hero">
          <div className="home-width craft-intro">
            <div className="mates-intro">
              <h1>{t('Koksmessen laten slijpen voor horeca', 'Knife sharpening for restaurants')}</h1>
              <p>
                {t(
                  'Wij slijpen jullie messen met de hand op Japanse slijpstenen. Horecaklanten uit heel Nederland kunnen hun messen op afspraak in Utrecht brengen en ophalen. Binnen Utrecht is ook lokale haal- en brengservice mogelijk.',
                  'We sharpen your kitchen knives by hand on Japanese whetstones. Restaurants across the Netherlands can drop off and collect knives in Utrecht by appointment. We can also arrange collection and return delivery within Utrecht.',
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

        <OrganicSectionDivider fromColor="#FAFAF8" middleColor="#E8EFE8" toColor="#F7F4EC" variant="scalloped" />

        <section className="home-benefits home-block">
          <div className="home-width">
            <h2>{t('Zo werkt onze slijpservice voor horeca', 'How sharpening for restaurants works')}</h2>
            <div className="mt-7 grid gap-4 md:grid-cols-3 lg:mt-10 lg:gap-6">
              {stepsBefore.map((item) => (
                <div key={item.num} className="price-step">
                  <span className="home-number">{item.num}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <OrganicSectionDivider fromColor="#F7F4EC" middleColor="#F9E4DE" toColor="#FFFFFF" variant="rolling" mirror />

        <section aria-labelledby={language === 'nl' ? 'horeca-slijpresultaten' : undefined} className="home-block horeca-results">
          {language === 'nl' && (
            <div className="home-width mb-7">
              <h2 id="horeca-slijpresultaten">Koksmessen na een slijpbeurt</h2>
              <p className="home-description max-w-3xl">
                Bekijk het resultaat van handmatig messenslijpen. Van westerse koksmessen tot Japanse santoku’s, ook voor restaurants en andere horecakeukens.
              </p>
            </div>
          )}
          <ResultatenSlider />
        </section>

        <section aria-labelledby="horeca-buiten-utrecht" className="home-block craft-process horeca-appointment">
          <div className="home-width grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h2 id="horeca-buiten-utrecht" className="scroll-mt-28">
                <span className="block">{t('Horeca buiten Utrecht?', 'Outside Utrecht?')}</span>{' '}
                {t('Breng je koksmessen op afspraak', 'Drop off your knives by appointment')}
              </h2>
              <p className="mt-5 max-w-lg leading-relaxed">
                {t(
                  'Ook voor restaurants uit Amsterdam en de rest van Nederland slijpen we koksmessen met de hand. Je brengt en haalt je messen op afspraak in Utrecht.',
                  'We sharpen chef’s knives by hand for restaurants in Amsterdam and across the Netherlands. Drop off and collect your knives in Utrecht at an agreed time.',
                )}
              </p>
              <a href="#zakelijk-formulier" className="home-button group mt-6">
                {t('Naar het horecaformulier', 'Go to the restaurant enquiry form')}
                <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>
            <ol role="list" className="craft-steps">
              {appointmentSteps.map((step, index) => (
                <li key={step.title}>
                  <span aria-hidden="true">{index + 1}</span>
                  <div className="pt-0.5">
                    <h3>{step.title}</h3>
                    <p className="mt-2 leading-relaxed text-[#657068]">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>

      {/* Keep the V1 quote form and its widget behaviour outside the redesign. */}
      <section ref={quoteSectionRef} className="peer px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-left sm:mb-12">
            <h2 id="zakelijk-formulier" ref={(node) => { if (node) node.dataset.navigationReady = 'true'; }} tabIndex={-1} className="scroll-mt-28 font-heading text-3xl font-bold text-[#3B7F4B] focus:outline-none sm:scroll-mt-32 sm:text-4xl">{t('Vraag een offerte aan voor het slijpen van koksmessen', 'Request a quote for sharpening your chef’s knives')}</h2>
          </div>

          <div className="sm:rounded-[2.5rem] sm:border sm:border-[#d9e1d7] sm:bg-white sm:p-8 sm:shadow-sm lg:p-10">
            <ZakelijkFormulier />
          </div>

          {/* Duidelijke zakelijke prijslijst op bijbehorende stijlvolle wijze onder het formulier */}
          <HorecaPrijslijst illustrated />
        </div>
      </section>

      <div className="home craft pricing">
        <OrganicSectionDivider fromColor="#FAFAF8" middleColor="#A9C89E" toColor="#244A30" variant="calm" />

        <section className="home-steps home-block">
          <div className="home-width">
            <h2>{t('Wat gebeurt er na je aanvraag?', 'What happens after you enquire?')}</h2>
            <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:mt-10 xl:grid-cols-4">
              {postOrderSteps.map(({ step, title, desc, icon: Icon }) => (
                <li key={step}>
                  <div className="flex items-center justify-between">
                    <span className="home-number">{step}</span>
                    <Icon strokeWidth={1.75} className="size-6 text-[#3B7F4B]" aria-hidden="true" />
                  </div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <OrganicSectionDivider fromColor="#244A30" middleColor="#A9C89E" toColor="#FFFFFF" variant="scalloped" mirror />

        <section id="faq" ref={(node) => { if (node) node.dataset.navigationReady = 'true'; }} className="home-faq home-block scroll-mt-24">
          <div className="home-width grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <h2>{t('Veelgestelde vragen over messen slijpen voor horeca', 'FAQs about knife sharpening for restaurants')}</h2>
              <p className="home-description">
                {t(
                  'Hier vind je direct antwoord op de meest gestelde vragen van chefs en ondernemers over planning, Japanse slijpstenen, prijzen en betaling.',
                  'Answers to common questions from chefs and restaurant owners about scheduling, Japanese whetstones, prices and payment.',
                )}
              </p>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="home-link">
                <span>{t('Bespreek direct via WhatsApp met Teun of Mike', 'Talk to Teun or Mike on WhatsApp')}</span>
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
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
