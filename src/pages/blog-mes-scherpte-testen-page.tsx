import { BlogMaatNote } from '../components/blog-maat-note';
import { useTranslation } from '../context/language';
import { getRouteByPage } from '../seo';

const link = 'font-semibold text-[#3B7F4B] underline underline-offset-4 hover:text-[#203728]';
const heading = 'text-balance font-heading text-2xl font-bold leading-tight text-[#244A30] sm:text-3xl';
const section = 'scroll-mt-24 space-y-4 border-t border-[#D9E1D7] pt-8';

export function BlogMesScherpteTestenPage() {
  const { t, language, paths } = useTranslation();
  const article = getRouteByPage('blog-mes-scherpte-testen', language);
  const links = [
    { id: 'tomatentest', label: t('Tomatentest', 'Tomato test') },
    { id: 'papiertest', label: t('Papiertest', 'Paper test') },
    { id: 'nagel-en-haartest', label: t('Nagel- en haartest', 'Fingernail and hair tests') },
    { id: 'bot-mes-herkennen', label: t('Scherpte zien', 'Visual check') },
    { id: 'na-het-slijpen', label: t('Testen na het slijpen', 'Testing after sharpening') },
    { id: 'mes-bot', label: t('Hoe vaak slijpen?', 'How often to sharpen') },
  ];

  return (
    <div className="bg-[#FAFAF8] text-[#244A30]">
      <article>
        <header className="border-b border-[#E8EFE8] bg-white px-4 py-10 sm:px-6 sm:py-14">
          <div className="mx-auto max-w-4xl">
            <nav aria-label={t('Kruimelpad', 'Breadcrumb')} className="mb-6 flex flex-wrap items-center gap-2 text-sm">
              <a className={link} href={paths.home}>Home</a>
              <span aria-hidden="true">/</span>
              <a className={link} href={paths.blogs}>{t('Blogs', 'Blog')}</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{article.label}</span>
            </nav>
            <h1 className="text-balance font-heading text-[clamp(1.75rem,7.5vw,2.25rem)] font-black leading-tight tracking-tight sm:text-5xl">
              {article.label}
            </h1>
            <p className="mt-4 text-sm text-[#505D54]">
              {t('Teun & Mike van Slijpmaat', 'Teun & Mike from Slijpmaat')} <span aria-hidden="true">·</span>{' '}
              <time dateTime={article.datePublished}>{t('17 december 2026', '17 December 2026')}</time>
            </p>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed">
              {t(
                'Vroeger deden we bij het slijpen weleens de nageltest. Een scherpe snede kreeg een beetje grip op je nagel. Dat verschil met een bot mes voelden we meteen. Maar als iemand ons vraagt hoe je thuis merkt dat je mes bot wordt, zeggen we meestal: pak een tomaat.',
                'We used to do the fingernail test sometimes when sharpening. A sharp edge would grip the nail a little. You could feel the difference straight away. But when someone asks us how to tell if their knife is going dull at home, we usually tell them to grab a tomato.',
              )}
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-4xl space-y-9 px-4 pb-14 pt-8 leading-relaxed sm:space-y-12 sm:px-6 sm:pb-20">
          <figure>
            <img
              src={article.image}
              alt={article.imageAlt}
              className="aspect-video w-full rounded-[2rem] object-cover"
              fetchPriority="high"
            />
            <figcaption className="mt-2 text-right text-xs text-[#505D54]">
              <a className={link} href="https://www.pexels.com/photo/chef-cutting-tomato-on-cutting-board-10432691/">
                {t('Foto door RDNE Stock project via Pexels', 'Photo by RDNE Stock project via Pexels')}
              </a>
            </figcaption>
          </figure>

          <nav aria-label={t('In dit artikel', 'In this article')} className="rounded-3xl border border-[#D9E1D7] bg-[#F7F4EC] p-5 sm:px-7">
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {links.map(({ id, label }) => (
                <li key={id}><a className={link} href={'#' + id}>{label}</a></li>
              ))}
            </ul>
          </nav>

          <section id="tomatentest" className={section}>
            <h2 className={heading}>{t('De tomatentest voor je keukenmes', 'The tomato test for your kitchen knife')}</h2>
            <p>{t('Leg een rijpe, stevige tomaat op een stabiele snijplank. Houd je vingers uit de snijlijn en snijd rustig een plakje met je gewone koksmes. Let op het moment dat je door het vel gaat. Met een scherp mes hoef je daar amper voor te duwen. Glijdt het mes weg terwijl je het plakje probeert te snijden? Leg de tomaat opzij en pak een vel papier.', 'Put a ripe, firm tomato on a stable board. Keep your fingers clear and take a gentle slice with your usual chef’s knife. Pay attention to how it goes through the skin. With a sharp knife, that takes very little pressure. If the knife slips as you try to cut, set the tomato aside and grab a sheet of paper.')}</p>
            <BlogMaatNote variant="fun-fact" title={t('Waarom een kartelmes vaak wél pakt', 'Why a serrated knife grips the skin')}>
              {t('Met de tandjes van een kartelmes kom je makkelijk door het vel. Heb je zo’n mes in de la? Handig voor de tomaat, maar pak voor de test het mes waar je over twijfelt. Ook de tomaat zelf maakt uit. Een overrijpe tomaat geeft sneller mee, zelfs onder een scherp mes.', 'The teeth of a serrated knife grip tomato skin easily. Useful if all you want is a slice, but for the test, use the knife you’re wondering about. The tomato matters too. An overripe one gives way more readily, even under a sharp knife.')}
            </BlogMaatNote>
          </section>

          <section id="papiertest" className={section}>
            <h2 className={heading}>{t('De papiertest voor je keukenmes', 'The paper test for your kitchen knife')}</h2>
            <p>{t('Een gewoon vel printerpapier is prima. Houd het bij een bovenhoek vast en snijd vanaf de vrije rand schuin omlaag, weg van je hand en je lichaam. Een scherp mes pakt het vel en laat een nette rand achter. Vouwt het vel om of trek je er een scheur in? Probeer het nog eens vanaf een onbeschadigde rand.', 'Ordinary printer paper works fine. Hold it by a top corner and slice diagonally down from the free edge, away from your hand and body. A sharp edge catches the sheet and leaves a clean cut. If the paper buckles or tears, try again from a fresh edge.')}</p>
            <p>{t('Het leuke aan papier is dat je merkt welk deel van je mes hapert. Snijdt de punt netjes, maar blijft het midden drie keer op dezelfde plek hangen? Dan is het de moeite waard om juist dat stukje bij goed licht te bekijken. Soms zie je een klein chipje. Soms zie je niks en merk je het alleen tijdens het snijden.', 'Paper is handy because it shows which bit of the edge is catching. If the tip cuts cleanly but the middle snags in the same spot on three passes, take a look at that part in good light. Sometimes you’ll see a tiny chip. Sometimes you only notice it when you cut.')}</p>
            <p>{t('Lees je dat je krantenpapier nodig hebt? Voor een eerste test pakken wij printerpapier. Wil je twee messen vergelijken, gebruik dan papier uit hetzelfde pak. Dun krantenpapier buigt makkelijker mee, dus het kan door het papier komen dat de ene test soepeler gaat dan de andere.', 'Seen someone recommend newspaper? For a first check, we’d use printer paper. If you’re comparing two knives, use sheets from the same pack. Thin newspaper bends more easily, so a change in paper can make one test feel different from the other.')}</p>
            <BlogMaatNote variant="tip" title={t('Vergelijk twee messen uit je eigen la', 'Compare two knives from your drawer')}>
              {t('Pak er een keukenmes bij waarvan je weet dat het fijn snijdt. Probeer beide op hetzelfde vel, telkens aan een verse rand. Zo merk je het verschil meteen. Spoel je messen daarna af en droog ze voordat je verder kookt.', 'Grab a kitchen knife you already know cuts well. Try both on the same sheet, using a fresh edge each time. You’ll feel the difference straight away. Wash and dry the knives before getting back to dinner.')}
            </BlogMaatNote>
          </section>

          <section id="nagel-en-haartest" className={section}>
            <h2 className={heading}>{t('Wat zeggen de nageltest en de haartest?', 'What do the fingernail and arm hair tests tell you?')}</h2>
            <p>
              <strong>{t('De nageltest.', 'The fingernail test.')}</strong>{' '}
              {t('Je voelt maar één stukje van de snede. Bij de papiertest kun je het midden, de punt en het stuk bij het handvat apart proberen, met je vingers uit de buurt van het lemmet.', 'You only feel one small part of the edge. With paper you can check the middle, tip and heel separately and keep your fingers clear.')}
            </p>
            <p>
              <strong>{t('De haartest.', 'The arm hair test.')}</strong>{' '}
              {t('Kan je mes armhaartjes afscheren? Een mes dat die test niet haalt, kan nog prima tomaten snijden. Voor je avondeten heb je aan die tomaat dus meer. Laat je armhaar lekker zitten.', 'Can the blade shave arm hair? A knife can fail that test and still slice tomatoes beautifully. For dinner, the tomato tells you more. Leave the arm hair where it is.')}
            </p>
            <p>{t('In het artikel van Knife Aid kom je ook de duimtest en de pentest tegen. Voor je keukenmes hoef je je duim nergens voor op de snede te zetten. En als je toch iets moet pakken, geeft een tomaat je meteen een antwoord waar je iets aan hebt op de snijplank.', 'Knife Aid also discusses the thumb and pen tests. You don’t need to put your thumb on the edge to check a kitchen knife. And if you’re reaching for something to test, a tomato gives you an answer you can use at the chopping board.')}</p>
          </section>

          <section id="bot-mes-herkennen" className={section}>
            <h2 className={heading}>{t('Kun je zien of je mes bot is?', 'Can you see whether a knife is dull?')}</h2>
            <p>{t('Kijk bij een lamp naar de uiterste rand van de snede. Zie je daar één glimmend puntje, kijk dan of het mes op diezelfde plek bleef haken in het papier. Een breed of omgebogen stukje van de snede kan licht terugkaatsen. De glans op de zijkant van het lemmet telt hier niet mee.', 'Under a lamp, look at the very edge of the blade. If you see one bright spot, check whether it lines up with where the blade caught in the paper. A flattened or rolled part of the edge may reflect light. Ignore the shine on the flat sides of the blade.')}{' '}<a className={link} href="https://www.knivesandtools.nl/nl/ct/hoe-goed-is-jouw-mes.htm">{t('Meer over de lichtcheck bij Knivesandtools', 'More on checking an edge under a light at Knivesandtools')}</a>.</p>
          </section>

          <section id="na-het-slijpen" className={section}>
            <h2 className={heading}>{t('Waarom lijkt je mes na het slijpen even scherp?', 'Why can a knife feel sharp right after sharpening and dull soon after?')}</h2>
            <p>{t('Net geslepen, één keer mooi door het papier en bij het koken alweer gedoe? Kijk of er nog een braam zit. Dat is een dun randje staal dat tijdens het slijpen naar één kant kan ombuigen. Het kan in het begin nog snijden en snel wegvouwen zodra je het mes gebruikt.', 'Just sharpened, one clean pass through paper, then trouble as soon as you start cooking? A burr could still be there. That’s a thin lip of steel that can bend to one side during sharpening. It may cut at first and fold over once you start using the knife.')}{' '}<a className={link} href={paths['blog-hoe-slijp-je-een-mes'] + '#stappenplan'}>{t('Bekijk hoe je de braam verwijdert', 'See how to remove a burr')}</a>.</p>
            <BlogMaatNote variant="fun-fact" title={t('Wat zeggen basilicumblaadjes over je mes?', 'What can basil leaves tell you about your knife?')}>
              {t('Als een mes basilicum vooral platdrukt, kunnen de gekneusde randjes sneller donker worden. Ook netjes gesneden basilicum verkleurt na een tijdje. Kijk dus vooral hoe makkelijk je tijdens het snijden mooie reepjes krijgt.', 'If an edge crushes basil as it cuts, the bruised edges can darken sooner. Even neatly sliced basil changes colour over time. Pay attention to how easily you can make clean ribbons as you cut.')}
            </BlogMaatNote>
          </section>

          <section id="mes-bot" className={section}>
            <h2 className={heading}>{t('Hoe vaak moet ik mijn keukenmes slijpen?', 'How often should I sharpen my kitchen knife?')}</h2>
            <p>{t('Dat hangt af van wat je snijdt, hoe vaak je kookt en welke snijplank je gebruikt. Snijdt je mes nog soepel door een stevige tomaat en door papier? Dan kun je de slijpbeurt uitstellen. Test opnieuw zodra je bij het koken verschil merkt.', 'That depends on what you cut, how often you cook and which board you use. If your knife still slices easily through a firm tomato and a sheet of paper, sharpening can wait. Test it again when you notice a change while cooking.')}</p>
            <p>{t('Moet je steeds harder duwen en scheurt het papier op meerdere plekken? Kijk dan ', 'If you need to push harder and the knife tears paper in several places, check ')}<a className={link} href={paths['blog-hoe-slijp-je-een-mes'] + '#aanzetten-vs-slijpen'}>{t('of aanzetten nog helpt of dat je moet slijpen', 'whether to hone or sharpen your knife')}</a>{t('. Zie je een hap uit de snede of zit het handvat los? Leg het mes apart en laat het eerst beoordelen.', '. If there’s a chunk missing from the edge or the handle is loose, put the knife aside and get it checked first.')}</p>
          </section>

          <aside className="rounded-3xl border border-[#D9E1D7] bg-[#E8EFE8] p-5 sm:p-8">
            <h2 className={heading}>{t('Toe aan een slijpbeurt?', 'Time for a sharpening?')}</h2>
            <p className="mt-3">
              <a href={paths['blog-hoe-slijp-je-een-mes']} className={link}>{t('Leer je mes zelf slijpen op een slijpsteen', 'Learn to sharpen your knife on a whetstone')}</a>.
              {' '}{t('Liever uitbesteden? Wij slijpen je keukenmessen met de hand in Utrecht.', 'Prefer to leave it to us? We sharpen kitchen knives by hand in Utrecht.')}
            </p>
            <a href={paths.particulieren + '#calculator'} className="mt-5 inline-flex min-h-11 items-center rounded-full bg-[#3B7F4B] px-5 py-2.5 font-bold text-white hover:bg-[#244A30]">
              {t('Bekijk de slijpprijzen', 'See sharpening prices')}
            </a>
          </aside>

          <p className="text-sm text-[#505D54]">
            {t('Meer lezen over scherpte testen bij ', 'Read more about testing knife sharpness at ')}
            <a className={link} href="https://knifeaid.com/blogs/knife-mastery/how-to-test-the-sharpness-of-a-knife">Knife Aid</a>
            {t(' en ', ' and ')}
            <a className={link} href="https://www.knivesandtools.nl/nl/ct/hoe-goed-is-jouw-mes.htm">Knivesandtools</a>.
          </p>
        </div>
      </article>
    </div>
  );
}
