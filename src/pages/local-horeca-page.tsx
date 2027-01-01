import { useTranslation } from '../context/language';
import { SLIJPMAAT_INFO } from '../data/siteData';
import { getLocalHorecaContent, localHorecaPath, type LocalHorecaSlug } from '../data/local-horeca';
import { createWhatsAppUrl } from '../utils/contact';
import { HorecaPage } from './HorecaPage';

export default function LocalHorecaPage({ slug }: { slug: LocalHorecaSlug }) {
  const { language, t } = useTranslation();
  const { place, intro, visitDetails } = getLocalHorecaContent(slug, language);
  const landingPath = localHorecaPath(slug, language);
  const routeHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SLIJPMAAT_INFO.fullAddress)}`;
  const whatsappUrl = createWhatsAppUrl(t(
    `Hoi Teun en Mike, ik wil graag overleggen over het slijpen van onze horecamessen vanuit ${place}.\n\nHerkomstpagina: ${landingPath}`,
    `Hi Teun and Mike, I’d like to discuss sharpening the knives for our kitchen in ${place}.\n\nLanding page: ${landingPath}`,
  ));
  const faqs = [
    {
      question: t(`Halen jullie horecamessen op in ${place}?`, `Do you collect knives from restaurants in ${place}?`),
      answer: (
        <>
          {t(
            `Vanuit ${place} breng en haal je de messen zelf op afspraak in Utrecht. Wil je vervoer bespreken? Geef vooraf je postcode en het aantal messen door. `,
            `For kitchens in ${place}, the standard option is to drop off and collect your knives in Utrecht by appointment. To discuss transport, give us your postcode and knife count in advance. `,
          )}
          <a href={routeHref} className="font-semibold underline underline-offset-4">
            {t('Bekijk de route naar', 'Get directions to')} {SLIJPMAAT_INFO.fullAddress}
          </a>
        </>
      ),
    },
    {
      question: t('Kunnen de messen van onze hele keuken in één opdracht?', 'Can we bring the whole kitchen’s knives in one batch?'),
      answer: t(
        'Ja. Gladde koksmessen, santoku’s en officemessen kunnen samen in één aanvraag. Geef het geschatte aantal door en meld chips of andere schade bij de opmerkingen. Kartelmessen nemen we niet aan.',
        'Yes. You can include plain-edge chef’s knives, santokus and paring knives in one request. Give us an approximate count and mention chips or other damage in the notes. We don’t accept serrated knives.',
      ),
    },
    {
      question: t('Hoe verpak ik de messen voor de rit naar Utrecht?', 'How should I pack the knives for the trip to Utrecht?'),
      answer: t(
        'Wikkel elk lemmet in een theedoek of gebruik een passende messenhoes. Zet de verpakking goed vast en leg de messen zo neer dat ze onderweg niet kunnen verschuiven.',
        'Wrap each blade in a tea towel or use a well-fitting blade guard. Secure the wrapping and pack the knives so they can’t shift in transit.',
      ),
    },
  ];

  return <HorecaPage local={{ slug, place, intro, visitDetails, whatsappUrl, faqs }} />;
}
