import React from 'react';
import { useTranslation } from '../context/language';
import { ParticulierenCalculator } from '../components/ParticulierenCalculator';
import { ResultatenSlider } from '../components/ResultatenSlider';
import { UIcon } from '../components/ui/UIcon';
import { OrganicSectionDivider } from '../components/OrganicSectionDivider';
import { TrustBar } from '../components/TrustBar';
import { createWhatsAppUrl } from '../utils/contact';
import { HeroVideo } from '../components/HeroVideo';

export const ParticulierenPage: React.FC = () => {
  const { t, paths } = useTranslation();
  const whatsappUrl = createWhatsAppUrl(t('Hoi Teun en Mike, ik wil graag mijn messen laten slijpen!', 'Hi Teun and Mike, I’d like to have my knives sharpened!'));

  const stepsBefore = [
    {
      title: t('Kies je messen', 'Choose your knives'),
      text: t(
        'Selecteer hieronder het aantal messen per formaat. De prijs wordt direct berekend.',
        'Enter how many knives you have in each size below to see the price straight away.',
      ),
    },
    {
      title: t('Ophalen of langskomen', 'Collection or drop-off'),
      text: t(
        'Vanaf €35 halen en bezorgen we gratis binnen Utrecht. Of breng je messen langs op afspraak.',
        'We collect and return knives free of charge within Utrecht on orders of €35 or more. You can also drop them off by appointment.',
      ),
    },
    {
      title: t('Met de hand geslepen', 'Sharpened by hand'),
      text: t('We slijpen elk mes op Japanse slijpstenen en werken de snede af op leer.', 'We sharpen each knife on Japanese whetstones and finish the edge on leather.'),
    },
    {
      title: t('Scherp terug', 'Ready to cook'),
      text: t('Meestal heb je je messen binnen 24 tot 48 uur weer terug.', 'You usually have your knives back within 24 to 48 hours.'),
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
      <div className="home craft pricing">
        <section className="home-hero">
          <div className="home-width craft-intro">
            <div className="mates-intro">
              <h1>{t('Laat je keukenmessen slijpen', 'Get your kitchen knives sharpened')}</h1>
              <p>
                {t(
                  'Je messen weer scherp. Zonder gedoe. We halen je keukenmessen op binnen ons Utrechtse bezorggebied, slijpen ze met de hand op Japanse slijpstenen en brengen ze scherp terug. Zelf langsbrengen kan op afspraak.',
                  'Sharp knives again, without the hassle. We collect your kitchen knives within our Utrecht delivery area, sharpen them by hand on Japanese whetstones and bring them back ready to use. You can also drop them off by appointment.',
                )}
              </p>
              <div className="mates-actions">
                <button
                  type="button"
                  onClick={() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  className="mates-button"
                >
                  <span>{t('Bereken prijs & bestel', 'Calculate price & order')}</span>
                  <UIcon name="arrow-small-down" />
                </button>
                <a href="#faq" className="mates-app">
                  <span>{t('Ik heb een vraag', 'I have a question')}</span>
                  <UIcon name="arrow-small-down" />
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
              icon: <UIcon name="clock-three" />,
              text: <>{t('Vaak binnen', 'Often back within')} <strong>{t('24 tot 48 uur weer retour', '24 to 48 hours')}</strong></>,
            },
            {
              icon: <UIcon name="marker" />,
              text: <>{t('Gratis ophalen & bezorgen', 'Free collection & delivery')} <strong>{t('vanaf €35', 'on orders of €35 or more')}</strong></>,
            },
          ]}
        />

        <OrganicSectionDivider fromColor="#FAFAF8" middleColor="#A9C89E" toColor="#244A30" variant="calm" />

        <section className="home-steps home-block home-route" id="particulier-stappen">
          <div className="home-width">
            <div className="mb-10 max-w-2xl sm:mb-12">
              <h2>{t('Eenvoudig van bot naar vlijmscherp', 'From dull to razor sharp')}</h2>
            </div>

            <ol className="steps-route">
              {stepsBefore.map((step, index) => (
                <li key={step.title}>
                  <span className="home-number">{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <OrganicSectionDivider fromColor="#244A30" middleColor="#A9C89E" toColor="#FFFFFF" variant="rolling" mirror />

        <section className="w-full overflow-hidden bg-white pt-2 sm:pt-4">
          <ResultatenSlider />
        </section>
      </div>

      {/* Keep the original order form outside the V2 styling. */}
      <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-left sm:mb-12 sm:text-center">
            <h2 id="calculator" ref={(node) => { if (node) node.dataset.navigationReady = 'true'; }} tabIndex={-1} className="scroll-mt-28 font-heading text-3xl font-bold text-[#3B7F4B] focus:outline-none sm:scroll-mt-32 sm:text-4xl">{t('Prijslijst messen slijpen in Utrecht', 'Knife sharpening prices in Utrecht')}</h2>
          </div>

          <div className="sm:rounded-[2.5rem] sm:border sm:border-[#d9e1d7] sm:bg-white sm:p-8 sm:shadow-sm lg:p-10">
            <ParticulierenCalculator />
          </div>
        </div>
      </section>

      <div className="home craft pricing">
        <section aria-labelledby="japanse-messen" className="home-width home-block price-guide">
          <div>
            <h2 id="japanse-messen" ref={(node) => { if (node) node.dataset.navigationReady = 'true'; }} className="scroll-mt-28">
              {t('Japanse messen laten slijpen in Utrecht', 'Japanese knife sharpening in Utrecht')}
            </h2>
            <p className="mt-4 max-w-3xl leading-relaxed">
              {t(
                'Ook voor een gladde santoku, gyuto of nakiri kun je bij ons terecht. Heb je een enkelzijdig mes of zie je schade aan de snede? Stuur vooraf een foto via WhatsApp, dan bekijken we wat mogelijk is.',
                'We sharpen straight-edged santoku, gyuto and nakiri knives. If yours has a single bevel or a damaged edge, send us a photo on WhatsApp first so we can see what’s possible.',
              )}
            </p>
            <a href={paths['blog-japanse-messen']} className="home-link mt-3">
              {t('Lees de gids over Japanse messen', 'Read the guide to Japanese knives')}
              <UIcon name="arrow-small-right" />
            </a>
          </div>
          <div className="home-photo craft-knife">
            <img src="/assets/resultaten/slider/dun-japans-mes-houten-handvat.webp" alt="" width="1143" height="1600" loading="lazy" />
          </div>
        </section>

        <OrganicSectionDivider fromColor="#FFFFFF" middleColor="#A9C89E" toColor="#244A30" variant="scalloped" />

        <section className="home-steps home-block">
          <div className="home-width">
            <h2>{t('Wat gebeurt er na je bestelling?', 'What happens after you order?')}</h2>
            <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:mt-10 xl:grid-cols-4">
              {postOrderSteps.map((step) => (
                <li key={step.step}>
                  <div className="flex items-center justify-between">
                    <span className="home-number">{step.step}</span>
                    <UIcon name={step.icon} className="text-2xl text-[#3B7F4B]" />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <OrganicSectionDivider fromColor="#244A30" middleColor="#A9C89E" toColor="#FFFFFF" variant="rolling" mirror />

        <section id="faq" ref={(node) => { if (node) node.dataset.navigationReady = 'true'; }} className="home-faq home-block scroll-mt-24">
          <div className="home-width grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
            <div className="max-w-md">
              <h2>{t('Vragen over het slijpen?', 'Questions about sharpening?')}</h2>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="home-link">
                <span>{t('Stel een persoonlijke vraag via WhatsApp', 'Ask us on WhatsApp')}</span>
                <UIcon name="arrow-small-right" />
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
    </div>
  );
};
