import { useTranslation } from '../context/language';
import { BlogMaatNote } from '../components/blog-maat-note';
import { getRouteByPage } from '../seo';

const articleLink = 'font-semibold text-[#3B7F4B] underline underline-offset-4 hover:text-[#203728]';
const sectionHeading = 'font-heading text-[1.375rem] font-bold leading-snug text-[#244A30] sm:text-3xl';

export const BlogJapanseMessenPage = () => {
  const { t, paths, language } = useTranslation();
  const article = getRouteByPage('blog-japanse-messen', language);
  return (
  <div className="bg-[#FAFAF8]">
    <article>
      <header className="border-b border-[#E8EFE8] bg-white px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-4xl">
          <nav aria-label={t("Kruimelpad", "Breadcrumb")} className="mb-6 flex flex-wrap items-center gap-2 text-sm text-[#244A30]">
            <a href={paths.home} className={articleLink}>Home</a>
            <span aria-hidden="true">/</span>
            <a href={paths.blogs} className={articleLink}>{t("Blogs", "Blog")}</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{article.label}</span>
          </nav>
          <h1 className="text-balance font-heading text-[clamp(1.75rem,7.5vw,2.25rem)] font-black leading-tight tracking-tight text-[#244A30] sm:text-5xl">
            {article.label}
          </h1>
          <p className="mt-4 text-sm text-[#505d54]">
            {t("Teun & Mike van Slijpmaat ", "Teun & Mike from Slijpmaat ")}<span aria-hidden="true">·</span> <time dateTime={article.datePublished}>{t("16 november 2026", "16 November 2026")}</time>
            <span className="whitespace-nowrap"> <span aria-hidden="true">·</span>{t(" 6 min leestijd", " 6 min read")}</span>
          </p>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#244A30]">
            {t("Santoku, gyuto of nakiri? Je kiest makkelijker als je weet wat je vaak snijdt en hoeveel ruimte je hebt op je plank. Wil je je Japanse mes slijpen? Kijk dan eerst naar de snede. We laten zien welke soorten Japanse messen er zijn, hoe je de juiste slijphoek vindt en hoe je je mes na het koken verzorgt.", "Santoku, gyuto or nakiri? Think about what you cut most often and how much room you have on your board. If you want to sharpen a Japanese knife, start by looking at the edge. We explain the different types of Japanese knives, how to find the right sharpening angle and how to care for your knife after cooking.")}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 pb-14 pt-8 text-base leading-relaxed text-[#244A30] sm:px-6 sm:pb-20">
        <picture>
          <source type="image/avif" media="(max-width: 768px)" srcSet="/assets/web/santoku.avif" />
          <img
            src={article.image}
            srcSet={`/assets/web/santoku.webp 720w, ${article.image} 1200w`}
            sizes="(max-width: 768px) 92vw, 840px"
            loading="lazy"
            decoding="async"
            alt={article.imageAlt}
            className="aspect-video w-full rounded-[2rem] object-cover"
          />
        </picture>

        <section className="mt-10 space-y-4">
          <h2 className={sectionHeading}>{t("Welke soorten Japanse messen zijn er?", "What types of Japanese knives are there?")}</h2>
          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Gyuto.</strong>{t(" Het Japanse koksmes voor vlees zonder bot, vis en groenten. Het langere lemmet geeft je ruimte voor lange halen, bijvoorbeeld als je een gebraden stuk vlees in plakken snijdt.", " A Japanese chef’s knife for boneless meat, fish and vegetables. The longer blade allows for long strokes, for instance when carving a roast.")}</li>
            <li><strong>Santoku.</strong>{t(" Een compact allroundmes voor groenten, vis en vlees zonder bot. Handig als je vaak op een kleine plank werkt of graag met korte, gecontroleerde halen snijdt.", " A compact all-purpose knife for vegetables, fish and boneless meat. It’s handy on a small board or if you prefer short, controlled cuts.")}</li>
            <li><strong>Bunka.</strong>{t(" Een allroundmes dat dicht bij de santoku ligt, met een hoekige, fijne punt. Handig voor precies werk, zoals het uitsnijden van een plekje in een paprika. Geef de punt weinig zijwaartse druk.", " An all-purpose knife similar to a santoku, with a fine, angled tip. Useful for precise work such as cutting a blemish out of a pepper. Avoid putting much sideways pressure on the tip.")}</li>
            <li><strong>Nakiri.</strong>{t(" Een groentemes met een brede, vrij rechte snede. Daarmee snijd je bij een neerwaartse beweging makkelijk helemaal door een rijtje lente-uitjes. De rechthoekige vorm lijkt op een hakmes, maar de dunne snede is bedoeld voor groenten.", " A vegetable knife with a wide, fairly straight edge. A downward cut can take you right through a row of spring onions. Its rectangular profile resembles a cleaver, but the thin edge is made for vegetables.")}</li>
            <li><strong>Petty.</strong>{t(" Een klein keukenmes voor knoflook, fruit en ander snijwerk waar je met een lang lemmet weinig ruimte hebt.", " A small kitchen knife for garlic, fruit and other prep tasks where a longer blade gets in the way.")}</li>
            <li><strong>{t("Yanagiba, deba en usuba.", "Yanagiba, deba and usuba.")}</strong>{t(" Traditionele modellen die vaak enkelzijdig geslepen zijn. De lange yanagiba is voor dunne plakken rauwe vis, de stevige deba voor het schoonmaken en fileren van hele vis en de usuba voor precies groentewerk.", " Traditional types often sharpened on one side. The long yanagiba slices raw fish thinly, the sturdy deba cleans and fillets whole fish, and the usuba is for precise vegetable work.")}</li>
          </ul>
          <p>
            <strong>{t("Gyuto of santoku?", "Gyuto or santoku?")}</strong>{t(" Met een langere gyuto snijd je een halve kool in lange halen tot dunne repen. Snipper je op een kleine plank vooral ui en knoflook, dan is een compacte santoku handig. Kijk voor het onderhoud bij beide messen naar het staal en de vorm van de snede.", " A longer gyuto lets you shred half a cabbage in long strokes. If you mostly dice onions and garlic on a small board, a compact santoku is handy. For both knives, check the steel and edge shape to decide how to care for them.")}
          </p>
          <p><a href="https://www.tojiro-japan.com/series/tojiro_basic/" className={articleLink}>{t("Bekijk de mesvormen bij Tojiro", "See Tojiro’s blade shapes")}</a>{t(' en ', ' and ')}<a href="https://www.japaneseknifeimports.com/pages/faq" className={articleLink}>{t("de traditionele modellen bij Japanese Knife Imports", "the traditional shapes at Japanese Knife Imports")}</a>.</p>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className={sectionHeading}>{t("Welk staal zit er in Japanse messen?", "What steels are used in Japanese knives?")}</h2>
          <p>
            {t("Kijk naar het ", "Look at the ")}<strong>{t('kernstaal', 'core steel')}</strong>{t(", het staal dat bij een opgebouwd lemmet de snede vormt. Dat zegt iets over roestgevoeligheid en slijtvastheid. De warmtebehandeling en de dikte van het mes vlak achter de snede bepalen mede hoe het snijdt en hoe gevoelig het is voor chipjes.", ", the steel that forms the edge of a laminated blade. It affects corrosion and wear resistance. Heat treatment and thickness just behind the edge also influence how the knife cuts and how likely it is to chip.")}
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li><strong>{t("VG10 en Ginsan (Silver 3).", "VG10 and Ginsan (Silver 3).")}</strong>{t(" Roestvaste staalsoorten voor wie weinig onderhoud wil. Spoel ze na het snijden af en droog ze meteen, ook als je alleen een tomaat hebt gesneden.", " Stainless steels for anyone who wants easy care. Rinse and dry the blade promptly after cutting, even if you only sliced a tomato.")}</li>
            <li><strong>SG2 (Super Gold 2).</strong>{t(" Roestvast poederstaal dat slijtvast kan zijn. Dat helpt de snede lang scherp te blijven, maar als het mes echt bot is kan het langer duren om op de steen een nieuwe snede te vormen.", " A stainless powdered steel that can offer good wear resistance. It helps the edge stay sharp longer, but a very blunt knife can take more time to refashion on a stone.")}</li>
            <li><strong>Shirogami (White Paper Steel).</strong>{t(" Koolstofstaal waarmee je een fijne snede kunt slijpen. Het reageert sneller op vocht en zure ingrediënten. Neem het tijdens het koken zo nodig af en maak het na gebruik meteen schoon en droog.", " A carbon steel that can take a fine edge. It reacts more readily with moisture and acidic ingredients. Wipe it as needed while cooking and wash and dry it as soon as you’re done.")}</li>
            <li><strong>Aogami (Blue Paper Steel).</strong>{t(" Gelegeerd koolstofstaal. De toevoegingen dragen bij aan de slijtvastheid. Ook bij Aogami en Aogami Super blijft schoonmaken en drogen belangrijk.", " An alloyed carbon steel. Its alloying elements improve wear resistance. You still need to clean and dry Aogami and Aogami Super carefully.")}</li>
          </ul>
          <p>
            <strong>{t("Wat betekent 62 HRC?", "What does 62 HRC mean?")}</strong>{t(" HRC is een maat voor hardheid. Hoe lang je mes prettig snijdt, hangt ook af van de slijtvastheid, de slijphoek, de dikte achter de snede en wat je ermee doet. Gebruik de hardheid als één van de gegevens over je mes.", " HRC measures hardness. How long a knife cuts well also depends on wear resistance, sharpening angle, thickness behind the edge and what you cut. Consider hardness as one part of the picture.")}
          </p>
          <p>
            <strong>{t("Is damast een staalsoort?", "Is Damascus a type of steel?")}</strong>{t(" Bij veel Japanse keukenmessen zie je een damastpatroon in de buitenlagen rond de kern. Kijk dan naar de specificatie van het kernstaal. Zelfs met roestvaste buitenlagen kan een kern van koolstofstaal aan de snede nog roesten.", " Many Japanese kitchen knives have a Damascus pattern in the layers around the core. Look for the core steel in the specifications. Even with stainless outer layers, a carbon steel core can still rust at the edge.")}
          </p>
          <p><a href="https://e-tokko.com/v_gold_10.php/" className={articleLink}>{t("VG10 bij Takefu", "VG10 at Takefu")}</a>, <a href="https://e-tokko.com/spg2.php" className={articleLink}>{t("Super Gold 2 bij Takefu", "Super Gold 2 at Takefu")}</a>{t(' en ', ' and ')}<a href="https://www.proterial.com/e/yss/search/shironoko.html" className={articleLink}>{t("Japanse staalsoorten bij Proterial", "Japanese knife steels at Proterial")}</a>.</p>
          <BlogMaatNote variant="fun-fact" title={t("Japans staal, vernoemd naar papier", "Japanese steels named after paper")}>
            {t("Shirogami betekent ‘wit papier’ en Aogami ‘blauw papier’. De namen komen van het gekleurde papier waarin de staalmaker het staal verpakte om de soorten uit elkaar te houden. ", "Shirogami means ‘white paper’ and Aogami ‘blue paper’. The names come from the coloured paper the steelmaker used to wrap and distinguish the grades. ")}<a href="https://jp-knife-hub.info/en/steel/" className={articleLink}>{t("Lees over de herkomst van de namen", "Read where the names come from")}</a>.
          </BlogMaatNote>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className={sectionHeading}>{t("Hoe slijp je een Japans mes op een slijpsteen?", "How do you sharpen a Japanese knife on a whetstone?")}</h2>
          <p>
            {t("Bekijk bij goed licht hoe de snede aan beide kanten is geslepen. Bij een symmetrische, dubbelzijdig geslepen santoku of gyuto volg je de bestaande hoek aan beide kanten. Een asymmetrische snede vraagt dat je het bestaande verschil tussen de twee kanten behoudt. Zie je een flinke beschadiging of weet je niet welke snede je voor je hebt? Laat het mes eerst beoordelen.", "Use good light to look at how the edge is ground on both sides. On a symmetrical, double-bevel santoku or gyuto, follow the existing angle on each side. With an asymmetrical edge, preserve the difference between the two sides. If the knife is badly damaged or you aren’t sure what edge it has, get it assessed first.")}
          </p>
          <ol className="list-decimal space-y-3 pl-6">
            <li>
              <h3 className="font-heading text-lg font-bold">{t("Welke korrel gebruik je voor een Japans mes?", "What grit should you use for a Japanese knife?")}</h3>
              <p>{t("Begin rond korrel 1000 als je mes bot is en de snede heel is. Kies een fijnere steen voor licht onderhoud of afwerking. Een grove steen neemt sneller staal weg en is vooral bedoeld voor herstelwerk.", "Start around 1,000 grit when the knife is blunt and the edge is intact. Choose a finer stone for light maintenance or finishing. A coarse stone removes steel faster and is mainly for repairs.")}</p>
            </li>
            <li>
              <h3 id="japanse-slijphoek" className="scroll-mt-24 font-heading text-lg font-bold">{t("Onder welke hoek slijp je een Japans mes?", "What angle should you use to sharpen a Japanese knife?")}</h3>
              <p>{t("Controleer de slijphoek van jouw model. Tojiro adviseert voor dubbelzijdig geslepen messen 15 graden per kant. Bij veel Shun-messen is dat 16 graden. Een symmetrische snede van 15 graden per kant heeft dus een totale hoek van 30 graden. Bij een enkelzijdig mes werkt die rekensom niet.", "Check the sharpening angle for your model. Tojiro recommends 15 degrees per side for double-bevel knives. Many Shun knives use 16 degrees per side. A symmetrical edge ground at 15 degrees per side has a total angle of 30 degrees. This calculation doesn’t apply to a single-bevel knife.")}</p>
            </li>
            <li><strong>{t("Werk met lichte, gelijkmatige druk.", "Use light, even pressure.")}</strong>{t(" Zet de vlakke steen stabiel neer en maak hem nat volgens de instructies van de fabrikant. Werk van hiel tot punt. Vorm bij een dubbelzijdige snede een kleine, gelijkmatige braam en herhaal aan de andere kant.", " Set the flat stone on a stable surface and wet it according to the maker’s instructions. Work from heel to tip. On a double-bevel knife, form a small, even burr and repeat on the other side.")}</li>
            <li><strong>{t("Werk de braam weg.", "Remove the burr.")}</strong>{t(" Wissel van kant met steeds lichtere halen. Spoel en droog het mes en kijk of het zonder duwen door een tomatenvel gaat. In onze ", " Alternate sides with progressively lighter strokes. Rinse and dry the knife, then see whether it cuts tomato skin without pressure. Our ")}<a href={paths['blog-hoe-slijp-je-een-mes']} className={articleLink}>{t("stap-voor-stapgids voor slijpen op een slijpsteen", "step-by-step guide to sharpening on a whetstone")}</a>{t(" zie je hoe je dat aanpakt.", " shows you how.")}</li>
          </ol>
          <BlogMaatNote
            variant="tip"
            title={t("Check je slijphoek met een stift", "Check your sharpening angle with a marker")}
          >
            {t("Kleur het smalle slijpvlak van je dubbelzijdige mes in met een watervaste stift. Maak één lichte haal over de steen. Verdwijnt de inkt over de hele breedte van het slijpvlak, dan volg je de bestaande hoek. ", "Colour the narrow bevel on your double-bevel knife with a permanent marker. Make one light pass over the stone. If the ink disappears across the entire bevel, you’re following the existing angle. ")}<a href={`${paths['blog-hoe-slijp-je-een-mes']}#slijphoek`} className={articleLink}>{t("Bekijk de stifttruc stap voor stap", "See the marker trick step by step")}</a>.
          </BlogMaatNote>
          <p>
            <strong>{t("Hoe slijp je een enkelzijdig Japans mes?", "How do you sharpen a single-bevel Japanese knife?")}</strong>{t(" Een traditionele yanagiba, deba of usuba heeft doorgaans een brede slijpkant en een holle rug, de ", " A traditional yanagiba, deba or usuba usually has a wide bevel and a concave back, known as the ")}<em>ura</em>{t(". Bij het slijpen volg je de brede slijpkant en behandel je de achterkant zeer licht en vlak op een fijne steen, zodat de uitholling intact blijft. Dit vraagt een andere techniek dan een dubbelzijdige snede slijpen. Zeker bij je eerste enkelzijdige mes loont het om eerst advies te vragen.", ". When sharpening, follow the wide bevel. Keep the back flat against a fine stone and use a very light touch to preserve the hollow. This takes a different technique from sharpening a double bevel. It’s worth getting advice before working on your first single-bevel knife.")}
          </p>
          <p><a href="https://tojiroknives.com/about/" className={articleLink}>{t("Onderhoudsadvies van Tojiro", "Tojiro’s care advice")}</a>, <a href="https://shun.kaiusa.com/faq" className={articleLink}>{t("slijphoeken bij Shun", "sharpening angles from Shun")}</a>{t(' en ', ' and ')}<a href="https://www.japaneseknifeimports.com/pages/about-knife-care" className={articleLink}>{t("onderhoud van enkelzijdige messen bij Japanese Knife Imports", "single-bevel knife care from Japanese Knife Imports")}</a>.</p>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className={sectionHeading}>{t("Hoe houd je een Japans keukenmes scherp?", "How do you keep a Japanese kitchen knife sharp?")}</h2>
          <p>
            {t("Snijd op hout of een geschikte kunststof snijplank. Pak voor diepvriesproducten en botten een mes dat daarvoor bedoeld is. Gebruik een dunne snede ook niet om iets los te wrikken of eten van de plank te schrapen. Draai daarvoor het mes om en gebruik de rug. Was je mes met de hand, droog het af en berg het op met de snede beschermd.", "Cut on wood or a suitable plastic board. For frozen foods and bones, use a knife made for the job. Avoid using a thin edge to pry or scrape food across the board. Turn the knife over and use the spine to scrape. Wash it by hand, dry it and store it with the edge protected.")}
          </p>
          <p>
            <strong>{t("Kun je een Japans mes aanzetten?", "Can you hone a Japanese knife?")}</strong>{t(" Kijk of de maker een aanzetstaaf voor jouw mes adviseert. Is de snede echt afgesleten? Dan heb je een slijpsteen nodig. Lees ", " Check whether the maker recommends a honing rod for your knife. If the edge has worn down, you’ll need a whetstone. Read ")}<a href={paths['blog-hoe-slijp-je-een-mes'] + '#aanzetten-vs-slijpen'} className={articleLink}>{t("het verschil tussen aanzetten en slijpen", "how honing differs from sharpening")}</a>.
          </p>
          <p>
            <strong>{t("Hoe vaak moet je een Japans mes slijpen?", "How often should you sharpen a Japanese knife?")}</strong>{t(" Glijdt het mes over een tomatenvel of moet je steeds harder drukken om door een ui te komen? Doe dan de ", " If the knife slides over tomato skin or you need more pressure to get through an onion, try the ")}<a href={paths['blog-mes-scherpte-testen'] + '#papiertest'} className={articleLink}>{t("papiertest", "paper test")}</a>{t(". Zie je een chip of een afgebroken punt, stuur ons dan een duidelijke foto. We kijken graag met je mee.", ". If you see a chip or broken tip, send us a clear photo so we can take a look.")}
          </p>
          <p><a href="https://shun.kaiusa.com/shun-cutlery-blog-caring-for-your-japanese-knives" className={articleLink}>{t("Lees de onderhoudsgids van Shun", "Read Shun’s care guide")}</a>.</p>
        </section>

        <section className="mt-10 rounded-[2rem] border border-[#D9E1D7] bg-[#E8EFE8] p-6 sm:p-8">
          <h2 className={sectionHeading}>{t("Japans mes laten slijpen?", "Need your Japanese knife sharpened?")}</h2>
          <p className="mt-3">
            {t("Een santoku, gyuto of nakiri laten slijpen? Bij Slijpmaat doen we dat met de hand op Japanse slijpstenen. We bekijken de snede van hiel tot punt en kiezen een steen die past bij de staat van je mes. Heb je een enkelzijdig mes of zie je schade? Stuur je Maat vooraf een foto van beide kanten en een close-up van de snede. Dan kijken we wat er mogelijk is.", "At Slijpmaat we sharpen santoku, gyuto and nakiri knives by hand on Japanese whetstones. We inspect the edge from heel to tip and choose a stone to suit its condition. Have a single-bevel knife or noticed damage? Send us a photo of both sides and a close-up of the edge first so we can see what’s possible.")}
          </p>
          <p className="mt-3">
            {t("Woon je buiten Utrecht? Dan kun je je messen ", "Live outside Utrecht? You can ")}<a href={paths['ophalen-bezorgen'] + '#langskomen-van-buiten-utrecht'} className={articleLink}>{t("op afspraak in Utrecht langsbrengen", "drop off your knives in Utrecht by appointment")}</a>{t(" en na het slijpen weer ophalen.", " and collect them after sharpening.")}
          </p>
          <p className="mt-3">
            {t("Wil je voor je restaurant ", "Would you like to ")}<a href={`${paths.horeca}#zakelijk-formulier`} className={articleLink}>{t("Japanse koksmessen laten slijpen", "get Japanese chef’s knives sharpened for your restaurant")}</a>{t("? Geef via het horecaformulier door om welke messen het gaat en wanneer je ze weer nodig hebt.", "? Use the restaurant form to tell us which knives you have and when you need them back.")}
          </p>
          <a href={`${paths.particulieren}#japanse-messen`} className="mt-5 inline-flex min-h-11 items-center rounded-full bg-[#244A30] px-5 py-2 font-semibold text-white hover:bg-[#203728] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#244A30]">
            {t("Bekijk de slijpservice voor Japanse messen", "See our Japanese knife sharpening service")}
          </a>
        </section>
      </div>
    </article>
  </div>
  );
};
