import { ArrowRight, Plus } from 'lucide-react';
import { OrganicSectionDivider } from '../components/OrganicSectionDivider';
import { ResultatenSlider } from '../components/ResultatenSlider';
import { HorecaPrijslijst } from '../components/horeca-prijslijst';
import { InstagramReels } from '../components/InstagramReels';
import { UIcon, UIconBadge } from '../components/ui/UIcon';
import { SLIJPMAAT_INFO } from '../data/siteData';
import { localHorecaLocations, localHorecaPath, type LocalHorecaSlug } from '../data/local-horeca';
import { PAGE_PATHS } from '../seo';
import { trackAnalyticsEvent } from '../utils/analytics';
import { createWhatsAppUrl } from '../utils/contact';

const buttonClass = 'group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#244A30] px-6 py-3 text-center font-heading font-bold text-white transition-colors hover:bg-[#203728] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#244A30]';
const titleClass = 'font-heading text-3xl font-bold text-[#3B7F4B] sm:text-4xl';
const textLinkClass = 'inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#3B7F4B] hover:underline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#3B7F4B]';
const contactButtonClass = 'inline-flex min-h-[72px] items-center justify-between gap-4 rounded-full bg-white px-7 py-4 font-heading text-lg font-bold text-[#3B7F4B] shadow-md transition-colors hover:bg-[#FFF7F3] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#203728] sm:px-10 sm:text-xl';

const serviceCards = [
  { icon: 'marker', title: 'Zelf langsbrengen', text: SLIJPMAAT_INFO.fullAddress },
  { icon: 'comment-alt', title: 'Gepland rond jullie service', text: 'Teun of Mike bevestigt vóór de slijpbeurt wanneer je de messen brengt en weer kunt ophalen.' },
  { icon: 'euro', title: 'Vooraf een duidelijke prijs', text: 'Geef het aantal messen en eventuele schade door. We stemmen de prijs af voordat we aan de slag gaan.' },
  { icon: 'leaf', title: 'Met de hand geslepen', text: 'Van gladde officemessen tot santoku’s en koksmessen. We stemmen de slijpbeurt af op het type mes en de staat van het lemmet.' },
] as const;

const faqs = (place: string) => [
  { question: `Halen jullie horecamessen op in ${place}?`, answer: `Voor horecakeukens in ${place} is zelf brengen en ophalen in Utrecht de vaste route. Wil je vervoer bespreken? Geef vooraf je postcode en het aantal messen door.` },
  { question: 'Hoe lang zijn we onze messen kwijt?', answer: 'Dat hangt af van het aantal messen, hun staat en onze planning. Laat weten op welke dag en hoe laat jullie de messen uiterlijk nodig hebben. Dan bespreken we wat haalbaar is.' },
  { question: 'Kunnen de messen van onze hele keuken in één opdracht?', answer: 'Ja. Geef het geschatte aantal en de soorten messen door. Gladde koksmessen, santoku’s en officemessen kunnen samen in één aanvraag. Meld chips of andere schade bij de opmerkingen. Kartelmessen nemen we niet aan.' },
  { question: 'Wat kost het om meerdere horecamessen te laten slijpen?', answer: 'De horecaprijslijst geeft de basistarieven per soort en maat. Geef je geschatte aantal messen en eventuele schade door via het formulier. Voor grotere aantallen ontvang je een voorstel inclusief btw. We starten na je akkoord.' },
  { question: 'Hoe verpak ik de messen voor de rit naar Utrecht?', answer: 'Wikkel elk lemmet in een theedoek of gebruik een passende messenhoes. Zet de verpakking goed vast en leg de messen zo neer dat ze onderweg niet kunnen verschuiven.' },
  { question: 'Kunnen we terugkerend onderhoud afspreken?', answer: 'Ja. Geef aan hoeveel messen je per keer wilt aanbieden en hoe vaak je een slijpbeurt nodig hebt. Dan bespreken we een planning die bij jullie keuken past.' },
];

export default function LocalHorecaPage({ slug }: { slug: LocalHorecaSlug }) {
  const { place, heading, intro, visitDetails } = localHorecaLocations[slug];
  const landingPath = localHorecaPath(slug);
  const teamPhoto = '/assets/team/teun-en-mike-met-kaartje';
  const routeHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SLIJPMAAT_INFO.fullAddress)}`;
  const quoteHref = `${PAGE_PATHS.horeca}?herkomst=${slug}#zakelijk-formulier`;
  const trackQuoteClick = () => trackAnalyticsEvent('navigation_click', {
    from_path: landingPath,
    to_path: PAGE_PATHS.horeca,
  });

  return (
    <>
      <section className="site-hero site-hero-inset relative overflow-hidden bg-[#FAFAF8] pb-4 pt-2 sm:pb-8 sm:pt-4 lg:min-h-[580px] lg:pb-12">
        <div className="site-hero-grid relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-7 py-6 sm:py-10 lg:min-h-[540px] lg:grid-cols-2 lg:gap-14 lg:py-8 xl:gap-20">
          <div className="site-hero-copy px-4 sm:px-6 lg:px-0">
          <h1 className="max-w-3xl text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight text-[#3B7F4B] sm:text-5xl lg:text-6xl">{heading}</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#465B4A] sm:mt-5 sm:text-lg sm:leading-8">{intro}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={quoteHref} onClick={trackQuoteClick} className={buttonClass}>
              Vraag een horecaofferte aan
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <a href="#horecamessen" className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#244A30] px-6 py-3 font-heading font-bold text-[#244A30] transition-colors hover:bg-[#E8EFE8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#244A30]">
              Lees meer
            </a>
          </div>
          </div>
          <div className="site-hero-media site-hero-media-wide relative mx-auto w-full max-w-xl px-4 sm:px-6 lg:px-0">
            <div className="mobile-media-frame aspect-[4/3] w-full overflow-hidden rounded-[2.5rem] border border-[#d9e1d7] shadow-lg lg:aspect-square">
            <img
              src={`${teamPhoto}-768.webp`}
              srcSet={`${teamPhoto}-768.webp 768w, ${teamPhoto}-1440.webp 1440w`}
              sizes="(min-width: 1024px) 576px, (min-width: 640px) 528px, 100vw"
              alt="Teun en Mike houden samen een groen Slijpmaat-kaartje vast"
              width={4288}
              height={2848}
              fetchPriority="high"
              className="block h-full w-full object-cover"
            />
            </div>
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#FAFAF8" middleColor="#E8EFE8" toColor="#F7F4EC" variant="calm" />

      <section id="horecamessen" className="relative scroll-mt-32 overflow-hidden bg-[#F7F4EC] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-[#E8EFE8]/70 blur-2xl" />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid items-end gap-3 lg:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <h2 className={titleClass}>Goed slijpwerk voor je horecakeuken</h2>
              <p className="mt-4 leading-7 text-[#657068]">{visitDetails}</p>
            </div>
            <a href={PAGE_PATHS.werkwijze} className={textLinkClass}>
              Bekijk onze werkwijze <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {serviceCards.map(({ icon, title, text }) => (
              <article key={title} className="rounded-[1.75rem] bg-white p-6 shadow-xs">
                <UIconBadge name={icon} variant="soft" size="md" rounded="2xl" className="mb-4" />
                <h3 className="font-heading text-xl font-bold text-[#3B7F4B]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#657068]">{text}</p>
                {icon === 'marker' && (
                  <a href={routeHref} className={textLinkClass}>
                    Bekijk de route vanaf jouw locatie <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#F7F4EC" middleColor="#F9E4DE" toColor="#FFFFFF" variant="scalloped" mirror />

      <div id="horeca-prijzen" className="scroll-mt-24 bg-white px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
        <div className="mx-auto flow-root max-w-7xl">
          <HorecaPrijslijst heading="h2" />
          <a href={quoteHref} onClick={trackQuoteClick} className={`${buttonClass} mt-6 w-full sm:w-auto`}>
            Vraag een horecaofferte aan <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <OrganicSectionDivider fromColor="#FFFFFF" middleColor="#E8EFE8" toColor="#FAFAF8" variant="calm" />

      <section className="overflow-hidden bg-[#FAFAF8] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <div className="relative isolate max-sm:-mx-4">
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-6 -left-6 h-40 w-40 rounded-[42%_58%_62%_38%/55%_42%_58%_45%] bg-[#A9C89E] sm:-bottom-8 sm:-left-8 sm:h-52 sm:w-52" />
            <img src="/assets/team/teun-en-mike-met-mes.webp" alt="Teun en Mike staan voor een groene haag met een keukenmes" loading="lazy" decoding="async" className="mobile-media-frame relative z-10 aspect-[3/2] w-full rounded-[2rem] object-cover shadow-sm" />
          </div>
          <div className="max-w-xl">
            <h2 className={titleClass}>Wij zijn Teun en Mike</h2>
            <p className="mt-5 leading-8 text-[#657068] sm:text-lg">Slijpmaat begon aan onze keukentafel in Utrecht. Daar slijpen we nog steeds met de hand op Japanse slijpstenen. We bekijken per mes wat het lemmet nodig heeft, van een onderhoudsbeurt tot het herstellen van een kleine chip.</p>
            <a href={PAGE_PATHS['over-ons']} className="mt-7 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#3B7F4B] px-6 py-3 text-sm font-bold text-white hover:bg-[#315F3B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B7F4B]">
              Leer ons kennen <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <InstagramReels skipLink={{ href: '#slijpresultaten', label: 'Verder naar de resultaatfoto’s' }} copy={{
        title: 'Kijk mee tijdens het slijpen',
        description: 'Van de eerste halen over de Japanse slijpsteen tot de scherpteproef. In deze filmpjes zie je hoe we een keukenmes met de hand slijpen en afwerken.',
      }} />

      <OrganicSectionDivider fromColor="#FAFAF8" middleColor="#E8EFE8" toColor="#FFFFFF" variant="scalloped" />

      <section id="slijpresultaten" className="relative w-full scroll-mt-24 overflow-hidden bg-white pb-6 pt-2 sm:pb-12 sm:pt-4">
        <ResultatenSlider />
      </section>

      <section className="relative overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div aria-hidden="true" className="pointer-events-none absolute -left-20 top-1/3 h-64 w-64 rounded-full bg-[#F4F7F4] opacity-80 blur-2xl" />
        <div className="relative mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div>
            <h2 className={titleClass}>Eerst nog iets weten?</h2>
            <a href={PAGE_PATHS.faq} className={`${textLinkClass} mt-3`}>
              Bekijk alle vragen <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
          <div className="space-y-3">
            {faqs(place).map(({ question, answer }) => (
              <details key={question} className="group rounded-2xl border border-[#d9e1d7]/60 bg-[#FAFAF8] p-5 shadow-xs transition-colors hover:border-[#3B7F4B]/40 hover:bg-white open:border-[#3B7F4B]/50 open:bg-white">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 rounded-sm font-heading text-base font-bold text-[#3B7F4B] marker:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B7F4B] sm:text-lg [&::-webkit-details-marker]:hidden">
                  <span>{question}</span>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#E8EFE8] transition-transform group-open:rotate-45">
                    <Plus className="size-4" aria-hidden="true" />
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-[#657068]">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#FFFFFF" middleColor="#F9E4DE" toColor="#E87B5B" variant="calm" />

      <section className="bg-[#E87B5B] px-4 pb-24 pt-20 text-white sm:px-6 sm:pb-32 sm:pt-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-heading text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">Neem contact op met je Maat</h2>
          <p className="mt-6 max-w-4xl text-lg leading-relaxed sm:text-xl">Twijfel je over een mes of wil je de planning bespreken? App of bel Teun of Mike.</p>
          <div className="mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
            <a href={createWhatsAppUrl(`Hoi Teun en Mike, ik wil graag overleggen over het slijpen van onze horecamessen vanuit ${place}.\n\nHerkomstpagina: ${landingPath}`)} target="_blank" rel="noopener noreferrer" className={contactButtonClass}>
              Stuur je Maat een appje <UIcon name="whatsapp" brand className="text-2xl sm:text-3xl" aria-hidden="true" />
            </a>
            <a href={`tel:${SLIJPMAAT_INFO.whatsappNumber}`} className={contactButtonClass}>
              Bel je Maat <UIcon name="phone-call" className="text-2xl sm:text-3xl" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
      <OrganicSectionDivider fromColor="#E87B5B" middleColor="#F9E4DE" toColor="#FFFFFF" variant="scalloped" mirror />
    </>
  );
}
