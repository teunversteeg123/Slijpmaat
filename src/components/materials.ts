import { useTranslation } from '../context/language';

export function useMaterials() {
  const { t } = useTranslation();
  return [
    {
      image: 'atoma-140',
      label: t('Diamantsteen · 140 grit', 'Diamond stone · 140 grit'),
      heading: t('Een vlakke basis', 'A flat starting point'),
      description: t(
        'Door het slijpen kan er een kuiltje in het midden van een steen ontstaan. Met de grove diamantlaag van deze plaat halen we de hoge plekken weg. Zo raakt je mes de slijpsteen weer over de hele lengte.',
        'Sharpening can wear a hollow in the middle of a stone. The coarse diamond surface of this plate cuts down the high spots so the edge makes even contact with the stone again.',
      ),
    },
    {
      image: 'shapton-120',
      label: '120 grit',
      heading: t('Een hapje uit de snede', 'Repairing a chipped edge'),
      description: t(
        'Is er een stukje uit de snede gebroken? Deze extra grove keramische steen haalt snel staal weg. We brengen de snede terug in vorm en werken de diepe slijpsporen daarna weg met fijnere stenen.',
        'A chip in the edge needs more than a polish. This extra-coarse ceramic stone removes steel quickly, letting us restore the shape of the edge before finer stones smooth out the deep scratches.',
      ),
    },
    {
      image: 'shapton-320',
      label: '320 grit',
      heading: t('Een erg bot mes weer in vorm', 'Reshaping a very dull edge'),
      description: t(
        'Als de snede helemaal rond is geworden, moeten de twee kanten weer in een scherpe lijn samenkomen. De grove korrel van deze steen neemt vlot staal af en laat minder diepe sporen achter dan de 120.',
        'When an edge has worn round, its two sides need to meet in a fine line again. This coarse stone removes steel quickly and leaves shallower scratches than the 120 grit stone.',
      ),
    },
    {
      image: 'shapton-1000',
      label: '1000 grit',
      heading: t('Weer grip op een tomaat', 'A clean start on tomato skin'),
      description: t(
        'Glijdt je koksmes over het velletje van een tomaat? Voor een bot mes zonder schade is deze middelgrove steen vaak een goed begin. Hij geeft de snede weer scherpte en laat genoeg structuur over om grip te krijgen op het vel.',
        'Does your chef’s knife slide across a tomato? This medium stone is often a good starting point for a dull, undamaged knife. It restores the edge and leaves just enough texture to grip the skin.',
      ),
    },
    {
      image: 'shapton-2000',
      label: '2000 grit',
      heading: t('Net wat soepeler snijden', 'A smoother cut'),
      description: t(
        'Deze fijnere korrel maakt de slijpsporen van de 1000-steen kleiner. Je mes glijdt daardoor soepeler door een ui en houdt nog wat grip op de buitenste laag. Voor veel keukenmessen kunnen we hier al stoppen met slijpen.',
        'This finer grit softens the scratches left by the 1000 grit stone. Your knife moves more smoothly through an onion while keeping some grip on the outer layer. For many kitchen knives this can be the last stone.',
      ),
    },
    {
      image: 'shapton-5000',
      label: '5000 grit',
      heading: t('Een fijne afwerking', 'A fine finish'),
      description: t(
        'Voor dunne plakjes vis wil je een glad snijvlak. Met deze fijne steen polijsten we een snede die al scherp is. De kleine slijpkorrels halen maar weinig staal weg en laten een lichte glans achter.',
        'When slicing fish thinly, a smooth cut matters. We use this fine stone to polish an already sharp edge. Its small abrasive particles remove very little steel and leave a subtle sheen.',
      ),
    },
    {
      image: 'shapton-8000',
      label: '8000 grit',
      heading: t('Polijsten tot hoogglans', 'Polishing to a high shine'),
      description: t(
        'Dit is de fijnste steen van de reeks. We gebruiken hem voor een extra gladde snede, bijvoorbeeld bij een Japans mes voor sashimi. Voor een tomaat kiezen we vaak een grovere afwerking die meer grip geeft.',
        'This is our finest stone. We use it for an especially smooth edge, for example on a Japanese sashimi knife. For tomatoes we often choose a coarser finish that gives the edge more bite.',
      ),
    },
    {
      image: 'beavercraft-ls1p1',
      label: t('Leren strop', 'Leather strop'),
      heading: t('Het laatste braampje weg', 'Removing the last burr'),
      description: t(
        'Na het slijpen kan er een flinterdun randje staal aan de snede hangen. Dat heet een braam. We halen het mes met lichte druk over het leer. De fijne polijstpasta helpt de laatste restjes te verwijderen.',
        'Sharpening can leave a tiny lip of steel along the edge, called a burr. We draw the blade lightly across the leather. Fine polishing compound helps remove the last traces of the burr.',
      ),
    },
    {
      image: 'skerper-sa004',
      label: t('Egaliseersteen · 24/220 grit', 'Flattening stone · 24/220 grit'),
      heading: t('Ook stenen hebben onderhoud nodig', 'Stones need care too'),
      description: t(
        'Met deze dubbelzijdige steen vlakken we onze slijpstenen. De grove kant van 24 grit werkt grotere hoogteverschillen weg. Met de fijnere kant van 220 grit maken we het oppervlak weer egaal.',
        'We use this double-sided stone to flatten our sharpening stones. The coarse 24 grit side levels pronounced high spots. The finer 220 grit side smooths the surface afterwards.',
      ),
    },
    {
      image: 'skerper-so002',
      label: t('Bijlsteen · 160/600 grit', 'Axe stone · 160/600 grit'),
      heading: t('Rond voor een gebogen snede', 'Following a curved edge'),
      description: t(
        'Deze ronde steen is bedoeld voor de gebogen snede van een bijl. Je beweegt de steen over het staal. De grove kant van 160 grit herstelt de vorm en de kant van 600 grit verfijnt de snede.',
        'This round stone is designed for the curved edge of an axe. The stone moves across the steel. Its coarse 160 grit side restores the shape and the 600 grit side refines the edge.',
      ),
    },
  ];
}
