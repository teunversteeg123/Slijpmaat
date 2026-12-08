import type { Language } from '../types';

type LocationCopy = {
  title: string;
  description: string;
  heading: string;
  intro: string;
  visitDetails: string;
  photo: { src: string; alt: string };
};

type LocalHorecaContent = LocationCopy & { place: string; english: LocationCopy };

const horecaSocialPhoto = {
  src: '/assets/resultaten/slider/global-koksmes.webp',
  alt: 'Geslepen Global-koksmes op een houten snijplank',
};

function createEnglishCopy(place: string, copy: Pick<LocationCopy, 'intro' | 'visitDetails'>, keywordPlace = place): LocationCopy {
  return {
    title: `Knife sharpening for restaurants in ${keywordPlace} | Slijpmaat`,
    description: `Hand sharpening for professional kitchen knives from ${place}. Request a quote and drop off and collect your knives by appointment in Utrecht.`,
    heading: `Knife sharpening for professional kitchens in ${place}`,
    ...copy,
    photo: { ...horecaSocialPhoto, alt: 'Sharpened Global chef’s knife on a wooden chopping board' },
  };
}

function createLocalHorecaContent({ place, audience, planning, english, keywordPlace = place }: {
  place: string;
  audience: string;
  planning: string;
  english: { audience: string; planning: string };
  keywordPlace?: string;
}): LocalHorecaContent {
  return {
    place,
    title: `Messen slijpen voor horeca in ${keywordPlace} | Slijpmaat`,
    description: `Koksmessen laten slijpen voor je zaak in ${place}? Vraag een horecaofferte aan en breng en haal je messen op afspraak in Utrecht.`,
    heading: `Horecamessen laten slijpen vanuit ${place}`,
    intro: `Laat de koksmessen van je ${audience} in ${place} met de hand slijpen. Je biedt meerdere messen samen aan en brengt en haalt de set op afspraak in Utrecht.`,
    visitDetails: planning,
    photo: horecaSocialPhoto,
    english: createEnglishCopy(place, {
      intro: `We sharpen chef’s knives by hand for your ${english.audience} in ${place}. You can bring several knives in one batch. Drop-off and collection are by appointment in Utrecht.`,
      visitDetails: english.planning,
    }, keywordPlace),
  };
}

// For each location, verify the visit details and choose a social preview image.
const locations = {
  woerden: {
    place: 'Woerden',
    title: 'Messen slijpen voor horeca in Woerden | Slijpmaat',
    description: 'Koksmessen laten slijpen voor je horecazaak in Woerden? Vraag een offerte aan en breng en haal je messen op afspraak in Utrecht.',
    heading: 'Horecamessen laten slijpen vanuit Woerden',
    intro: 'Laat de koksmessen van je restaurant, hotel of cateringkeuken in Woerden in één keer met de hand slijpen. Je brengt en haalt de messen op afspraak in Utrecht, op momenten die passen bij jullie keuken.',
    visitDetails: 'Geef bij je aanvraag aan wanneer je de messen weer nodig hebt voor de volgende service.',
    photo: horecaSocialPhoto,
    english: createEnglishCopy('Woerden', {
      intro: "Have the chef’s knives from your restaurant, hotel or catering kitchen in Woerden sharpened by hand in one batch. Drop them off and collect them by appointment in Utrecht, at times arranged around your kitchen.",
      visitDetails: "Tell us when you need the knives back for your next service.",
    }),
  },
  hilversum: {
    place: 'Hilversum',
    title: 'Messen slijpen voor horeca in Hilversum | Slijpmaat',
    description: 'Laat koksmessen voor je restaurant of brasserie in Hilversum met de hand slijpen. Breng je set op afspraak naar Utrecht en vraag vooraf een offerte aan.',
    heading: 'Horecamessen laten slijpen vanuit Hilversum',
    intro: 'Meerdere koksmessen laten slijpen voor je restaurant of brasserie in Hilversum? Bied de messen van je keuken in één keer aan. Je brengt ze op afspraak naar Utrecht en haalt ze daar later weer op.',
    visitDetails: 'Geef bij je aanvraag aan of je de messen vóór de lunch of vóór het diner weer nodig hebt, zodat we daar rekening mee kunnen houden.',
    photo: horecaSocialPhoto,
    english: createEnglishCopy('Hilversum', {
      intro: "Need several chef’s knives sharpened for your restaurant or brasserie in Hilversum? Bring your kitchen’s knives in one batch. Drop them off by appointment in Utrecht and collect them there when they’re ready.",
      visitDetails: "Let us know if you need the knives back before lunch or dinner so we can take that into account.",
    }),
  },
  zeist: {
    place: 'Zeist',
    title: 'Messen slijpen voor horeca in Zeist | Slijpmaat',
    description: 'Koksmessen laten slijpen voor je hotel of restaurant in Zeist? Vraag een horecaofferte aan en breng en haal je messen op afspraak in Utrecht.',
    heading: 'Horecamessen laten slijpen vanuit Zeist',
    intro: 'Laat de koksmessen en officemessen van je restaurant of hotelkeuken in Zeist met de hand slijpen. Je biedt ze samen aan en spreekt vooraf af wanneer je ze in Utrecht brengt en weer ophaalt.',
    visitDetails: 'Laat bij je aanvraag weten wanneer de messen weer in de keuken moeten zijn, bijvoorbeeld vóór de volgende lunch- of dinerservice.',
    photo: horecaSocialPhoto,
    english: createEnglishCopy('Zeist', {
      intro: "We sharpen chef’s knives and paring knives by hand for restaurants and hotel kitchens in Zeist. Send us the details of the whole batch and arrange when to drop it off and collect it in Utrecht.",
      visitDetails: "Tell us when the knives need to be back in your kitchen, for example before your next lunch or dinner service.",
    }),
  },
  'de-bilt': {
    place: 'De Bilt',
    title: 'Messen slijpen voor horeca in De Bilt | Slijpmaat',
    description: 'Meerdere horecamessen laten slijpen vanuit De Bilt? Vraag een offerte voor je keuken aan en breng en haal de messen op afspraak in Utrecht.',
    heading: 'Horecamessen laten slijpen vanuit De Bilt',
    intro: 'Heeft je restaurant of hotelkeuken in De Bilt meerdere keukenmessen die aan een slijpbeurt toe zijn? We slijpen ze met de hand. Je brengt de set op afspraak naar Utrecht en haalt hem op het afgesproken moment weer op.',
    visitDetails: 'Vermeld hoeveel messen je tegelijk wilt brengen en welke je het eerst weer nodig hebt.',
    photo: horecaSocialPhoto,
    english: createEnglishCopy('De Bilt', {
      intro: "Do several knives in your restaurant or hotel kitchen in De Bilt need sharpening? We sharpen them by hand. Drop off the set by appointment in Utrecht and collect it at the agreed time.",
      visitDetails: "Tell us how many knives you want to bring and which ones you need back first.",
    }),
  },
  nieuwegein: {
    place: 'Nieuwegein',
    title: 'Messen slijpen voor horeca in Nieuwegein | Slijpmaat',
    description: 'Messen laten slijpen voor je restaurant of evenementenkeuken in Nieuwegein? Vraag een offerte aan voor je set en breng die op afspraak naar Utrecht.',
    heading: 'Horecamessen laten slijpen vanuit Nieuwegein',
    intro: 'Koksmessen laten slijpen voor je restaurant of evenementenkeuken in Nieuwegein? Geef aan om hoeveel messen het gaat en wanneer je ze weer nodig hebt. Je brengt en haalt de set op afspraak in Utrecht.',
    visitDetails: 'Heb je binnenkort een diner of evenement? Geef de uiterste ophaaldag door, zodat we vooraf kunnen afstemmen wat haalbaar is.',
    photo: horecaSocialPhoto,
    english: createEnglishCopy('Nieuwegein', {
      intro: "Need chef’s knives sharpened for your restaurant or event kitchen in Nieuwegein? Tell us how many knives you have and when you need them back. Drop off and collect the set by appointment in Utrecht.",
      visitDetails: "If you have a dinner or event coming up, tell us the latest day you can collect the knives so we can discuss what’s feasible.",
    }),
  },
  amersfoort: {
    place: 'Amersfoort',
    title: 'Messen slijpen voor horeca in Amersfoort | Slijpmaat',
    description: 'Meerdere koksmessen laten slijpen voor je horecakeuken in Amersfoort? Vraag één offerte aan en breng en haal de messen op afspraak in Utrecht.',
    heading: 'Horecamessen laten slijpen vanuit Amersfoort',
    intro: 'Laat de koksmessen van je restaurant of horecakeuken in Amersfoort in één opdracht met de hand slijpen. Je stemt de prijs en planning vooraf af en brengt en haalt de messen op afspraak in Utrecht.',
    visitDetails: 'Bied je messen van meerdere keukenstations aan? Geef het totale aantal en de gewenste ophaaldag door in één aanvraag.',
    photo: horecaSocialPhoto,
    english: createEnglishCopy('Amersfoort', {
      intro: "Have the chef’s knives from your restaurant or professional kitchen in Amersfoort sharpened by hand in one batch. We agree the price and timing in advance. Drop off and collect the knives by appointment in Utrecht.",
      visitDetails: "Bringing knives from several kitchen stations? Include the total number and your preferred collection date in one request.",
    }),
  },
  bussum: createLocalHorecaContent({
    place: 'Bussum',
    audience: 'restaurant of brasserie',
    planning: 'Hebben verschillende koks eigen messen in de set? Geef bij je aanvraag door om welke soorten het gaat.',
    english: {
      audience: "restaurant or brasserie",
      planning: "If the batch includes knives belonging to different chefs, tell us which types you’re bringing.",
    },
  }),
  baarn: createLocalHorecaContent({
    place: 'Baarn',
    audience: 'restaurantkeuken',
    planning: 'Wil je de slijpbeurt tussen twee drukke services plannen? Zet de gewenste breng- en ophaaldag in je aanvraag.',
    english: {
      audience: "restaurant kitchen",
      planning: "If you’re planning sharpening between busy services, include your preferred drop-off and collection dates.",
    },
  }),
  laren: createLocalHorecaContent({
    place: 'Laren',
    audience: 'restaurant of lunchzaak',
    planning: 'Gebruik je dezelfde messen voor de lunch en het diner? Geef door voor welke service je ze uiterlijk terug wilt hebben.',
    english: {
      audience: "restaurant or lunch café",
      planning: "If you use the same knives for lunch and dinner, tell us which service you need them back for.",
    },
  }),
  'driebergen-rijsenburg': createLocalHorecaContent({
    place: 'Driebergen-Rijsenburg',
    audience: 'restaurant of hotelkeuken',
    planning: 'Geef bij je aanvraag aan of je alle messen tegelijk wilt laten slijpen of de opdracht over twee momenten wilt verdelen.',
    keywordPlace: 'Driebergen',
    english: {
      audience: "restaurant or hotel kitchen",
      planning: "Tell us whether you want the whole set sharpened together or prefer to split it into two batches.",
    },
  }),
  houten: createLocalHorecaContent({
    place: 'Houten',
    audience: 'restaurant of cateringkeuken',
    planning: 'Bereid je een cateringopdracht voor? Vermeld wanneer de voorbereiding begint, zodat we vooraf kunnen bespreken wanneer de messen klaarliggen.',
    english: {
      audience: "restaurant or catering kitchen",
      planning: "Preparing for a catering job? Tell us when prep starts so we can discuss when your knives can be ready.",
    },
  }),
  ijsselstein: createLocalHorecaContent({
    place: 'IJsselstein',
    audience: 'horecakeuken',
    planning: 'Heb je een mix van koksmessen en kleine officemessen? Geef per soort een schatting door voor de prijsopgave.',
    english: {
      audience: "professional kitchen",
      planning: "If you have a mix of chef’s knives and small paring knives, give us an estimate for each type so we can quote.",
    },
  }),
  breukelen: createLocalHorecaContent({
    place: 'Breukelen',
    audience: 'restaurant of hotelkeuken',
    planning: 'Heeft je keuken zowel ontbijt als diner? Vertel bij je aanvraag welke messen je als eerste weer nodig hebt.',
    english: {
      audience: "restaurant or hotel kitchen",
      planning: "If your kitchen serves breakfast and dinner, tell us which knives you need back first.",
    },
  }),
  bunnik: createLocalHorecaContent({
    place: 'Bunnik',
    audience: 'restaurant of cateringbedrijf',
    planning: 'Wil je langskomen op een dag dat de keuken minder druk is? Geef aan welk brengmoment voor jou uitkomt en wanneer je de set terug wilt.',
    english: {
      audience: "restaurant or catering business",
      planning: "If you’d rather visit on a quieter day, tell us when you can drop off and when you need the set back.",
    },
  }),
  vianen: createLocalHorecaContent({
    place: 'Vianen',
    audience: 'restaurant of brasserie',
    planning: 'Wil je alle gladde koksmessen in één ronde aanbieden? Zet het totale aantal en de gewenste ophaaldag in je aanvraag.',
    english: {
      audience: "restaurant or brasserie",
      planning: "If you want to bring all your plain-edge chef’s knives in one batch, include the total count and preferred collection date.",
    },
  }),
  soest: createLocalHorecaContent({
    place: 'Soest',
    audience: 'restaurant of lunchkeuken',
    planning: 'Meld bij je aanvraag of een mes een chip of beschadigde punt heeft. Dan kunnen we bespreken wat nodig is voordat je langskomt.',
    english: {
      audience: "restaurant or lunch kitchen",
      planning: "Tell us about any chipped blades or damaged tips so we can discuss the work before you visit.",
    },
  }),
  leusden: createLocalHorecaContent({
    place: 'Leusden',
    audience: 'restaurant of bedrijfskantine',
    planning: 'Wil je terugkerend onderhoud voor de vaste keukenset? Geef aan hoeveel messen je per ronde zou brengen.',
    english: {
      audience: "restaurant or staff canteen",
      planning: "If you want regular maintenance for your kitchen set, tell us how many knives you’d bring each time.",
    },
  }),
  odijk: createLocalHorecaContent({
    place: 'Odijk',
    audience: 'horecakeuken',
    planning: 'Geef bij je aanvraag aan welke messen je dagelijks gebruikt. Zo weten we met welke set we rekening moeten houden in de planning.',
    english: {
      audience: "professional kitchen",
      planning: "Tell us which knives you use every day so we can take that into account when arranging the work.",
    },
  }),
  culemborg: createLocalHorecaContent({
    place: 'Culemborg',
    audience: 'restaurant of cateringkeuken',
    planning: 'Combineer de messen uit verschillende keukenstations in één aanvraag en geef aan op welke dag de volledige set terug moet zijn.',
    english: {
      audience: "restaurant or catering kitchen",
      planning: "Include knives from several stations in one request and tell us when you need the full set back.",
    },
  }),
  doorn: createLocalHorecaContent({
    place: 'Doorn',
    audience: 'restaurant of hotelkeuken',
    planning: 'Plan je de slijpbeurt tussen een lunch en een volgend diner? Vermeld je deadline, zodat we kunnen afspreken wat haalbaar is.',
    english: {
      audience: "restaurant or hotel kitchen",
      planning: "Planning sharpening between lunch and your next dinner service? Include your deadline so we can agree what’s feasible.",
    },
  }),
  montfoort: createLocalHorecaContent({
    place: 'Montfoort',
    audience: 'restaurant of eetcafé',
    planning: 'Heb je binnenkort extra gasten? Geef aan wanneer de voorbereiding begint en hoeveel messen je daarvoor wilt laten slijpen.',
    english: {
      audience: "restaurant or pub kitchen",
      planning: "Expecting extra guests? Tell us when you start prep and how many knives you want sharpened before then.",
    },
  }),
  soesterberg: createLocalHorecaContent({
    place: 'Soesterberg',
    audience: 'restaurant of bedrijfskeuken',
    planning: 'Stuur bij twijfel over een afwijkend lemmet het type of een foto mee zodra je contact hebt met Teun of Mike.',
    english: {
      audience: "restaurant or workplace kitchen",
      planning: "If you’re unsure about an unusual blade, tell Teun or Mike what type it is or send a photo when you get in touch.",
    },
  }),
  'wijk-bij-duurstede': createLocalHorecaContent({
    place: 'Wijk bij Duurstede',
    audience: 'restaurant of bistro',
    planning: 'Wil je je keuken draaiende houden tijdens het slijpen? Geef door welke messen je tegelijk kunt missen.',
    english: {
      audience: "restaurant or bistro",
      planning: "To keep your kitchen running during sharpening, tell us which knives you can spare at the same time.",
    },
  }),
  'loenen-aan-de-vecht': createLocalHorecaContent({
    place: 'Loenen aan de Vecht',
    audience: 'restaurant of brasserie',
    planning: 'Zet het eerstvolgende drukke weekend of de eerstvolgende groepsreservering bij je aanvraag als dat je planning bepaalt.',
    english: {
      audience: "restaurant or brasserie",
      planning: "Mention your next busy weekend or group booking if it affects when you need the knives back.",
    },
  }),
  maartensdijk: createLocalHorecaContent({
    place: 'Maartensdijk',
    audience: 'horecakeuken',
    planning: 'Werk je met een kleine set die dagelijks in gebruik is? Geef het eerst mogelijke brengmoment én je uiterste ophaaldag aan.',
    english: {
      audience: "professional kitchen",
      planning: "If you rely on a small set every day, tell us the earliest you can drop it off and the latest you can collect it.",
    },
  }),
  wilnis: createLocalHorecaContent({
    place: 'Wilnis',
    audience: 'restaurant of cateringkeuken',
    planning: 'Gebruik je aparte messen voor de koude en warme keuken? Vermeld de aantallen per set in je aanvraag.',
    english: {
      audience: "restaurant or catering kitchen",
      planning: "If you use different knives for hot and cold prep, include the count for each set in your request.",
    },
  }),
  harmelen: createLocalHorecaContent({
    place: 'Harmelen',
    audience: 'restaurant of lunchzaak',
    planning: 'Wil je behalve de koksmessen ook kleinere gladde messen meenemen? Geef de typen door zodat die samen in het voorstel staan.',
    english: {
      audience: "restaurant or lunch café",
      planning: "Bringing smaller plain-edge knives as well as chef’s knives? List the types so we can include them in the same quote.",
    },
  }),
  vinkeveen: createLocalHorecaContent({
    place: 'Vinkeveen',
    audience: 'restaurant of horecakeuken',
    planning: 'Heb je een drukke lunch of avondservice op de planning? Geef aan wanneer de hele set weer in gebruik moet zijn.',
    english: {
      audience: "restaurant or professional kitchen",
      planning: "If you have a busy lunch or dinner coming up, tell us when the whole set needs to be back in use.",
    },
  }),
  woudenberg: createLocalHorecaContent({
    place: 'Woudenberg',
    audience: 'restaurant of bedrijfskeuken',
    planning: 'Maak je meestal op vaste dagen tijd vrij voor onderhoud? Noem die dagen bij je aanvraag voor het afstemmen van de afspraak.',
    english: {
      audience: "restaurant or workplace kitchen",
      planning: "If you normally set aside specific days for maintenance, mention them when requesting an appointment.",
    },
  }),
  linschoten: createLocalHorecaContent({
    place: 'Linschoten',
    audience: 'restaurant of eetcafé',
    planning: 'Kun je een deel van de keukenset langer missen dan de rest? Meld dat vooraf, zodat we samen de planning kunnen afstemmen.',
    english: {
      audience: "restaurant or pub kitchen",
      planning: "If you can spare some knives for longer than others, tell us in advance so we can plan around that.",
    },
  }),
  loosdrecht: createLocalHorecaContent({
    place: 'Loosdrecht',
    audience: 'restaurant of horecakeuken',
    planning: 'Kom je vanuit Nieuw-Loosdrecht en wil je de hele set vóór een druk weekend terug? Geef je gewenste ophaaldag door.',
    english: {
      audience: "restaurant or professional kitchen",
      planning: "Coming from Nieuw-Loosdrecht and need the whole set before a busy weekend? Tell us your preferred collection day.",
    },
  }),
  kortenhoef: createLocalHorecaContent({
    place: 'Kortenhoef',
    audience: 'restaurant of lunchkeuken',
    planning: 'Zijn een paar messen beschadigd terwijl de rest alleen bot is? Vermeld dat verschil bij je aanvraag.',
    english: {
      audience: "restaurant or lunch kitchen",
      planning: "If some knives are damaged and others are simply blunt, point out the difference in your request.",
    },
  }),
  maarn: createLocalHorecaContent({
    place: 'Maarn',
    audience: 'horecakeuken',
    planning: 'Geef een schatting van het aantal messen en welke je voor de eerstvolgende service terug moet hebben.',
    english: {
      audience: "professional kitchen",
      planning: "Estimate how many knives you’ll bring and tell us which ones you need back before the next service.",
    },
  }),
  eemnes: createLocalHorecaContent({
    place: 'Eemnes',
    audience: 'restaurant of cateringbedrijf',
    planning: 'Zet de start van je voorbereiding in de aanvraag als de messen voor een evenement klaar moeten zijn.',
    english: {
      audience: "restaurant or catering business",
      planning: "If you need the knives for an event, tell us when prep starts.",
    },
  }),
  oudewater: createLocalHorecaContent({
    place: 'Oudewater',
    audience: 'restaurant of eetcafé',
    planning: 'Wil je het slijpen rond een rustige dag in de keuken regelen? Geef aan op welke dag je kunt brengen en wanneer je weer wilt ophalen.',
    english: {
      audience: "restaurant or pub kitchen",
      planning: "If you want to arrange sharpening around a quiet day, tell us when you can drop off and when you’d like to collect.",
    },
  }),
  lopik: createLocalHorecaContent({
    place: 'Lopik',
    audience: 'restaurant of cateringkeuken',
    planning: 'Vermeld het type, aantal en de staat van de messen, zodat we vóór de rit naar Utrecht een voorstel kunnen bespreken.',
    english: {
      audience: "restaurant or catering kitchen",
      planning: "Include the type, number and condition of the knives so we can discuss a quote before you travel to Utrecht.",
    },
  }),
  beusichem: createLocalHorecaContent({
    place: 'Beusichem',
    audience: 'restaurant of horecakeuken',
    planning: 'Wil je meerdere gladde keukenmessen samen brengen? Geef het geschatte aantal door en vermeld welke messen eventueel schade hebben.',
    english: {
      audience: "restaurant or professional kitchen",
      planning: "If you’re bringing several plain-edge kitchen knives, give us an approximate count and mention any damage.",
    },
  }),
  'nederhorst-den-berg': createLocalHorecaContent({
    place: 'Nederhorst den Berg',
    audience: 'restaurant of horecakeuken',
    planning: 'Kom je vanuit het dorp of Overmeer? Kies in de routeplanner het vertrekadres van je keuken en zet je gewenste planning in de aanvraag.',
    english: {
      audience: "restaurant or professional kitchen",
      planning: "Coming from the village or Overmeer? Use your kitchen’s address as the starting point in the route planner and include your preferred dates in the request.",
    },
  }),
  ameide: createLocalHorecaContent({
    place: 'Ameide',
    audience: 'restaurant of cateringkeuken',
    planning: 'Geef de dag door waarop jullie weer moeten voorbereiden of draaien, zodat we het ophalen daarop kunnen afstemmen.',
    english: {
      audience: "restaurant or catering kitchen",
      planning: "Tell us what day you’re back to prep or service so we can arrange collection around it.",
    },
  }),
} satisfies Record<string, LocalHorecaContent>;

export type LocalHorecaSlug = keyof typeof locations;
export const localHorecaLocations: Readonly<Record<LocalHorecaSlug, LocalHorecaContent>> = locations;
export type LocalHorecaPageId = `horeca-${LocalHorecaSlug}`;

export const isLocalHorecaSlug = (slug: string): slug is LocalHorecaSlug =>
  Object.hasOwn(localHorecaLocations, slug);

export const getLocalHorecaSlug = (pageId: string | null) => {
  if (!pageId?.startsWith('horeca-')) return null;
  const slug = pageId.slice('horeca-'.length);
  return isLocalHorecaSlug(slug) ? slug : null;
};

export const localHorecaPath = (slug: LocalHorecaSlug, language: Language = 'nl') =>
  language === 'en' ? `/en/restaurants/${slug}/` : `/horeca/${slug}/`;

export const getLocalHorecaContent = (slug: LocalHorecaSlug, language: Language) => {
  const { place, english, ...dutch } = localHorecaLocations[slug];
  return { place, ...(language === 'en' ? english : dutch) };
};
