import { ArrowDown, ArrowRight, Plus } from 'lucide-react';
import { OrganicSectionDivider } from '../components/OrganicSectionDivider';
import { ResultatenSlider } from '../components/ResultatenSlider';
import { KnifeMilestone } from '../components/knife-milestone';
import { HorecaPrijslijst } from '../components/horeca-prijslijst';
import { InstagramReels } from '../components/InstagramReels';
import { UIcon, UIconBadge } from '../components/ui/UIcon';
import { SLIJPMAAT_INFO } from '../data/siteData';
import { getLocalHorecaContent, localHorecaPath, type LocalHorecaSlug } from '../data/local-horeca';
import { useTranslation } from '../context/language';
import { trackAnalyticsEvent } from '../utils/analytics';
import { createWhatsAppUrl } from '../utils/contact';

const buttonClass = 'mates-button text-center';
const textLinkClass = 'home-link';
const contactButtonClass = 'inline-flex min-h-[72px] items-center justify-between gap-4 rounded-full bg-white px-7 py-4 font-heading text-lg font-bold text-[#3B7F4B] shadow-md transition-colors hover:bg-[#FFF7F3] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#203728] sm:px-10 sm:text-xl';

type Translate = ReturnType<typeof useTranslation>['t'];

const serviceCards = (t: Translate) => [
  { icon: 'marker', title: t("Zelf langsbrengen", "Drop off in Utrecht"), text: SLIJPMAAT_INFO.fullAddress },
  { icon: 'comment-alt', title: t("Gepland rond jullie service", "Timing arranged around your service"), text: t("Teun of Mike bevestigt vóór de slijpbeurt wanneer je de messen brengt en weer kunt ophalen.", "Teun or Mike will confirm your drop-off and collection times before sharpening.") },
  { icon: 'euro', title: t("Vooraf een duidelijke prijs", "A clear price upfront"), text: t("Geef het aantal messen en eventuele schade door. We stemmen de prijs af voordat we aan de slag gaan.", "Tell us how many knives you have and mention any damage. We’ll agree the price before we start.") },
  { icon: 'leaf', title: t("Met de hand geslepen", "Sharpened by hand"), text: t("Van gladde officemessen tot santoku’s en koksmessen. We stemmen de slijpbeurt af op het type mes en de staat van het lemmet.", "From plain-edge paring knives to santokus and chef’s knives, we adapt our sharpening to the type and condition of each blade.") },
] as const;

const faqs = (place: string, t: Translate) => [
  { question: t(`Halen jullie horecamessen op in ${place}?`, `Do you collect knives from restaurants in ${place}?`), answer: t(`Voor horecakeukens in ${place} is zelf brengen en ophalen in Utrecht de vaste route. Wil je vervoer bespreken? Geef vooraf je postcode en het aantal messen door.`, `For professional kitchens in ${place}, the standard option is to drop off and collect your knives in Utrecht. If you’d like to discuss transport, give us your postcode and knife count in advance.`) },
  { question: t("Hoe lang zijn we onze messen kwijt?", "How long will we be without our knives?"), answer: t("Dat hangt af van het aantal messen, hun staat en onze planning. Laat weten op welke dag en hoe laat jullie de messen uiterlijk nodig hebben. Dan bespreken we wat haalbaar is.", "It depends on the number and condition of the knives and our availability. Tell us the day and time you need them back and we’ll discuss what’s feasible.") },
  { question: t("Kunnen de messen van onze hele keuken in één opdracht?", "Can we send the whole kitchen’s knives in one batch?"), answer: t("Ja. Geef het geschatte aantal en de soorten messen door. Gladde koksmessen, santoku’s en officemessen kunnen samen in één aanvraag. Meld chips of andere schade bij de opmerkingen. Kartelmessen nemen we niet aan.", "Yes. Give us an approximate count and list the types of knives. You can include plain-edge chef’s knives, santokus and paring knives in one request. Mention chips or other damage in the notes. We don’t accept serrated knives.") },
  { question: t("Wat kost het om meerdere horecamessen te laten slijpen?", "What does it cost to sharpen several kitchen knives?"), answer: t("De horecaprijslijst geeft de basistarieven per soort en maat. Geef je geschatte aantal messen en eventuele schade door via het formulier. Voor grotere aantallen ontvang je een voorstel inclusief btw. We starten na je akkoord.", "The restaurant price list shows base rates by type and size. Use the form to give us an approximate knife count and describe any damage. For larger batches, we send a quote including VAT and start after you approve it.") },
  { question: t("Hoe verpak ik de messen voor de rit naar Utrecht?", "How should I pack the knives for the trip to Utrecht?"), answer: t("Wikkel elk lemmet in een theedoek of gebruik een passende messenhoes. Zet de verpakking goed vast en leg de messen zo neer dat ze onderweg niet kunnen verschuiven.", "Wrap each blade in a tea towel or use a well-fitting blade guard. Secure the wrapping and pack the knives so they can’t shift in transit.") },
  { question: t("Kunnen we terugkerend onderhoud afspreken?", "Can we arrange regular sharpening?"), answer: t("Ja. Geef aan hoeveel messen je per keer wilt aanbieden en hoe vaak je een slijpbeurt nodig hebt. Dan bespreken we een planning die bij jullie keuken past.", "Yes. Tell us how many knives you’d bring each time and how often they need sharpening. We’ll discuss a schedule that suits your kitchen.") },
];

export default function LocalHorecaPage({ slug }: { slug: LocalHorecaSlug }) {
  const { language, paths, t } = useTranslation();
  const { place, intro, visitDetails } = getLocalHorecaContent(slug, language);
  const landingPath = localHorecaPath(slug, language);
  const teamPhoto = '/assets/team/teun-en-mike-met-kaartje';
  const routeHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SLIJPMAAT_INFO.fullAddress)}`;
  const quoteHref = `${paths.horeca}?herkomst=${slug}#zakelijk-formulier`;
  const trackQuoteClick = () => trackAnalyticsEvent('navigation_click', {
    from_path: landingPath,
    to_path: paths.horeca,
  });

  return (
    <div className="home horeca-page local-kitchen">
      <section className="home-hero">
        <div className="home-width craft-intro">
          <div className="mates-intro">
            <h1 className={place.length >= 16 ? 'long-place' : undefined}>
              {t('Messen slijpen', 'Knife sharpening')}{' '}<br />in {place}
            </h1>
            <p>{intro}</p>
            <div className="mates-actions">
            <a href={quoteHref} onClick={trackQuoteClick} className={buttonClass}>
              {t("Vraag een horecaofferte aan", "Request a sharpening quote")}
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <a href="#horecamessen" className="mates-app">
              {t("Lees meer", "Read more")} <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
          </div>
          <div className="home-photo area-portrait">
            <div className="mates-rays" aria-hidden="true"><i /><i /><i /></div>
            <img
              src={`${teamPhoto}-768.webp`}
              srcSet={`${teamPhoto}-768.webp 768w, ${teamPhoto}-1440.webp 1440w`}
              sizes="(min-width: 1024px) 576px, (min-width: 640px) 528px, 100vw"
              alt={t("Teun en Mike houden samen een groen Slijpmaat-kaartje vast", "Teun and Mike holding a green Slijpmaat card together")}
              width={4288}
              height={2848}
              fetchPriority="high"
              className="block w-full"
            />
            <img className="home-signature" src="/assets/over-ons/mike-en-teun-handtekening.png" width="640" height="160" alt="" />
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#FFFFFF" middleColor="#E8EFE8" toColor="#F7F4EC" variant="calm" />

      <section id="horecamessen" className="home-block scroll-mt-32 bg-[#F7F4EC]">
        <div className="home-width">
          <div className="grid items-end gap-3 lg:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <h2>{t("Goed slijpwerk voor je horecakeuken", "Knife sharpening for your kitchen")}</h2>
              <p className="home-description">{visitDetails}</p>
            </div>
            <a href={paths.werkwijze} className={textLinkClass}>
              {t("Bekijk onze werkwijze", "See how we sharpen")} <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {serviceCards(t).map(({ icon, title, text }) => (
              <article key={title} className="rounded-[1.75rem] bg-white p-6 shadow-xs">
                <UIconBadge name={icon} variant="soft" size="md" rounded="2xl" className="mb-4" />
                <h3 className="font-heading text-xl font-bold text-[#3B7F4B]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#657068]">{text}</p>
                {icon === 'marker' && (
                  <a href={routeHref} className={textLinkClass}>
                    {t("Bekijk de route vanaf jouw locatie", "Get directions from your location")} <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#F7F4EC" middleColor="#F9E4DE" toColor="#FFFFFF" variant="scalloped" mirror />

      <div id="horeca-prijzen" className="scroll-mt-24 bg-white pb-16 sm:pb-24">
        <div className="home-width flow-root">
          <HorecaPrijslijst heading="h2" illustrated />
          <a href={quoteHref} onClick={trackQuoteClick} className={`${buttonClass} mt-6 w-full sm:w-auto`}>
            {t("Vraag een horecaofferte aan", "Request a sharpening quote")} <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <OrganicSectionDivider fromColor="#FFFFFF" middleColor="#E8EFE8" toColor="#FAFAF8" variant="calm" />

      <section className="home-team home-block">
        <div className="home-width grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="home-photo">
            <img src="/assets/web/team.webp" alt={t("Teun en Mike staan voor een groene haag met een keukenmes", "Teun and Mike standing in front of a green hedge with a kitchen knife")} loading="lazy" decoding="async" className="aspect-[3/2] w-full object-cover" />
            <KnifeMilestone />
          </div>
          <div className="max-w-xl">
            <h2>{t("Wij zijn Teun en Mike", "We’re Teun and Mike")}</h2>
            <p className="home-description">{t("Slijpmaat begon aan onze keukentafel in Utrecht. Daar slijpen we nog steeds met de hand op Japanse slijpstenen. We bekijken per mes wat het lemmet nodig heeft, van een onderhoudsbeurt tot het herstellen van een kleine chip.", "Slijpmaat started at our kitchen table in Utrecht. We still sharpen by hand there, using Japanese whetstones. We inspect each blade to see what it needs, from routine sharpening to repairing a small chip.")}</p>
            <a href={paths['over-ons']} className="mates-button mt-7">
              {t("Leer ons kennen", "Meet us")} <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <InstagramReels skipLink={{ href: '#slijpresultaten', label: t("Verder naar de resultaatfoto’s", "Skip to sharpening result photos") }} copy={{
        title: t("Kijk mee tijdens het slijpen", "Watch us sharpen by hand"),
        description: t("Van de eerste halen over de Japanse slijpsteen tot de scherpteproef. In deze filmpjes zie je hoe we een keukenmes met de hand slijpen en afwerken.", "See how we sharpen and finish a kitchen knife by hand, from the first passes on a Japanese whetstone to the final sharpness test."),
      }} />

      <OrganicSectionDivider fromColor="#FAFAF8" middleColor="#E8EFE8" toColor="#FFFFFF" variant="scalloped" />

      <section id="slijpresultaten" className="relative w-full scroll-mt-24 overflow-hidden bg-white pb-6 pt-2 sm:pb-12 sm:pt-4">
        <ResultatenSlider />
      </section>

      <section className="home-faq home-block">
        <div className="home-width grid gap-6 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div>
            <h2>{t("Eerst nog iets weten?", "Have a question?")}</h2>
            <a href={paths.faq} className={`${textLinkClass} mt-3`}>
              {t("Bekijk alle vragen", "See all FAQs")} <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
          <div className="space-y-3">
            {faqs(place, t).map(({ question, answer }) => (
              <details key={question} className="group">
                <summary>
                  <span>{question}</span>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#E8EFE8] transition-transform group-open:rotate-45">
                    <Plus className="size-4" aria-hidden="true" />
                  </span>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#FFFFFF" middleColor="#F9E4DE" toColor="#E87B5B" variant="calm" />

      <section className="bg-[#E87B5B] px-4 pb-24 pt-20 text-white sm:px-6 sm:pb-32 sm:pt-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-heading text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">{t("Neem contact op met je Maat", "Get in touch with Slijpmaat")}</h2>
          <p className="mt-6 max-w-4xl text-lg leading-relaxed sm:text-xl">{t("Twijfel je over een mes of wil je de planning bespreken? App of bel Teun of Mike.", "Unsure about a knife or want to discuss timing? Message or call Teun or Mike.")}</p>
          <div className="mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
            <a href={createWhatsAppUrl(t(
              `Hoi Teun en Mike, ik wil graag overleggen over het slijpen van onze horecamessen vanuit ${place}.\n\nHerkomstpagina: ${landingPath}`,
              `Hi Teun and Mike, I’d like to discuss sharpening the knives for our kitchen in ${place}.\n\nLanding page: ${landingPath}`,
            ))} target="_blank" rel="noopener noreferrer" className={contactButtonClass}>
              {t("Stuur je Maat een appje", "Message us on WhatsApp")} <UIcon name="whatsapp" brand className="text-2xl sm:text-3xl" aria-hidden="true" />
            </a>
            <a href={`tel:${SLIJPMAAT_INFO.whatsappNumber}`} className={contactButtonClass}>
              {t("Bel je Maat", "Call us")} <UIcon name="phone-call" className="text-2xl sm:text-3xl" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
      <OrganicSectionDivider fromColor="#E87B5B" middleColor="#F9E4DE" toColor="#FFFFFF" variant="scalloped" mirror />
    </div>
  );
}
