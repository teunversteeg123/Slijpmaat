import type { Language, PageId } from './types';
import { FAQS, SERVICEGEBIED_FAQS } from './data/siteData';
import { EN_FAQS, EN_SERVICEGEBIED_FAQS } from './data/site-data-en';
import { getLocalHorecaContent, isLocalHorecaSlug, localHorecaLocations, localHorecaPath, type LocalHorecaPageId } from './data/local-horeca';

export const SITE_URL = 'https://slijpmaat.nl';
export const KNIFE_SHARPENING_ARTICLE_TITLE = 'Hoe slijp je een keukenmes op een slijpsteen?';
export const JAPANESE_KNIVES_ARTICLE_TITLE = 'Japanse messen: soorten, staal en slijpen';
const SHARPNESS_TEST_ARTICLE_TITLE = 'Hoe test je of je keukenmes scherp is?';
const DEFAULT_SOCIAL_IMAGE = '/assets/slijpmaat-homepage-hero.jpg';
const DEFAULT_SOCIAL_IMAGE_ALT = 'Koksmes naast een groen kaartje met het Slijpmaat-logo';
const EN_DEFAULT_SOCIAL_IMAGE_ALT = 'Chef’s knife beside a green card with the Slijpmaat logo';

type RouteSeo = {
  pageId: PageId;
  path: string;
  label: string;
  title: string;
  description: string;
  index: boolean;
  image?: string;
  imageAlt?: string;
  datePublished?: string;
  dateModified?: string;
  articleHeadline?: string;
};

type SharedPageId = Exclude<PageId, LocalHorecaPageId>;

const DUTCH_ROUTES: (RouteSeo & { pageId: SharedPageId })[] = [
  {
    pageId: 'home',
    path: '/',
    label: 'Home',
    title: 'Messen slijpen in Utrecht | Slijpmaat',
    description: 'Messen laten slijpen in Utrecht? Slijpmaat slijpt met de hand voor particulieren en horeca. Wij halen je messen op en bezorgen ze vaak binnen 2 dagen terug.',
    index: true,
    image: DEFAULT_SOCIAL_IMAGE,
    imageAlt: DEFAULT_SOCIAL_IMAGE_ALT,
  },
  {
    pageId: 'particulieren',
    path: '/particulier/',
    label: 'Particulier',
    title: 'Keukenmessen slijpen in Utrecht: prijzen | Slijpmaat',
    description: 'Bereken wat het kost om je keukenmessen te laten slijpen. Binnen ons Utrechtse servicegebied halen en bezorgen we gratis vanaf €35 bestelwaarde.',
    index: true,
    image: '/assets/tomaat-video-poster.webp',
    imageAlt: 'Koksmes snijdt dunne plakken van een rode tomaat op een houten plank',
  },
  {
    pageId: 'horeca',
    path: '/horeca/',
    label: 'Horeca',
    title: 'Messen slijpen voor horeca | Slijpmaat Utrecht',
    description: 'Koksmessen laten slijpen voor je restaurant of horecakeuken? Slijpmaat slijpt met de hand. Breng je messen op afspraak naar Utrecht.',
    index: true,
    image: '/assets/tomaat-video-poster.webp',
    imageAlt: 'Koksmes snijdt dunne plakken van een rode tomaat op een houten plank',
  },
  {
    pageId: 'werkwijze',
    path: '/werkwijze/',
    label: 'Werkwijze',
    title: 'Zo slijpen wij messen met de hand | Slijpmaat',
    description: 'Bekijk hoe we je mes controleren, met de hand slijpen op Japanse slijpstenen en de snede op leer afwerken. Van eerste inspectie tot eindcontrole.',
    index: true,
    image: '/assets/werkwijze/03-slijpen.webp',
    imageAlt: 'Handen slijpen een keukenmes op een gele Japanse slijpsteen',
  },
  {
    pageId: 'ophalen-bezorgen',
    path: '/servicegebied/',
    label: 'Servicegebied',
    title: 'Messen ophalen en bezorgen in Utrecht | Slijpmaat',
    description: 'Check je postcode voor ophalen en bezorgen in Utrecht. Particulieren en horeca uit heel Nederland kunnen hun messen op afspraak in Utrecht langsbrengen.',
    index: true,
    image: '/assets/kaart-utrecht-bezorggebied-statisch-hd.webp',
    imageAlt: 'Kaart van Utrecht met het vaste bezorggebied en plaatsen op aanvraag',
  },
  {
    pageId: 'blogs',
    path: '/blogs/',
    label: 'Blogs',
    title: 'Blogs over messen slijpen en onderhoud | Slijpmaat',
    description: 'Leer zelf een keukenmes slijpen op een Japanse slijpsteen en ontdek welke Japanse messen en staalsoorten er zijn en hoe je ze onderhoudt.',
    index: true,
    image: '/assets/kennisbank-slijpmaat-kaartje-planten.webp',
    imageAlt: 'Groen Slijpmaat-kaartje tussen frisgroene bladeren',
  },
  {
    pageId: 'blog-hoe-slijp-je-een-mes',
    path: '/blogs/hoe-slijp-je-een-mes/',
    label: KNIFE_SHARPENING_ARTICLE_TITLE,
    title: `${KNIFE_SHARPENING_ARTICLE_TITLE} | Slijpmaat`,
    description: 'Slijp je keukenmes stap voor stap op een Japanse slijpsteen. Leer welke korrel je kiest, hoe je de slijphoek vasthoudt en hoe je de braam verwijdert.',
    index: true,
    image: '/assets/werkwijze/03-slijpen.webp',
    imageAlt: 'Handen slijpen een keukenmes op een gele Japanse slijpsteen',
    articleHeadline: KNIFE_SHARPENING_ARTICLE_TITLE,
    datePublished: '2026-10-15',
    dateModified: '2026-10-17',
  },
  {
    pageId: 'blog-japanse-messen',
    path: '/blogs/japanse-messen/',
    label: JAPANESE_KNIVES_ARTICLE_TITLE,
    title: `${JAPANESE_KNIVES_ARTICLE_TITLE} | Slijpmaat`,
    description: 'Leer welke Japanse messen en staalsoorten er zijn, hoe je een santoku, gyuto of nakiri zelf slijpt en wanneer je je Japanse mes kunt laten slijpen.',
    index: true,
    image: '/assets/resultaten/slider/japans-santokumes.webp',
    imageAlt: 'Japans santokumes met donker handvat op een houten snijplank',
    articleHeadline: JAPANESE_KNIVES_ARTICLE_TITLE,
    datePublished: '2026-11-16',
  },
  {
    pageId: 'blog-mes-scherpte-testen',
    path: '/blogs/hoe-test-je-of-je-mes-scherp-is/',
    label: SHARPNESS_TEST_ARTICLE_TITLE,
    title: `${SHARPNESS_TEST_ARTICLE_TITLE} | Slijpmaat`,
    description: 'Test of je keukenmes nog scherp is met een tomaat en een vel papier. Zo herken je een bot mes en lees je waarom we de nagel- en haartest overslaan.',
    index: true,
    image: '/assets/blog/scherp-mes-tomatentest-pexels-rdne.webp',
    imageAlt: 'Een kok snijdt een rode tomaat op een houten snijplank',
    articleHeadline: SHARPNESS_TEST_ARTICLE_TITLE,
    datePublished: '2026-12-17',
  },
  {
    pageId: 'over-ons',
    path: '/over-ons/',
    label: 'Over ons',
    title: 'Teun en Mike, messenslijpers in Utrecht | Slijpmaat',
    description: 'Maak kennis met Teun en Mike. Lees hoe Slijpmaat aan de keukentafel in Utrecht begon en waarom we messen voor thuiskoks en chefs met de hand slijpen.',
    index: true,
    image: '/assets/team/teun-en-mike-samen.webp',
    imageAlt: 'Slijpmaat-oprichters Teun en Mike staan naast elkaar voor een groene haag',
  },
  {
    pageId: 'faq',
    path: '/veelgestelde-vragen/',
    label: 'Veelgestelde vragen',
    title: 'Veelgestelde vragen over messen slijpen | Slijpmaat',
    description: 'Welke messen kunnen we slijpen? Lees hoe we Japanse messen beoordelen, hoe lang een slijpbeurt duurt en hoe ophalen en bezorgen werkt.',
    index: true,
    image: '/assets/faq-slijpmaat-kaartje-bessen.webp',
    imageAlt: 'Groen Slijpmaat-kaartje tussen oranje bessen en groene bladeren',
  },
  {
    pageId: 'algemene-voorwaarden',
    path: '/algemene-voorwaarden/',
    label: 'Algemene voorwaarden',
    title: 'Algemene voorwaarden · Slijpmaat',
    description: 'Lees de algemene voorwaarden die gelden voor opdrachten, afspraken en dienstverlening van Slijpmaat.',
    index: false,
  },
  {
    pageId: 'privacy',
    path: '/privacyverklaring/',
    label: 'Privacyverklaring',
    title: 'Privacyverklaring · Slijpmaat',
    description: 'Lees hoe Slijpmaat persoonsgegevens verwerkt, beveiligt en bewaart en welke privacyrechten je daarbij hebt.',
    index: false,
  },
];

const ENGLISH_COPY: Record<SharedPageId, Pick<RouteSeo, 'path' | 'label' | 'title' | 'description' | 'imageAlt' | 'articleHeadline'>> = {
  home: {
    path: '/en/', label: 'Home', title: 'Knife sharpening in Utrecht | Slijpmaat',
    description: 'Hand-sharpened knives for home cooks and restaurants in Utrecht. We collect and return your knives, often within two days.',
    imageAlt: EN_DEFAULT_SOCIAL_IMAGE_ALT,
  },
  particulieren: {
    path: '/en/home-cooks/', label: 'Home cooks', title: 'Kitchen knife sharpening prices in Utrecht | Slijpmaat',
    description: 'Find out what it costs to sharpen your kitchen knives. Collection and return are free within our Utrecht service area on orders of €35 or more.',
    imageAlt: 'Chef’s knife cutting thin slices from a red tomato on a wooden board',
  },
  horeca: {
    path: '/en/restaurants/', label: 'Restaurants', title: 'Knife sharpening for restaurants | Slijpmaat Utrecht',
    description: 'Have your chef’s knives sharpened by hand for your restaurant or professional kitchen. Drop off and collect your knives in Utrecht by appointment.',
    imageAlt: 'Chef’s knife cutting thin slices from a red tomato on a wooden board',
  },
  werkwijze: {
    path: '/en/how-we-sharpen/', label: 'How we sharpen', title: 'How we sharpen knives by hand | Slijpmaat',
    description: 'See how we inspect your knife, sharpen it by hand on Japanese whetstones and finish the edge on leather, from the first check to the final inspection.',
    imageAlt: 'Hands sharpening a kitchen knife on a yellow Japanese whetstone',
  },
  'ophalen-bezorgen': {
    path: '/en/service-area/', label: 'Service area', title: 'Knife collection and delivery in Utrecht | Slijpmaat',
    description: 'Check the collection and delivery rate for your Utrecht postcode. Home cooks and restaurants across the Netherlands can drop off by appointment.',
    imageAlt: 'Map of Utrecht showing the standard delivery area and places served on request',
  },
  blogs: {
    path: '/en/blog/', label: 'Blog', title: 'Knife sharpening and care guides | Slijpmaat',
    description: 'Learn how to sharpen a kitchen knife on a Japanese whetstone and find out how to choose and care for Japanese knives.',
    imageAlt: 'Green Slijpmaat card among bright green leaves',
  },
  'blog-hoe-slijp-je-een-mes': {
    path: '/en/blog/how-to-sharpen-a-knife/', label: 'How to sharpen a kitchen knife on a whetstone',
    title: 'How to sharpen a kitchen knife on a whetstone | Slijpmaat',
    description: 'Sharpen a kitchen knife on a Japanese whetstone, step by step. Learn how to choose the right grit, hold the edge angle and remove the burr.',
    imageAlt: 'Hands sharpening a kitchen knife on a yellow Japanese whetstone',
    articleHeadline: 'How to sharpen a kitchen knife on a whetstone',
  },
  'blog-japanse-messen': {
    path: '/en/blog/japanese-knives/', label: 'Japanese knives: types, steel and sharpening',
    title: 'Japanese knives: types, steel and sharpening | Slijpmaat',
    description: 'Explore Japanese knife types and steels, learn to sharpen a santoku, gyuto or nakiri, and find out when to use a sharpening service.',
    imageAlt: 'Japanese santoku knife with a dark handle on a wooden cutting board',
    articleHeadline: 'Japanese knives: types, steel and sharpening',
  },
  'blog-mes-scherpte-testen': {
    path: '/en/blog/how-to-test-if-a-kitchen-knife-is-sharp/',
    label: 'How to tell if your kitchen knife is sharp',
    title: 'How to tell if your kitchen knife is sharp | Slijpmaat',
    description: 'Try the tomato and paper tests to check your kitchen knife. Learn how to spot a dull blade and why we skip the fingernail and arm hair tests.',
    imageAlt: 'A cook slicing a red tomato on a wooden chopping board',
    articleHeadline: 'How to tell if your kitchen knife is sharp',
  },
  'over-ons': {
    path: '/en/about/', label: 'About us', title: 'Meet Teun and Mike, knife sharpeners in Utrecht | Slijpmaat',
    description: 'Meet Teun and Mike. Find out how Slijpmaat started at a kitchen table in Utrecht and why we sharpen knives by hand for home cooks and chefs.',
    imageAlt: 'Slijpmaat founders Teun and Mike standing together in front of a green hedge',
  },
  faq: {
    path: '/en/faq/', label: 'Frequently asked questions', title: 'Knife sharpening FAQs | Slijpmaat',
    description: 'Find out which knives we sharpen, how we assess Japanese knives, how long sharpening takes and how collection and delivery work.',
    imageAlt: 'Green Slijpmaat card among orange berries and green leaves',
  },
  'algemene-voorwaarden': {
    path: '/en/terms-and-conditions/', label: 'Terms and conditions', title: 'Terms and conditions | Slijpmaat',
    description: 'Read the terms and conditions for Slijpmaat orders, appointments and services.',
    imageAlt: EN_DEFAULT_SOCIAL_IMAGE_ALT,
  },
  privacy: {
    path: '/en/privacy-policy/', label: 'Privacy policy', title: 'Privacy policy | Slijpmaat',
    description: 'Read how Slijpmaat processes, protects and stores personal information and what privacy rights you have.',
    imageAlt: EN_DEFAULT_SOCIAL_IMAGE_ALT,
  },
};

const getLocalHorecaRoutes = (language: Language): RouteSeo[] => Object.keys(localHorecaLocations).filter(isLocalHorecaSlug).map((slug) => {
  const location = getLocalHorecaContent(slug, language);
  return {
    pageId: `horeca-${slug}`,
    path: localHorecaPath(slug, language),
    label: language === 'en' ? `Restaurants in ${location.place}` : `Horeca ${location.place}`,
    title: location.title,
    description: location.description,
    index: true,
    image: location.photo.src,
    imageAlt: location.photo.alt,
  };
});

const localisedRoutes: Record<Language, RouteSeo[]> = {
  nl: [...DUTCH_ROUTES, ...getLocalHorecaRoutes('nl')],
  en: [...DUTCH_ROUTES.map((route) => ({ ...route, ...ENGLISH_COPY[route.pageId] })), ...getLocalHorecaRoutes('en')],
};
const ROUTES = [...localisedRoutes.nl, ...localisedRoutes.en];

export const NOT_FOUND_SEO = {
  path: '/404/',
  label: 'Pagina niet gevonden',
  title: 'Pagina niet gevonden · Slijpmaat',
  description: 'Deze pagina bestaat niet of is verplaatst. Ga terug naar Slijpmaat of kies een van de beschikbare pagina’s.',
  index: false,
  image: DEFAULT_SOCIAL_IMAGE,
  imageAlt: DEFAULT_SOCIAL_IMAGE_ALT,
};

const EN_NOT_FOUND_SEO = {
  ...NOT_FOUND_SEO,
  path: '/en/404/',
  label: 'Page not found',
  title: 'Page not found | Slijpmaat',
  description: 'This page does not exist or has moved. Return to Slijpmaat or choose another page.',
  imageAlt: EN_DEFAULT_SOCIAL_IMAGE_ALT,
};

export const getLanguageByPath = (pathname: string): Language => /^\/en(?:\/|$)/.test(pathname) ? 'en' : 'nl';
export const getNotFoundSeo = (language: Language) => language === 'en' ? EN_NOT_FOUND_SEO : NOT_FOUND_SEO;
export const PAGE_PATHS = Object.fromEntries(localisedRoutes.nl.map((route) => [route.pageId, route.path])) as Record<PageId, string>;
const EN_PAGE_PATHS = Object.fromEntries(localisedRoutes.en.map((route) => [route.pageId, route.path])) as Record<PageId, string>;
export const getPagePaths = (language: Language) => language === 'en' ? EN_PAGE_PATHS : PAGE_PATHS;
export const INDEXABLE_ROUTES = ROUTES.filter((route) => route.index);
export const PRERENDER_PATHS = [...ROUTES.map((route) => route.path), NOT_FOUND_SEO.path, EN_NOT_FOUND_SEO.path];
export const getSocialImageUrl = (metadata: Pick<RouteSeo, 'image'>) => `${SITE_URL}${metadata.image ?? DEFAULT_SOCIAL_IMAGE}`;
export const getSocialImageAlt = (metadata: Pick<RouteSeo, 'imageAlt'>) => metadata.imageAlt ?? DEFAULT_SOCIAL_IMAGE_ALT;

const normalizePath = (pathname: string) => {
  const path = pathname.split(/[?#]/, 1)[0] || '/';
  if (path === '/') return path;
  return `${path.replace(/\/+$/, '')}/`;
};

export const getRouteByPath = (pathname: string) => {
  const normalizedPath = normalizePath(pathname);
  return ROUTES.find((route) => route.path === normalizedPath) ?? null;
};

export const getRouteByPage = (pageId: PageId, language: Language = 'nl') =>
  localisedRoutes[language].find((route) => route.pageId === pageId)!;

export const getLanguageAlternates = (pageId: PageId | null) => pageId ? [
  { language: 'nl', path: PAGE_PATHS[pageId] },
  { language: 'en', path: EN_PAGE_PATHS[pageId] },
  { language: 'x-default', path: PAGE_PATHS[pageId] },
] : [];

const faqSchema = (faqs: Array<{ q: string; a: string }>) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
});

const getStructuredData = (pathname: string) => {
  const route = getRouteByPath(pathname);
  const language = getLanguageByPath(pathname);
  const languageTag = language === 'en' ? 'en' : 'nl-NL';
  const paths = getPagePaths(language);
  const metadata = route ?? getNotFoundSeo(language);
  const canonicalUrl = `${SITE_URL}${metadata.path}`;
  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'Slijpmaat',
      inLanguage: ['nl-NL', 'en'],
    },
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: metadata.title,
      description: metadata.description,
      image: getSocialImageUrl(metadata),
      inLanguage: languageTag,
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
  ];

  if (route && route.pageId !== 'home') {
    const breadcrumbItems = route.articleHeadline
      ? [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}${paths.home}` },
          { '@type': 'ListItem', position: 2, name: getRouteByPage('blogs', language).label, item: `${SITE_URL}${paths.blogs}` },
          { '@type': 'ListItem', position: 3, name: route.label, item: canonicalUrl },
        ]
      : [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}${paths.home}` },
          { '@type': 'ListItem', position: 2, name: route.label, item: canonicalUrl },
        ];

    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbItems,
    });
  }

  if (route?.pageId === 'faq') graph.push(faqSchema(language === 'en' ? EN_FAQS : FAQS));
  if (route?.pageId === 'ophalen-bezorgen') graph.push(faqSchema(language === 'en' ? EN_SERVICEGEBIED_FAQS : SERVICEGEBIED_FAQS));
  if (route?.articleHeadline) {
    graph.push({
      '@type': 'BlogPosting',
      '@id': `${canonicalUrl}#article`,
      headline: route.articleHeadline,
      description: route.description,
      image: [getSocialImageUrl(route)],
      datePublished: route.datePublished,
      dateModified: route.dateModified,
      inLanguage: languageTag,
      mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` },
      author: [
        { '@type': 'Person', name: 'Teun Versteeg' },
        { '@type': 'Person', name: 'Mike' },
      ],
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
};

export const jsonLdString = (pathname: string) => JSON.stringify(getStructuredData(pathname)).replace(/</g, '\\u003c');
