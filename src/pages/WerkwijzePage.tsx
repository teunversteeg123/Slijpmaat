import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from '../context/language';
import { Pause, Play } from 'lucide-react';
import { PageId } from '../types';
import { OrganicSectionDivider } from '../components/OrganicSectionDivider';
import { UIcon } from '../components/ui/UIcon';
import { TrustBar } from '../components/TrustBar';
import { LogoCloud } from '../components/ui/logo-cloud-3';
import { MaterialSlider } from '../components/material-slider';
import { createWhatsAppUrl } from '../utils/contact';

interface WerkwijzePageProps {
  onNavigate: (page: PageId) => void;
}

const SlijpenVideo: React.FC = () => {
  const { t } = useTranslation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const loadRequestedRef = useRef(false);
  const [wantsPlayback, setWantsPlayback] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const update = () => setWantsPlayback(!preference.matches && !connection?.saveData);
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let inView = false;
    const update = () => {
      if (wantsPlayback && inView && !document.hidden) {
        if (!loadRequestedRef.current) {
          loadRequestedRef.current = true;
          video.preload = 'auto';
          video.load();
        }
        // Keep the poster visible until enough video is buffered for a calm start.
        const bufferedAhead = video.buffered.length > 0
          ? video.buffered.end(video.buffered.length - 1) - video.currentTime
          : 0;
        const startBuffer = Math.min(1.5, video.duration || 1.5);
        if (video.currentTime > 0 || video.readyState === 4 || bufferedAhead >= startBuffer) {
          void video.play().catch((error: unknown) => {
            if (!(error instanceof DOMException && error.name === 'AbortError')) {
              setWantsPlayback(false);
            }
          });
        }
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    }, { threshold: 0.1 });
    observer.observe(video);
    document.addEventListener('visibilitychange', update);
    video.addEventListener('progress', update);
    video.addEventListener('canplaythrough', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
      video.removeEventListener('progress', update);
      video.removeEventListener('canplaythrough', update);
      video.pause();
    };
  }, [wantsPlayback]);

  return (
    <div className="craft-film">
      <div className="mates-rays" aria-hidden="true"><i /><i /><i /></div>
      <div className="craft-screen">
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          poster="/assets/web/slijpen.webp"
          aria-label={t("Een keukenmes wordt met de hand geslepen op een Japanse slijpsteen", 'A kitchen knife being sharpened by hand on a Japanese whetstone')}
          className="h-full w-full object-cover"
          onTimeUpdate={hasStarted ? undefined : (event) => {
            if (event.currentTarget.currentTime > 0) setHasStarted(true);
          }}
        >
          <source src="/assets/web/slijpen-loop-640.mp4" media="(max-width: 767px)" type="video/mp4" />
          <source src="/assets/web/slijpen-loop-960.mp4" type="video/mp4" />
        </video>
        {!hasStarted && (
          <img
            src="/assets/web/slijpen.webp"
            alt=""
            aria-hidden="true"
            width={800}
            height={800}
            fetchPriority="high"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />
        )}
        <button
          type="button"
          aria-label={wantsPlayback ? t('Video pauzeren', 'Pause video') : t('Video afspelen', 'Play video')}
          onClick={() => setWantsPlayback((previous) => !previous)}
          className="craft-control"
        >
          <span aria-hidden="true">{wantsPlayback ? <Pause /> : <Play />}</span>
        </button>
      </div>
    </div>
  );
};

export const WerkwijzePage: React.FC<WerkwijzePageProps> = ({ onNavigate }) => {
  const { t } = useTranslation();
  const whatsappUrl = createWhatsAppUrl(t(
    'Hoi Teun en Mike, ik heb een vraag over jullie werkwijze en het slijpen van mijn messen!',
    'Hi Teun and Mike, I have a question about how you sharpen knives and what you can do for mine!',
  ));
  const repairWhatsappUrl = createWhatsAppUrl(t(
    'Hoi Teun en Mike, ik heb een beschadigd mes. Kunnen jullie beoordelen welk herstel mogelijk is?',
    'Hi Teun and Mike, one of my knives is damaged. Could you tell me what repairs are possible?',
  ));

  // De vier stappen van inspectie tot eindcontrole.
  const processPhases = [
    {
      title: t('Snede en profiel beoordelen', 'Inspect the edge and blade profile'),
      desc: t(
        'We bekijken het staal, de bestaande slijphoek en de kromming van het lemmet. Zo weten we hoe we het originele profiel kunnen behouden.',
        'We look at the steel, the existing angle and the curve of the blade so we can preserve its original profile.',
      ),
    },
    {
      title: t('De juiste slijpsteen kiezen', 'Choose the right whetstone'),
      desc: t(
        'We kiezen een Japanse slijpsteen die past bij het staal en de staat van de snede, zodat we alleen wegnemen wat nodig is.',
        'We choose a Japanese whetstone to suit the steel and the condition of the edge, so we only remove as much as needed.',
      ),
    },
    {
      title: t('Met de hand slijpen', 'Sharpen by hand'),
      desc: t(
        'We slijpen met de hand op Japanse slijpstenen. Daardoor houden we controle over de slijphoek, de materiaalafname en de afwerking van ieder mes.',
        'We work by hand on Japanese whetstones. That gives us control over the angle, how much steel we remove and the finish on each knife.',
      ),
    },
    {
      title: t('Afwerken op leer en testen', 'Finish on leather and test'),
      desc: t(
        'We verwijderen de braam, werken de snede af op een leren strop met polijstpasta en controleren of het mes van hiel tot punt soepel snijdt.',
        'We remove the burr, finish the edge on a leather strop with polishing compound and check that the knife cuts smoothly from heel to tip.',
      ),
    },
  ];

  // 4 Fotopanelen van het ambacht
  const craftPhotos = [
    {
      number: t('STAP 01', 'STEP 01'),
      title: t('Beoordelen & inspectie', 'Assess and inspect'),
      image: '/assets/web/01-beoordelen.webp',
      alt: t('Handen houden een keukenmes vast om de snede en het profiel te beoordelen', 'Hands hold a kitchen knife to inspect the edge and blade profile'),
    },
    {
      number: t('STAP 02', 'STEP 02'),
      title: t('De juiste Japanse slijpsteen kiezen', 'Choose the right Japanese whetstone'),
      image: '/assets/web/02-stenen-kiezen.webp',
      alt: t('Gele en blauwe Japanse slijpsteen op een houten plank', 'Yellow and blue Japanese whetstones on a wooden board'),
    },
    {
      number: t('STAP 03', 'STEP 03'),
      title: t('Handmatig slijpen met water', 'Sharpen by hand with water'),
      image: '/assets/web/03-slijpen.webp',
      alt: t('Handen slijpen een keukenmes op een gele Japanse slijpsteen', 'Hands sharpen a kitchen knife on a yellow Japanese whetstone'),
    },
    {
      number: t('STAP 04', 'STEP 04'),
      title: t('Afwerken en ontbramen op leer', 'Finish and deburr on leather'),
      image: '/assets/web/04-afwerken.webp',
      alt: t('Handen werken de snede van een keukenmes af op een leren strop', 'Hands finish the edge of a kitchen knife on a leather strop'),
    },
  ];

  const knifeTypes = [
    {
      title: t('Westerse messen', 'Western knives'),
      examples: 'Wüsthof, Zwilling, Sabatier, Diamant Sabatier, Victorinox, etc.',
      angle: t('Slijphoek ca. 15° - 20°', 'Edge angle approx. 15°–20°'),
      desc: t(
        'Westerse messen hebben taaier staal en een rondere snijboog (voor de wiegende snijtechniek). We slijpen een stevige, duurzame snijrand die tegen een stootje kan.',
        'Western knives typically have tougher steel and a rounder cutting edge for a rocking cut. We sharpen them to a sturdy, durable edge that can handle regular use.',
      ),
      image: '/assets/resultaten/slider/slijpresultaat-4046.webp',
      width: 1200,
      alt: t(
        'Westers koksmes met breed lemmet en zwart handvat op een houten snijplank',
        'Western chef’s knife with a wide blade and black handle on a wooden chopping board',
      ),
    },
    {
      title: t('Japanse messen', 'Japanese knives'),
      examples: t(
        'Santoku, Gyuto, Nakiri, VG10, AUS-10, Shirogami & Aogami koolstofstaal',
        'Santoku, gyuto and nakiri knives in VG10, AUS-10, Shirogami or Aogami carbon steel',
      ),
      angle: t('Slijphoek ca. 12° - 15°', 'Edge angle approx. 12°–15°'),
      desc: t(
        'Veel Japanse messen combineren relatief hard staal met een dunne geometrie. We beoordelen de bestaande snijvouw en kiezen een passende Japanse slijpsteen en slijphoek voor het specifieke mes.',
        'Many Japanese knives combine relatively hard steel with a thin blade geometry. We assess the existing bevel and choose a Japanese whetstone and angle to suit the individual knife.',
      ),
      image: '/assets/resultaten/slider/dun-japans-mes-houten-handvat.webp',
      width: 1143,
      alt: t('Dun Japans mes met houten handvat op een houten snijplank', 'Thin Japanese knife with a wooden handle on a wooden chopping board'),
    },
  ];

  // Veelgestelde vragen over werkwijze
  const faqs = [
    {
      q: t('Gaat er veel staal van mijn mes af tijdens het slijpen?', 'How much steel do you take off when sharpening?'),
      a: t(
        'Handmatig slijpen op Japanse slijpstenen geeft ons veel controle over de slijphoek, druk en materiaalafname. We verwijderen wat nodig is om de snede opnieuw op te bouwen en proberen daarbij het profiel en de levensduur van het mes zo goed mogelijk te behouden.',
        'Sharpening by hand on Japanese whetstones gives us control over the angle, pressure and steel removal. We remove what’s needed to restore the edge while preserving the original profile and keeping the knife usable for as long as possible.',
      ),
    },
    {
      q: t('Slijpen jullie ook Japanse messen?', 'Do you sharpen Japanese knives?'),
      a: t(
        'Ja. Japanse koksmessen kunnen sterk verschillen in staal, geometrie en slijpvorm. Stuur bij een bijzonder, kostbaar of enkelzijdig geslepen mes vooraf een foto en het merk of type; dan beoordelen we welke behandeling passend is.',
        'Yes. Japanese chef’s knives vary widely in steel, geometry and edge profile. If yours is unusual, valuable or single-bevel, send us a photo and the brand or type beforehand so we can assess how best to treat it.',
      ),
    },
    {
      q: t('Er zit een flinke chip of hap in mijn lemmet. Kunnen jullie dat maken?', 'There’s a large chip in my blade. Can you repair it?'),
      a: t(
        'Kleine chips en beschadigde punten kunnen we vaak herstellen. We beoordelen eerst hoeveel materiaal daarvoor moet worden verwijderd en wat dit voor het profiel betekent. Bij grotere schade bespreken we de mogelijkheden en prijs altijd vooraf via WhatsApp of telefonisch.',
        'We can often repair small chips and damaged tips. We first assess how much steel we’d need to remove and what that would mean for the profile. For more extensive damage, we always discuss the options and price in advance on WhatsApp or by phone.',
      ),
    },
    {
      q: t('Waarom gebruiken jullie géén elektrische machines?', 'Why don’t you use electric sharpeners?'),
      a: t(
        'Bij machinaal slijpen hangen warmteontwikkeling en materiaalafname af van de machine, snelheid, korrel en uitvoering. Wij kiezen voor handmatig slijpen op Japanse slijpstenen omdat we daarmee de hoek, druk en materiaalafname per mes nauwkeurig kunnen sturen.',
        'With machine sharpening, heat and steel removal depend on the machine, speed, grit and operator. We choose Japanese whetstones so we can control the angle, pressure and steel removal for each knife.',
      ),
    },
    {
      q: t('Wat doen jullie met de originele hoek van mijn mes?', 'What happens to my knife’s original edge angle?'),
      a: t(
        'We kijken altijd naar de bestaande snijvouw en volgen de oorspronkelijke fabriekshoek van het mes. We forceren geen vreemde hoek op je mes, tenzij je in overleg expliciet vraagt om een dunnere of juist robuustere snede.',
        'We inspect the existing bevel and follow the original factory angle. If you ask for a thinner or more robust edge, we’ll discuss what suits your knife before changing it.',
      ),
    },
  ];

  return (
    <div className="home craft">
      <section className="home-hero">
        <div className="home-width craft-intro">
          <div className="mates-intro">
            <h1>{t('Ieder mes met de hand geslepen.', 'Every knife sharpened by hand.')}</h1>
            <p>
              {t(
                'Bij Slijpmaat kiezen we bewust voor handmatig slijpen. We behandelen ieder mes met de hand op Japanse slijpstenen en werken de snede zorgvuldig af op leer. Zo zorgen we voor minimale materiaalafname, behoud van het originele lemmetprofiel en een lange levensduur van je mes.',
                'We sharpen each knife by hand on Japanese whetstones and finish the edge carefully on leather. By removing as little steel as possible, we preserve the original blade shape and help your knife last longer.',
              )}
            </p>

            <div className="mates-actions">
              <button
                type="button"
                onClick={() => onNavigate('particulieren')}
                className="mates-button group"
              >
                <span>{t('Plan mijn slijpbeurt', 'Book my sharpening')}</span>
                <UIcon name="arrow-right" className="text-sm transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mates-app"
              >
                <UIcon brand name="whatsapp" className="text-xl" aria-hidden="true" />
                <span>{t('Stel een vraag via WhatsApp', 'Ask us on WhatsApp')}</span>
              </a>
            </div>
          </div>

          <SlijpenVideo />
        </div>
      </section>

      <TrustBar
        className="home-trust"
        showRating
        items={[
          {
            icon: <UIcon name="clock-three" />,
            text: <>{t('Vaak binnen', 'Often back within')} <strong>{t('24 tot 48 uur weer retour', '24 to 48 hours')}</strong></>,
          },
          {
            icon: <UIcon name="knife-kitchen" />,
            text: <>{t('100%', 'Sharpened entirely')} <strong>{t('handmatig geslepen', 'by hand')}</strong></>,
          },
        ]}
      />

      <section className="craft-gallery hidden sm:block">
        <div className="home-width grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {craftPhotos.map((item) => (
            <figure key={item.image} className="home-photo">
              <img src={item.image} alt={item.alt} width="600" height="600" loading="lazy" decoding="async" />
              <figcaption>
                <span>{item.number}</span>
                {item.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <OrganicSectionDivider
        fromColor="#FAFAF8"
        middleColor="#E8EFE8"
        toColor="#FFFFFF"
        variant="calm"
      />

      <section aria-labelledby="werkwijze-slijpstappen" className="home-block craft-process">
        <div className="home-width">
          <h2 id="werkwijze-slijpstappen" className="max-w-3xl scroll-mt-28">
            {t('Van botte snede naar scherp mes', 'From dull edge to sharp knife')}
          </h2>

          <div className="mt-8 grid items-start gap-8 sm:mt-10 lg:grid-cols-[1fr_0.94fr] lg:items-center lg:gap-12 xl:gap-16">
            <ol className="craft-mobile sm:hidden">
              {processPhases.map((phase, index) => (
                <li key={phase.title}>
                  <details>
                    <summary>
                      <img src={craftPhotos[index].image} alt="" width="80" height="64" loading="lazy" />
                      <span><small>{craftPhotos[index].number}</small>{phase.title}</span>
                      <span aria-hidden="true" className="craft-toggle" />
                    </summary>
                    <p>{phase.desc}</p>
                  </details>
                </li>
              ))}
            </ol>
            <ol role="list" className="craft-steps hidden sm:block">
              {processPhases.map((phase, index) => (
                <li key={phase.title}>
                  <span aria-hidden="true">
                    {index + 1}
                  </span>
                  <div className="pt-0.5">
                    <h3 className="font-heading text-lg font-bold leading-snug text-[#203728] sm:text-xl">{phase.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#657068] sm:text-base">{phase.desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            <figure className="overflow-hidden rounded-[2rem] bg-[#F7F4EC] p-4 sm:p-6">
              <img
                src="/assets/werkwijze/slijpproces-snede.png"
                alt={t(
                  "Diagram van een botte messnede, het slijpproces, de gevormde braam en de uiteindelijke scherpe snede",
                  'Diagram of a dull cutting edge, the sharpening process, the resulting burr and the finished sharp edge',
                )}
                width={622}
                height={360}
                className="h-auto w-full rounded-[1.25rem]"
                loading="lazy"
              />
              <figcaption className="px-1 pb-1 pt-4 sm:px-2 sm:pt-5">
                <h3 className="font-heading text-lg font-bold text-[#203728] sm:text-xl">{t('Wat er met de snede gebeurt', 'What happens to the edge')}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#657068] sm:text-base">
                  {t(
                    'Tijdens het slijpen vormen we de snede opnieuw. Daarbij ontstaat een fijne braam, die we vóór de eindcontrole verwijderen.',
                    'We reshape the edge as we sharpen. This raises a fine burr, which we remove before the final check.',
                  )}
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <MaterialSlider />
      <OrganicSectionDivider
        fromColor="#FFFFFF"
        middleColor="var(--slijpmaat-sage)"
        toColor="var(--forest)"
        variant="scalloped"
        mirror
      />

      <section aria-labelledby="werkwijze-mestypes" className="home-block craft-types">
        <div className="home-width">
          <h2 id="werkwijze-mestypes" className="max-w-3xl scroll-mt-28">
            {t('Elk mes vraagt om een eigen behandeling', 'Each knife needs a different approach')}
          </h2>

          <div className="mt-8 grid gap-4 sm:mt-10 lg:grid-cols-2 lg:gap-6">
            {knifeTypes.map((type) => (
              <article key={type.title} className="grid grid-cols-[5.75rem_minmax(0,1fr)] gap-x-4 gap-y-3 rounded-[2rem] bg-white p-4 ring-1 ring-[#D9E1D7] sm:grid-cols-[9rem_minmax(0,1fr)] sm:grid-rows-[auto_1fr] sm:gap-x-5 sm:gap-y-3 sm:p-5 xl:grid-cols-[11rem_minmax(0,1fr)]">
                <div className="home-photo craft-knife row-start-1 self-start sm:row-span-2">
                  <img src={type.image} alt={type.alt} width={type.width} height={1600} loading="lazy" />
                </div>
                <header className="min-w-0 self-center sm:self-start">
                  <h3 className="font-heading text-xl font-bold leading-tight text-[#203728] sm:text-2xl">{type.title}</h3>
                  <p className="craft-angle">{type.angle}</p>
                </header>
                <div className="col-span-2 min-w-0 sm:col-span-1">
                  <p className="text-sm leading-relaxed text-[#657068] sm:text-base">{type.desc}</p>
                  <p className="mt-3 border-t border-[#D9E1D7] pt-3 text-sm leading-relaxed text-[#657068]">{type.examples}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="craft-repair mt-5 flex flex-col gap-4 rounded-[2rem] border border-white/25 bg-white/5 p-5 text-white sm:mt-6 sm:p-7 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            <div className="max-w-3xl">
              <h3>{t('Een chip of beschadigde punt?', 'A chip or damaged tip?')}</h3>
              <p className="mt-2 text-sm leading-relaxed sm:text-base">
                {t(
                  'Bij een hap in de snede of een verbogen of afgebroken punt bekijken we welk herstel mogelijk is en wat het betekent voor het profiel. Vóór we beginnen stemmen we de behandeling telefonisch of via WhatsApp met je af.',
                  'If there’s a nick in the edge or the tip is bent or broken, we assess what’s repairable and how the work will affect the blade profile. We agree the work with you by phone or WhatsApp before starting.',
                )}
              </p>
            </div>
            <a
              href={repairWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-fit shrink-0 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#244A30] transition-colors hover:bg-[#E8EFE8]"
            >
              <UIcon name="whatsapp" brand className="shrink-0 text-base" aria-hidden="true" />
              {t('Bespreek met je Maat', 'Discuss the damage')}
            </a>
          </div>
        </div>
      </section>
      <OrganicSectionDivider
        fromColor="var(--forest)"
        middleColor="var(--slijpmaat-sage)"
        toColor="#FFFFFF"
        variant="calm"
        mirror
      />

      <LogoCloud />

      <section className="home-block home-faq">
        <div className="home-width grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div className="max-w-md">
            <h2>{t('Veelgestelde vragen', 'Frequently asked questions')}</h2>
            <p className="home-description">
              {t(
                'Wil je meer weten over hoe we omgaan met jouw messen, staalafname of herstel van een chip?',
                'Want to know how we handle your knives, how much steel we remove or how we repair a chip?',
              )}
            </p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="home-link group">
              <span>{t('Stel een persoonlijke vraag via WhatsApp', 'Ask us a question on WhatsApp')}</span>
              <UIcon name="arrow-small-right" className="text-lg transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
          <div>
            {faqs.map((faq) => (
              <details key={faq.q}>
                <summary>
                  <span>{faq.q}</span>
                  <UIcon name="plus" />
                </summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <OrganicSectionDivider
        fromColor="#FFFFFF"
        middleColor="#F9E4DE"
        toColor="#E87B5B"
        variant="calm"
      />

      <section id="werkwijze-contact" className="relative scroll-mt-20 overflow-hidden bg-[#E87B5B] px-4 pb-24 pt-20 text-white sm:px-6 sm:pb-32 sm:pt-28 lg:px-8">
        <div className="relative z-10 mx-auto max-w-7xl">
          <h2 className="max-w-5xl font-heading text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
            {t('Vraag advies aan je Maat', 'Ask us for advice')}
          </h2>
          <p className="mt-6 max-w-4xl text-lg leading-relaxed text-white/95 sm:text-xl">
            {t(
              'Twijfel je over de staat van je mes, een chip of een beschadigde punt? Stuur ons gerust een foto via WhatsApp. Teun of Mike kijkt direct met je mee.',
              'Unsure about your knife’s condition, a chip or a damaged tip? Send us a photo on WhatsApp and Teun or Mike will take a look.',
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
              <UIcon name="comment-alt" className="text-2xl shrink-0 text-[#3B7F4B] transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
            </a>
            <a
              href="tel:+31682074967"
              className="group inline-flex min-h-[72px] items-center justify-between gap-4 rounded-full bg-white px-7 py-4 font-heading text-lg font-bold text-[#3B7F4B] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFF7F3] hover:shadow-lg sm:px-10 sm:text-xl"
            >
              <span>{t('Bel je Maat', 'Call us')}</span>
              <UIcon name="phone-call" className="text-2xl shrink-0 text-[#3B7F4B] transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <OrganicSectionDivider
        fromColor="#E87B5B"
        middleColor="#F9E4DE"
        toColor="#FFFFFF"
        variant="scalloped"
        mirror
      />
    </div>
  );
};
