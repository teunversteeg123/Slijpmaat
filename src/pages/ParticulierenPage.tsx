import React from 'react';
import { useTranslation } from '../context/language';
import { ParticulierenCalculator } from '../components/ParticulierenCalculator';
import { ResultatenSlider } from '../components/ResultatenSlider';
import { UIcon, UIconBadge } from '../components/ui/UIcon';
import { OrganicSectionDivider } from '../components/OrganicSectionDivider';
import { TrustBar } from '../components/TrustBar';
import { createWhatsAppUrl } from '../utils/contact';
import { HeroVideo } from '../components/HeroVideo';
import { usePageReveal } from '../hooks/usePageReveal';

export const ParticulierenPage: React.FC = () => {
  const { t, paths } = useTranslation();
  const stepsRef = usePageReveal<HTMLElement>();
  const whatsappUrl = createWhatsAppUrl(t('Hoi Teun en Mike, ik wil graag mijn messen laten slijpen!', 'Hi Teun and Mike, I’d like to have my knives sharpened!'));

  const stepsBefore = [
    {
      num: '1',
      title: t('Kies je messen', 'Choose your knives'),
      text: t(
        'Selecteer hieronder het aantal messen per formaat. De prijs wordt direct berekend.',
        'Enter how many knives you have in each size below to see the price straight away.',
      ),
    },
    {
      num: '2',
      title: t('Ophalen of langskomen', 'Collection or drop-off'),
      text: t(
        'Vanaf €35 halen en bezorgen we gratis binnen Utrecht. Of breng je messen langs op afspraak.',
        'We collect and return knives free of charge within Utrecht on orders of €35 or more. You can also drop them off by appointment.',
      ),
    },
    {
      num: '3',
      title: t('Snel weer vlijmscherp', 'Sharp again soon'),
      text: t('We proberen jouw messen binnen 24-48 uur weer vlijmscherp terug te leveren.', 'We aim to have your knives back to you sharp within 24–48 hours.'),
    },
  ];

  const postOrderSteps = [
    {
      step: '01',
      title: t('Persoonlijke afstemming via WhatsApp', 'Arrange the details on WhatsApp'),
      desc: t(
        'Zodra je jouw bestelling verstuurt, reageert Teun of Mike vlot om het ophaaltijdvak of afgiftemoment met je af te stemmen.',
        'When you send your order, Teun or Mike will get back to you promptly to agree a collection window or drop-off time.',
      ),
      icon: 'comment-alt',
    },
    {
      step: '02',
      title: t('Messen veilig meegeven', 'Pack your knives safely'),
      desc: t(
        'Rol je messen simpelweg in een schone theedoek of krant. Onze koerier heeft zelf ook veilige transporttassen bij zich.',
        'Wrap your knives in a clean tea towel or newspaper. Our courier brings a secure transport bag as well.',
      ),
      icon: 'box-alt',
    },
    {
      step: '03',
      title: t('Met de hand geslepen op Japanse slijpstenen', 'Sharpened by hand on Japanese whetstones'),
      desc: t(
        'Wij werken vanuit huis in Utrecht. Hier beoordelen we de snede zorgvuldig, slijpen we op Japanse slijpstenen en stroppen we af op leer.',
        'We work from home in Utrecht. We inspect the edge carefully, sharpen it on Japanese whetstones and finish it on leather.',
      ),
      icon: 'knife-kitchen',
    },
    {
      step: '04',
      title: t('Vlijmscherp terug & achteraf betalen', 'Get your knives back sharp and pay afterwards'),
      desc: t(
        'Doorgaans staan we binnen 24-48 uur weer op de stoep met scherpe messen. Betalen kan met contant, Tikkie of een betaalverzoek.',
        'We’re usually back at your door with your sharpened knives within 24–48 hours. You can pay in cash, via Tikkie or with a payment request.',
      ),
      icon: 'credit-card',
    },
  ];

  const faqs = [
    {
      question: t('Hoe geef ik mijn messen veilig mee?', 'How should I pack my knives safely?'),
      answer: t(
        'Rol je messen eenvoudig in een schone theedoek, handdoek of krant, eventueel met een elastiek eromheen. Wij vervoeren je messen daarna in onze eigen gevoerde ophaal- en bezorgtas. Zo blijven je messen én onze vingers heel.',
        'Wrap your knives in a clean tea towel, towel or newspaper and secure the wrapping with a rubber band if needed. We’ll transport them in our own padded bag to protect both your knives and our hands.',
      ),
    },
    {
      question: t('Welke soorten messen slijpen jullie wel en niet?', 'Which knives can you sharpen?'),
      answer: t(
        'Wij slijpen alle gladde messen: koksmessen, schilmessen, santoku’s, groentemessen en vleesmessen. Ook Japanse messen slijpen we zonder meerprijs. Kartelmessen (zoals broodmessen) en tuingereedschap slijpen we op dit moment niet.',
        'We sharpen straight-edged knives, including chef’s knives, paring knives, santoku knives, vegetable knives and meat knives. There’s no surcharge for Japanese knives. We don’t currently sharpen serrated knives such as bread knives or garden tools.',
      ),
    },
    {
      question: t('Hoe snel heb ik mijn messen weer scherp terug?', 'How quickly will I get my knives back?'),
      answer: t(
        'We proberen jouw messen binnen 24-48 uur weer terug te leveren. We spreken vooraf een duidelijk ophaal- en bezorgmoment met je af, zodat je precies weet wanneer je weer vlijmscherp kunt koken.',
        'We aim to return your knives within 24–48 hours. We’ll agree the collection and return times with you in advance so you know when you can get cooking again.',
      ),
    },
    {
      question: t('Moet ik vooraf betalen?', 'Do I need to pay upfront?'),
      answer: t(
        'Nee, bij Slijpmaat betaal je pas achteraf. Nadat je messen geslepen zijn en we ze weer bij je thuis afleveren, betaal je eenvoudig met contant, Tikkie of een betaalverzoek.',
        'No. You pay after we’ve sharpened your knives and delivered them back to your door. You can pay in cash, via Tikkie or with a payment request.',
      ),
    },
    {
      question: t('Wat als mijn mes een chip of hapje heeft?', 'What if my knife has a chip or nick?'),
      answer: t(
        'Kleine chips of beschadigde punten kunnen we vaak herstellen. Wij beoordelen de schade en kiezen een passende herstelsteen om het profiel weer strak te krijgen. Vermeld dit bij je aanvraag of stuur vooraf een foto via WhatsApp, dan bekijken we wat er nodig is.',
        'We can often repair small chips or damaged tips. We assess the damage and choose a suitable stone to restore the blade profile. Mention it in your request or send us a photo on WhatsApp before booking so we can see what’s needed.',
      ),
    },
  ];

  return (
    <div className="overflow-hidden bg-[#FAFAF8]">
      {/* 1. HERO SECTION (Zonder wazige gloed, met herkenbare organische blobs) */}
      <section className="site-hero site-hero-inset relative overflow-hidden bg-[#FAFAF8] pb-4 pt-2 sm:pb-8 sm:pt-4 lg:min-h-[580px] lg:pb-12">
        {/* Crisp organic SVG blob in top-right background (geen wazige gloed, maar duidelijke blob-vorm) */}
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
            <h1 data-page-intro className="site-hero-title max-w-3xl font-heading text-4xl font-bold leading-[1.02] tracking-tight text-[#3B7F4B] sm:text-5xl lg:text-5xl xl:text-6xl">
              {t('Laat je keukenmessen slijpen', 'Get your kitchen knives sharpened')}
            </h1>
            <p data-page-intro className="site-hero-description mt-5 max-w-2xl text-base leading-7 text-[#657068] sm:text-lg lg:text-xl lg:leading-8">
              {t(
                'Je messen weer scherp. Zonder gedoe. We halen je keukenmessen op binnen ons Utrechtse bezorggebied, slijpen ze met de hand op Japanse slijpstenen en brengen ze scherp terug. Zelf langsbrengen kan op afspraak.',
                'Sharp knives again, without the hassle. We collect your kitchen knives within our Utrecht delivery area, sharpen them by hand on Japanese whetstones and bring them back ready to use. You can also drop them off by appointment.',
              )}
            </p>

            <div className="site-hero-actions mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                className="group inline-flex min-h-13 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#E87B5B] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#C95E3E] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#3B7F4B] active:scale-[0.98] sm:text-base cursor-pointer"
              >
                <span>{t('Bereken prijs & bestel', 'Calculate price & order')}</span>
                <UIcon name="arrow-small-down" className="text-lg" aria-hidden="true" />
              </button>

              <a
                href="#faq"
                className="group inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-[#E87B5B]/20 bg-[#FCEEE8] px-7 py-3.5 text-sm font-bold text-[#C95E3E] transition-all duration-200 hover:bg-[#F8DFD6] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#3B7F4B] sm:text-base"
              >
                <span>{t('Ik heb een vraag', 'I have a question')}</span>
                <UIcon name="arrow-small-down" className="text-lg transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Tomatenvideo met herkenbare organische blob erachter */}
          <div className="site-hero-media site-hero-media-video relative order-2 mx-auto w-full max-w-xl px-4 sm:px-6 lg:order-2 lg:px-0">
            {/* Karakteristieke saliegroene organische blob (zoals op Homepage en Over Ons) */}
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
          { icon: <UIcon name="clock-three" className="text-lg text-[#3B7F4B] shrink-0" aria-hidden="true" />, text: t('Doorgaans binnen 24-48 uur retour', 'Usually back within 24–48 hours') },
          { icon: <UIcon name="marker" className="text-lg text-[#3B7F4B] shrink-0" aria-hidden="true" />, text: t('Gratis ophalen & bezorgen vanaf €35', 'Free collection & delivery on orders of €35 or more') },
        ]}
      />

      {/* 3. VOORAF: KORTE BEZOEKERSFLOW (Warm cream #F7F4EC) - Compact & horizontaal */}
      <section ref={stepsRef} className="relative overflow-hidden bg-[#F7F4EC] px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-1/4 h-72 w-72 rounded-[55%_45%_60%_40%/50%_55%_45%_50%] bg-[#E8EFE8]/70"
        />

        <div className="relative mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-6 max-w-2xl sm:mb-8">
            <h2 className="font-heading text-3xl font-bold text-[#3B7F4B] sm:text-4xl">{t('Eenvoudig van bot naar vlijmscherp', 'From dull to sharp in three steps')}</h2>
          </div>

          {/* 3 Korte Stappen - Horizontale layout & minder hoog */}
          <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3 md:gap-5">
            {stepsBefore.map((item) => (
              <div
                key={item.num}
                data-page-reveal
                className="group relative flex items-start gap-3.5 rounded-2xl border border-[#d9e1d7] bg-white p-4 sm:p-5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3B7F4B]/50 hover:shadow-md"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F9E4DE] font-heading text-xs font-bold text-[#C95E3E] mt-0.5">
                  {item.num}
                </span>
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading text-base font-bold text-[#3B7F4B]">{item.title}</h3>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#657068]">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. RESULTATEN SLIDER (Volledige breedte over de pagina) */}
      <section className="relative w-full overflow-hidden bg-[#FAFAF8] pb-8 pt-4 sm:pb-14 sm:pt-6">
        <ResultatenSlider />
      </section>

      {/* 4. HET BESTELFORMULIER (CALCULATOR) - Volledig geintegreerd, zonder zakelijk knip */}
      <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-left sm:mb-12 sm:text-center">
            <h2 id="calculator" ref={(node) => { if (node) node.dataset.navigationReady = 'true'; }} tabIndex={-1} className="scroll-mt-28 font-heading text-3xl font-bold text-[#3B7F4B] focus:outline-none sm:scroll-mt-32 sm:text-4xl">{t('Prijslijst messen slijpen in Utrecht', 'Knife sharpening prices in Utrecht')}</h2>
          </div>

          <div className="sm:rounded-[2.5rem] sm:border sm:border-[#d9e1d7] sm:bg-white sm:p-8 sm:shadow-sm lg:p-10">
            <ParticulierenCalculator />
          </div>

          <section aria-labelledby="japanse-messen" className="mt-8 rounded-[2rem] border border-[#d9e1d7] bg-[#E8EFE8] p-5 sm:mt-10 sm:p-8">
            <h2 id="japanse-messen" ref={(node) => { if (node) node.dataset.navigationReady = 'true'; }} className="scroll-mt-28 font-heading text-2xl font-bold text-[#3B7F4B] sm:text-3xl">{t('Japanse messen laten slijpen in Utrecht', 'Japanese knife sharpening in Utrecht')}</h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-[#657068]">
              {t(
                'Ook voor een gladde santoku, gyuto of nakiri kun je bij ons terecht. Heb je een enkelzijdig mes of zie je schade aan de snede? Stuur vooraf een foto via WhatsApp, dan bekijken we wat mogelijk is.',
                'We sharpen straight-edged santoku, gyuto and nakiri knives. If yours has a single bevel or a damaged edge, send us a photo on WhatsApp first so we can see what’s possible.',
              )}
            </p>
            <a href={paths['blog-japanse-messen']} className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-[#244A30] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#3B7F4B]">
              {t('Lees de gids over Japanse messen', 'Read the guide to Japanese knives')}
              <UIcon name="arrow-small-right" aria-hidden="true" />
            </a>
          </section>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#FAFAF8" middleColor="#E8EFE8" toColor="#3B7F4B" variant="scalloped" />

      {/* 6. EXTRA INFO OVER HET PROCES NÁ DE BESTELLING (Green section with wave dividers) - Compact & horizontaal */}
      <section className="relative overflow-hidden bg-[#3B7F4B] px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8">
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-8 max-w-2xl sm:mb-10">
            <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">{t('Wat gebeurt er na je bestelling?', 'What happens after you order?')}</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 md:gap-5">
            {postOrderSteps.map((step) => (
              <div
                key={step.step}
                className="group relative flex items-start gap-3.5 rounded-2xl bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:p-5"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F9E4DE] font-heading text-xs font-bold text-[#C95E3E]">
                  {step.step}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-base font-bold text-[#3B7F4B]">{step.title}</h3>
                    <UIconBadge
                      name={step.icon}
                      variant="soft"
                      size="xs"
                      rounded="lg"
                      className="shrink-0"
                    />
                  </div>
                  <p className="mt-1 text-xs leading-5 text-[#657068] sm:text-sm sm:leading-6">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#3B7F4B" middleColor="#A9C89E" toColor="#FFFFFF" variant="rolling" mirror />

      {/* 6. DE 5 BIJBEHORENDE FAQS (Exacte homepage stijl met draaiend plusje) */}
      <section id="faq" ref={(node) => { if (node) node.dataset.navigationReady = 'true'; }} className="relative scroll-mt-24 overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-1/3 h-64 w-64 rounded-full bg-[#F4F7F4] opacity-80"
        />

        <div className="relative z-10 mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div className="max-w-md">
            <h2 className="font-heading text-3xl font-bold text-[#3B7F4B] sm:text-4xl">{t('Vragen over het slijpen?', 'Questions about sharpening?')}</h2>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#3B7F4B] transition-colors hover:text-[#315F3B]"
            >
              <span>{t('Stel een persoonlijke vraag via WhatsApp', 'Ask us on WhatsApp')}</span>
              <UIcon name="arrow-small-right" className="text-lg transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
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

      {/* 7. BOTTOM CONTACT BANNER with top and bottom wave dividers */}
      <section id="particulieren-contact" className="relative scroll-mt-20 overflow-hidden bg-[#E87B5B] px-4 pb-24 pt-20 text-white sm:px-6 sm:pb-32 sm:pt-28 lg:px-8">
        <div className="relative z-10 mx-auto max-w-7xl">
          <h2 className="max-w-5xl font-heading text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
            {t('Neem contact op met je Maat', 'Get in touch')}
          </h2>
          <p className="mt-6 max-w-4xl text-lg leading-relaxed text-white/95 sm:text-xl">
            {t(
              'Heb je een vraag over je messen of twijfel je over een beschadiging? Stuur Teun of Mike direct een appje.',
              'Have a question about your knives or unsure about some damage? Message Teun or Mike directly.',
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
