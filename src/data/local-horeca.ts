type LocalHorecaContent = {
  place: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  visitDetails: string;
  photo: { src: string; alt: string };
};

const horecaSocialPhoto = {
  src: '/assets/resultaten/slider/global-koksmes.webp',
  alt: 'Geslepen Global-koksmes op een houten snijplank',
};

function createLocalHorecaContent({ place, audience, planning, keywordPlace = place }: {
  place: string;
  audience: string;
  planning: string;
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
  },
  hilversum: {
    place: 'Hilversum',
    title: 'Messen slijpen voor horeca in Hilversum | Slijpmaat',
    description: 'Laat koksmessen voor je restaurant of brasserie in Hilversum met de hand slijpen. Breng je set op afspraak naar Utrecht en vraag vooraf een offerte aan.',
    heading: 'Horecamessen laten slijpen vanuit Hilversum',
    intro: 'Meerdere koksmessen laten slijpen voor je restaurant of brasserie in Hilversum? Bied de messen van je keuken in één keer aan. Je brengt ze op afspraak naar Utrecht en haalt ze daar later weer op.',
    visitDetails: 'Geef bij je aanvraag aan of je de messen vóór de lunch of vóór het diner weer nodig hebt, zodat we daar rekening mee kunnen houden.',
    photo: horecaSocialPhoto,
  },
  zeist: {
    place: 'Zeist',
    title: 'Messen slijpen voor horeca in Zeist | Slijpmaat',
    description: 'Koksmessen laten slijpen voor je hotel of restaurant in Zeist? Vraag een horecaofferte aan en breng en haal je messen op afspraak in Utrecht.',
    heading: 'Horecamessen laten slijpen vanuit Zeist',
    intro: 'Laat de koksmessen en officemessen van je restaurant of hotelkeuken in Zeist met de hand slijpen. Je biedt ze samen aan en spreekt vooraf af wanneer je ze in Utrecht brengt en weer ophaalt.',
    visitDetails: 'Laat bij je aanvraag weten wanneer de messen weer in de keuken moeten zijn, bijvoorbeeld vóór de volgende lunch- of dinerservice.',
    photo: horecaSocialPhoto,
  },
  'de-bilt': {
    place: 'De Bilt',
    title: 'Messen slijpen voor horeca in De Bilt | Slijpmaat',
    description: 'Meerdere horecamessen laten slijpen vanuit De Bilt? Vraag een offerte voor je keuken aan en breng en haal de messen op afspraak in Utrecht.',
    heading: 'Horecamessen laten slijpen vanuit De Bilt',
    intro: 'Heeft je restaurant of hotelkeuken in De Bilt meerdere keukenmessen die aan een slijpbeurt toe zijn? We slijpen ze met de hand. Je brengt de set op afspraak naar Utrecht en haalt hem op het afgesproken moment weer op.',
    visitDetails: 'Vermeld hoeveel messen je tegelijk wilt brengen en welke je het eerst weer nodig hebt.',
    photo: horecaSocialPhoto,
  },
  nieuwegein: {
    place: 'Nieuwegein',
    title: 'Messen slijpen voor horeca in Nieuwegein | Slijpmaat',
    description: 'Messen laten slijpen voor je restaurant of evenementenkeuken in Nieuwegein? Vraag een offerte aan voor je set en breng die op afspraak naar Utrecht.',
    heading: 'Horecamessen laten slijpen vanuit Nieuwegein',
    intro: 'Koksmessen laten slijpen voor je restaurant of evenementenkeuken in Nieuwegein? Geef aan om hoeveel messen het gaat en wanneer je ze weer nodig hebt. Je brengt en haalt de set op afspraak in Utrecht.',
    visitDetails: 'Heb je binnenkort een diner of evenement? Geef de uiterste ophaaldag door, zodat we vooraf kunnen afstemmen wat haalbaar is.',
    photo: horecaSocialPhoto,
  },
  amersfoort: {
    place: 'Amersfoort',
    title: 'Messen slijpen voor horeca in Amersfoort | Slijpmaat',
    description: 'Meerdere koksmessen laten slijpen voor je horecakeuken in Amersfoort? Vraag één offerte aan en breng en haal de messen op afspraak in Utrecht.',
    heading: 'Horecamessen laten slijpen vanuit Amersfoort',
    intro: 'Laat de koksmessen van je restaurant of horecakeuken in Amersfoort in één opdracht met de hand slijpen. Je stemt de prijs en planning vooraf af en brengt en haalt de messen op afspraak in Utrecht.',
    visitDetails: 'Bied je messen van meerdere keukenstations aan? Geef het totale aantal en de gewenste ophaaldag door in één aanvraag.',
    photo: horecaSocialPhoto,
  },
  bussum: createLocalHorecaContent({
    place: 'Bussum',
    audience: 'restaurant of brasserie',
    planning: 'Hebben verschillende koks eigen messen in de set? Geef bij je aanvraag door om welke soorten het gaat.',
  }),
  baarn: createLocalHorecaContent({
    place: 'Baarn',
    audience: 'restaurantkeuken',
    planning: 'Wil je de slijpbeurt tussen twee drukke services plannen? Zet de gewenste breng- en ophaaldag in je aanvraag.',
  }),
  laren: createLocalHorecaContent({
    place: 'Laren',
    audience: 'restaurant of lunchzaak',
    planning: 'Gebruik je dezelfde messen voor de lunch en het diner? Geef door voor welke service je ze uiterlijk terug wilt hebben.',
  }),
  'driebergen-rijsenburg': createLocalHorecaContent({
    place: 'Driebergen-Rijsenburg',
    audience: 'restaurant of hotelkeuken',
    planning: 'Geef bij je aanvraag aan of je alle messen tegelijk wilt laten slijpen of de opdracht over twee momenten wilt verdelen.',
    keywordPlace: 'Driebergen',
  }),
  houten: createLocalHorecaContent({
    place: 'Houten',
    audience: 'restaurant of cateringkeuken',
    planning: 'Bereid je een cateringopdracht voor? Vermeld wanneer de voorbereiding begint, zodat we vooraf kunnen bespreken wanneer de messen klaarliggen.',
  }),
  ijsselstein: createLocalHorecaContent({
    place: 'IJsselstein',
    audience: 'horecakeuken',
    planning: 'Heb je een mix van koksmessen en kleine officemessen? Geef per soort een schatting door voor de prijsopgave.',
  }),
  breukelen: createLocalHorecaContent({
    place: 'Breukelen',
    audience: 'restaurant of hotelkeuken',
    planning: 'Heeft je keuken zowel ontbijt als diner? Vertel bij je aanvraag welke messen je als eerste weer nodig hebt.',
  }),
  bunnik: createLocalHorecaContent({
    place: 'Bunnik',
    audience: 'restaurant of cateringbedrijf',
    planning: 'Wil je langskomen op een dag dat de keuken minder druk is? Geef aan welk brengmoment voor jou uitkomt en wanneer je de set terug wilt.',
  }),
  vianen: createLocalHorecaContent({
    place: 'Vianen',
    audience: 'restaurant of brasserie',
    planning: 'Wil je alle gladde koksmessen in één ronde aanbieden? Zet het totale aantal en de gewenste ophaaldag in je aanvraag.',
  }),
  soest: createLocalHorecaContent({
    place: 'Soest',
    audience: 'restaurant of lunchkeuken',
    planning: 'Meld bij je aanvraag of een mes een chip of beschadigde punt heeft. Dan kunnen we bespreken wat nodig is voordat je langskomt.',
  }),
  leusden: createLocalHorecaContent({
    place: 'Leusden',
    audience: 'restaurant of bedrijfskantine',
    planning: 'Wil je terugkerend onderhoud voor de vaste keukenset? Geef aan hoeveel messen je per ronde zou brengen.',
  }),
  odijk: createLocalHorecaContent({
    place: 'Odijk',
    audience: 'horecakeuken',
    planning: 'Geef bij je aanvraag aan welke messen je dagelijks gebruikt. Zo weten we met welke set we rekening moeten houden in de planning.',
  }),
  culemborg: createLocalHorecaContent({
    place: 'Culemborg',
    audience: 'restaurant of cateringkeuken',
    planning: 'Combineer de messen uit verschillende keukenstations in één aanvraag en geef aan op welke dag de volledige set terug moet zijn.',
  }),
  doorn: createLocalHorecaContent({
    place: 'Doorn',
    audience: 'restaurant of hotelkeuken',
    planning: 'Plan je de slijpbeurt tussen een lunch en een volgend diner? Vermeld je deadline, zodat we kunnen afspreken wat haalbaar is.',
  }),
  montfoort: createLocalHorecaContent({
    place: 'Montfoort',
    audience: 'restaurant of eetcafé',
    planning: 'Heb je binnenkort extra gasten? Geef aan wanneer de voorbereiding begint en hoeveel messen je daarvoor wilt laten slijpen.',
  }),
  soesterberg: createLocalHorecaContent({
    place: 'Soesterberg',
    audience: 'restaurant of bedrijfskeuken',
    planning: 'Stuur bij twijfel over een afwijkend lemmet het type of een foto mee zodra je contact hebt met Teun of Mike.',
  }),
  'wijk-bij-duurstede': createLocalHorecaContent({
    place: 'Wijk bij Duurstede',
    audience: 'restaurant of bistro',
    planning: 'Wil je je keuken draaiende houden tijdens het slijpen? Geef door welke messen je tegelijk kunt missen.',
  }),
  'loenen-aan-de-vecht': createLocalHorecaContent({
    place: 'Loenen aan de Vecht',
    audience: 'restaurant of brasserie',
    planning: 'Zet het eerstvolgende drukke weekend of de eerstvolgende groepsreservering bij je aanvraag als dat je planning bepaalt.',
  }),
  maartensdijk: createLocalHorecaContent({
    place: 'Maartensdijk',
    audience: 'horecakeuken',
    planning: 'Werk je met een kleine set die dagelijks in gebruik is? Geef het eerst mogelijke brengmoment én je uiterste ophaaldag aan.',
  }),
  wilnis: createLocalHorecaContent({
    place: 'Wilnis',
    audience: 'restaurant of cateringkeuken',
    planning: 'Gebruik je aparte messen voor de koude en warme keuken? Vermeld de aantallen per set in je aanvraag.',
  }),
  harmelen: createLocalHorecaContent({
    place: 'Harmelen',
    audience: 'restaurant of lunchzaak',
    planning: 'Wil je behalve de koksmessen ook kleinere gladde messen meenemen? Geef de typen door zodat die samen in het voorstel staan.',
  }),
  vinkeveen: createLocalHorecaContent({
    place: 'Vinkeveen',
    audience: 'restaurant of horecakeuken',
    planning: 'Heb je een drukke lunch of avondservice op de planning? Geef aan wanneer de hele set weer in gebruik moet zijn.',
  }),
  woudenberg: createLocalHorecaContent({
    place: 'Woudenberg',
    audience: 'restaurant of bedrijfskeuken',
    planning: 'Maak je meestal op vaste dagen tijd vrij voor onderhoud? Noem die dagen bij je aanvraag voor het afstemmen van de afspraak.',
  }),
  linschoten: createLocalHorecaContent({
    place: 'Linschoten',
    audience: 'restaurant of eetcafé',
    planning: 'Kun je een deel van de keukenset langer missen dan de rest? Meld dat vooraf, zodat we samen de planning kunnen afstemmen.',
  }),
  loosdrecht: createLocalHorecaContent({
    place: 'Loosdrecht',
    audience: 'restaurant of horecakeuken',
    planning: 'Kom je vanuit Nieuw-Loosdrecht en wil je de hele set vóór een druk weekend terug? Geef je gewenste ophaaldag door.',
  }),
  kortenhoef: createLocalHorecaContent({
    place: 'Kortenhoef',
    audience: 'restaurant of lunchkeuken',
    planning: 'Zijn een paar messen beschadigd terwijl de rest alleen bot is? Vermeld dat verschil bij je aanvraag.',
  }),
  maarn: createLocalHorecaContent({
    place: 'Maarn',
    audience: 'horecakeuken',
    planning: 'Geef een schatting van het aantal messen en welke je voor de eerstvolgende service terug moet hebben.',
  }),
  eemnes: createLocalHorecaContent({
    place: 'Eemnes',
    audience: 'restaurant of cateringbedrijf',
    planning: 'Zet de start van je voorbereiding in de aanvraag als de messen voor een evenement klaar moeten zijn.',
  }),
  oudewater: createLocalHorecaContent({
    place: 'Oudewater',
    audience: 'restaurant of eetcafé',
    planning: 'Wil je het slijpen rond een rustige dag in de keuken regelen? Geef aan op welke dag je kunt brengen en wanneer je weer wilt ophalen.',
  }),
  lopik: createLocalHorecaContent({
    place: 'Lopik',
    audience: 'restaurant of cateringkeuken',
    planning: 'Vermeld het type, aantal en de staat van de messen, zodat we vóór de rit naar Utrecht een voorstel kunnen bespreken.',
  }),
  beusichem: createLocalHorecaContent({
    place: 'Beusichem',
    audience: 'restaurant of horecakeuken',
    planning: 'Wil je meerdere gladde keukenmessen samen brengen? Geef het geschatte aantal door en vermeld welke messen eventueel schade hebben.',
  }),
  'nederhorst-den-berg': createLocalHorecaContent({
    place: 'Nederhorst den Berg',
    audience: 'restaurant of horecakeuken',
    planning: 'Kom je vanuit het dorp of Overmeer? Kies in de routeplanner het vertrekadres van je keuken en zet je gewenste planning in de aanvraag.',
  }),
  ameide: createLocalHorecaContent({
    place: 'Ameide',
    audience: 'restaurant of cateringkeuken',
    planning: 'Geef de dag door waarop jullie weer moeten voorbereiden of draaien, zodat we het ophalen daarop kunnen afstemmen.',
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

export const localHorecaPath = (slug: LocalHorecaSlug) => `/horeca/${slug}/`;
