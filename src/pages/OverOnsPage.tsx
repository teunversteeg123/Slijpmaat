import { useTranslation } from '../context/language';
import React from 'react';
import { PageId } from '../types';
import { UtrechtQuotesSection } from '../components/UtrechtQuotesSection';
import { OrganicSectionDivider } from '../components/OrganicSectionDivider';
import { UIcon, UIconBadge } from '../components/ui/UIcon';
import { TrustBar } from '../components/TrustBar';
import { createWhatsAppUrl } from '../utils/contact';

interface OverOnsPageProps {
  onNavigate: (page: PageId) => void;
}

export const OverOnsPage: React.FC<OverOnsPageProps> = ({ onNavigate }) => {
  const { t } = useTranslation();
  const whatsappUrl = createWhatsAppUrl(t("Hoi Teun en Mike, ik las over jullie op de Over Ons pagina en wil graag kennismaken!", "Hi Teun and Mike, I read about you on the About page and would love to get in touch!"));

  // 1. Hoe zijn we begonnen? (3 Mijlpalen in warm cream #F7F4EC)
  const originSteps = [
    {
      num: '1',
      title: t("De frustratie van het botte mes", "The frustration of a blunt knife"),
      text: t("Het begon aan onze eigen keukentafel in Utrecht. We hielden van koken, maar ergerden ons mateloos aan messen die bot waren. Koken werd simpelweg minder leuk.", "It started at our own kitchen table in Utrecht. We loved cooking, but blunt knives drove us up the wall. Cooking was simply less fun."),
    },
    {
      num: '2',
      title: t("Hoe slijp je nou goed een mes?", "How do you sharpen a knife properly?"),
      text: t("We verdiepten ons in de traditionele Japanse slijpfilosofie: de staat van ieder mes beoordelen, een passende Japanse slijpsteen kiezen en de snede daarna zorgvuldig afwerken op leer. Handmatig werken geeft ons controle over slijphoek, profiel en materiaalafname.", "We explored traditional Japanese sharpening methods: assess each knife, choose a suitable Japanese whetstone, and carefully finish the edge on leather. Working by hand lets us control the angle, the blade profile and how much steel we remove."),
    },
    {
      num: '3',
      title: t("Slijpmaat: Jouw lokale messenslijper", "Slijpmaat, your local knife sharpeners"),
      text: t("Buren, wijkgenoten, thuiskoks en al snel ook Utrechtse horeca vroegen of we hun messen wilden slijpen. Slijpmaat was geboren: een betrouwbare vriend aan huis die zorgt voor vlijmscherp gereedschap voor particulieren én horeca, zonder gedoe.", "Neighbours, home cooks and soon Utrecht restaurants were asking us to sharpen their knives. That was the start of Slijpmaat, a reliable local service that gives home and professional cooks sharp tools without the hassle."),
    },
  ];

  // 2. Onze Filosofie (3 Kernprincipes)
  const philosophyItems = [
    {
      title: t("Met de hand en met aandacht", "Sharpened by hand, with care"),
      desc: t("Geen snelle slijpbeurt op een droge machine. Wij slijpen ieder mes met de hand op Japanse slijpstenen. Zo houden we controle over de slijphoek en behandelen we ieder mes met de aandacht die het verdient.", "We sharpen each knife by hand on Japanese whetstones. That gives us control over the sharpening angle and lets us give every blade the attention it deserves."),
      icon: 'hand-holding-heart',
    },
    {
      title: t("Persoonlijk geregeld", "Speak to the people sharpening your knives"),
      desc: t("Bij Slijpmaat heb je direct contact met Teun of Mike. We halen je messen zelf op in Utrecht, slijpen ze zorgvuldig en brengen ze scherp terug. We kijken eerlijk naar wat je mes nodig heeft en denken met je mee.", "You deal directly with Teun or Mike. We collect your knives ourselves in Utrecht, sharpen them carefully and return them ready to use. We’ll tell you what your knife needs and talk you through your options."),
      icon: 'heart',
    },
    {
      title: t("Liever herstellen dan vervangen", "Repair before replacing"),
      desc: t("Een goed mes kan jarenlang meegaan. Daarom herstellen we waar mogelijk ook beschadigingen, zoals kleine happen in de snede of een afgebroken punt. Dat is beter voor je portemonnee, je mes én het milieu.", "A good knife can last for a lifetime. Where possible, we repair damage such as small chips or a broken tip. It saves you money, extends the life of your knife and reduces waste."),
      icon: 'recycle',
    },
  ];

  // 3. Groene sectie beloftes
  const promises = [
    {
      title: t("Direct persoonlijk contact", "Speak directly with us"),
      desc: t("App of bel rechtstreeks met Teun en Mike voor advies of planning.", "Message or call Teun and Mike directly for advice or to arrange a time."),
      icon: 'comment-alt',
    },
    {
      title: t("Doorgaans 24-48 uur", "Usually 24–48 hours"),
      desc: t("De exacte doorlooptijd en planning stemmen we vooraf met je af.", "We agree the exact turnaround and timing with you in advance."),
      icon: 'clock-three',
    },
    {
      title: t("Gratis ophalen & bezorgen", "Free collection and delivery"),
      desc: t("Vanaf €35 bestelwaarde halen en bezorgen we gratis binnen Utrecht.", "Free collection and delivery within our Utrecht service area on orders of €35 or more."),
      icon: 'marker',
    },
    {
      title: t("Betalen pas achteraf", "Pay afterwards"),
      desc: t("Betaal eenvoudig contant, via Tikkie, via SumUp of met een betaalverzoek.", "Pay easily in cash, via Tikkie or SumUp, or with a payment request."),
      icon: 'check',
    },
  ];

  // 4. Uitgelichte foto van Teun & Mike in actie
  const featuredPhoto = {
    image: '/assets/team/teun-en-mike-met-mes.webp',
    alt: t("Teun en Mike staan voor een groene haag, met een keukenmes in de hand", "Teun and Mike stand in front of a green hedge, holding a kitchen knife"),
    title: t("Teun & Mike met het resultaat", "Teun and Mike with a sharpened knife"),
    subtitle: t("Trots op elk vlijmscherp geslepen lemmet", "We take pride in every edge we sharpen."),
  };

  // 5. Veelgestelde vragen over Teun & Mike
  const faqs = [
    {
      question: t("Wie slijpt mijn messen daadwerkelijk?", "Who actually sharpens my knives?"),
      answer: t("Elk mes dat bij Slijpmaat binnenkomt wordt persoonlijk door Teun of Mike geslepen. We werken niet met wisselende stagiairs of externe partijen. Zo krijgt elk lemmet dezelfde zorgvuldige, persoonlijke behandeling.", "Every knife that comes to Slijpmaat is sharpened personally by Teun or Mike. We do all the work ourselves, so every blade gets the same care and attention."),
    },
    {
      question: t("Welke Japanse slijpstenen gebruiken jullie?", "Which Japanese whetstones do you use?"),
      answer: t("We werken met professionele Japanse slijpstenen. Per mes kijken we naar de staalsoort, het profiel en de conditie van de snede. Daarna werken we het mes af op leer met polijstpasta en controleren we het resultaat.", "We use professional Japanese whetstones. For each knife, we check the steel, blade profile and condition of the edge. Then we finish it on leather with polishing compound and check the result."),
    },
    {
      question: t("Waar in Utrecht zijn jullie gevestigd?", "Where are you based in Utrecht?"),
      answer: t("Wij werken vanuit huis aan de Gerard Noodtstraat in Utrecht en hebben geen openbare inloopwinkel. Langsbrengen en ophalen kan daarom alleen op afspraak. Binnen Utrecht gebruiken we voor onze ophaal- en bezorgservice de fiets; vervoer verder weg bevestigen we alleen na een afzonderlijke afspraak.", "We work from home on Gerard Noodtstraat in Utrecht. Drop-off and collection are by appointment. We use bicycles to collect and deliver within Utrecht. Transport farther away is subject to a separate arrangement."),
    },
    {
      question: t("Kan ik ook langskomen om Teun en Mike te ontmoeten?", "Can I drop by and meet Teun and Mike?"),
      answer: t("Zeker! Als je je messen liever zelf langsbrengt in plaats van gebruik te maken van onze ophaalservice, kun je telefonisch of via WhatsApp eenvoudig een afspraak maken. Wij werken vanuit huis, dus we stemmen vooraf even een handig moment af.", "Of course. If you prefer to bring your knives yourself, call or message us on WhatsApp to make an appointment. We work from home, so we’ll agree a convenient time with you first."),
    },
  ];

  return (
    <div className="overflow-hidden bg-[#FAFAF8]">
      {/* 1. HERO SECTION (Zelfde lay-out als Particulieren: links tekst, rechts foto van Teun & Mike samen) */}
      <section className="site-hero site-hero-inset relative overflow-hidden bg-[#FAFAF8] pb-4 pt-2 sm:pb-8 sm:pt-4 lg:min-h-[580px] lg:pb-12">
        {/* Crisp organic SVG blob in top-right background (geen wazige gloed) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 520 520"
          className="pointer-events-none absolute -right-20 top-4 hidden h-[520px] w-[520px] text-[#E8EFE8] opacity-75 lg:block"
        >
          <path
            fill="currentColor"
            d="M416 72c58 48 88 135 78 213-11 78-62 147-132 181-69 34-157 34-221-4-64-39-104-116-100-193 4-76 53-151 120-194 67-42 197-51 255-3Z"
          />
        </svg>

        <div className="site-hero-grid relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-7 py-6 sm:py-10 lg:min-h-[540px] lg:grid-cols-2 lg:gap-14 lg:py-8 xl:gap-20">
          {/* Left: Copy & CTAs */}
          <div className="site-hero-copy order-1 px-4 sm:px-6 lg:order-1 lg:max-w-2xl lg:px-0">
            <h1 className="site-hero-title max-w-3xl font-heading text-4xl font-bold leading-[1.02] tracking-tight text-[#3B7F4B] sm:text-5xl lg:text-6xl">
              {t("De twee maten achter Slijpmaat", "The two friends behind Slijpmaat")}
            </h1>
            <p className="site-hero-description mt-5 max-w-2xl text-base leading-7 text-[#657068] sm:text-lg lg:text-xl lg:leading-8">
              {t("Wij zijn Teun en Mike. Slijpmaat begon aan onze eigen keukentafel in Utrecht, waar we ons stoorden aan botte messen. Nu slijpen we met de hand voor thuiskoks en chefs die, net als wij, graag met een scherp mes koken.", "We’re Teun and Mike. Slijpmaat began at our kitchen table in Utrecht, where blunt knives kept getting in the way. Today we sharpen by hand for home cooks and chefs who, like us, enjoy cooking with a sharp knife.")}
            </p>

            <div className="site-hero-actions mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={() => onNavigate('particulieren')}
                className="group inline-flex min-h-13 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#E87B5B] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#C95E3E] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#3B7F4B] active:scale-[0.98] sm:text-base cursor-pointer"
              >
                <span>{t("Plan een slijpbeurt", "Book a sharpening")}</span>
                <UIcon name="arrow-right" className="text-sm transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-[#E87B5B]/20 bg-[#FCEEE8] px-7 py-3.5 text-sm font-bold text-[#C95E3E] transition-all duration-200 hover:bg-[#F8DFD6] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#3B7F4B] sm:text-base"
              >
                <UIcon name="comment-alt" className="text-sm" />
                <span>{t("Stuur je Maat een appje", "Message us on WhatsApp")}</span>
              </a>
            </div>
          </div>

          {/* Right: Foto van Teun & Mike samen (met arm over de schouder) & organische blob */}
          <div className="site-hero-media site-hero-media-wide relative order-2 mx-auto w-full max-w-xl px-4 sm:px-6 lg:order-2 lg:px-0">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-5 -left-5 sm:-bottom-7 sm:-left-7 h-40 w-40 sm:h-52 sm:w-52 rounded-[42%_58%_62%_38%/55%_42%_58%_45%] bg-[#A9C89E] opacity-90 z-0 transition-transform duration-500 hover:scale-105"
            />
            <div className="mobile-media-frame relative z-10 aspect-[4/3] w-full overflow-hidden rounded-[2.5rem] border border-[#d9e1d7] bg-white shadow-lg lg:aspect-square">
              <img
                src="/assets/team/teun-en-mike-samen.webp"
                alt={t("Slijpmaat-oprichters Teun en Mike staan naast elkaar voor een groene haag", "Slijpmaat founders Teun and Mike stand together in front of a green hedge")}
                className="h-full w-full object-cover object-[center_35%]"
              />
              <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2 rounded-full bg-[#203728]/85 px-4 py-2 backdrop-blur-xs text-xs font-bold text-white shadow-md border border-white/10">
                <span className="flex h-2.5 w-2.5 rounded-full bg-[#4CAF50] animate-pulse" />
                <span>{t("Teun & Mike · Oprichters Slijpmaat", "Teun & Mike · Slijpmaat founders")}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TrustBar
        showRating
        items={[
          { icon: <UIcon name="clock-three" className="text-base text-[#3B7F4B] shrink-0" aria-hidden="true" />, text: t("Doorgaans binnen 24-48 uur retour", "Usually back within 24–48 hours") },
          { icon: <UIcon name="marker" className="text-base text-[#3B7F4B] shrink-0" aria-hidden="true" />, text: t("Gratis ophalen & bezorgen vanaf €35", "Free collection and delivery from €35") },
        ]}
      />

      <OrganicSectionDivider
        fromColor="#FAFAF8"
        middleColor="#E8EFE8"
        toColor="#F7F4EC"
        variant="calm"
      />

      {/* 3. HOE ZIJN WE BEGONNEN? (Warm cream #F7F4EC) */}
      <section className="relative overflow-hidden bg-[#F7F4EC] px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-20 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-1/4 h-72 w-72 rounded-[55%_45%_60%_40%/50%_55%_45%_50%] bg-[#E8EFE8]/70"
        />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl sm:mb-12">
            <h2 className="font-heading text-3xl font-bold text-[#3B7F4B] sm:text-4xl">{t("Hoe het begon aan de keukentafel", "How it started at the kitchen table")}</h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
            {originSteps.map((item) => (
              <div
                key={item.num}
                className="group relative rounded-[2rem] border border-[#d9e1d7] bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#3B7F4B]/50 hover:shadow-md"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F9E4DE] font-heading text-sm font-bold text-[#C95E3E]">
                  {item.num}
                </span>
                <h3 className="mt-5 font-heading text-xl font-bold text-[#3B7F4B]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#657068]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OrganicSectionDivider
        fromColor="#F7F4EC"
        middleColor="#F9E4DE"
        toColor="#FFFFFF"
        variant="scalloped"
        mirror
      />

      {/* 4. MISSIE & VISIE (Twee complementaire kaarten) */}
      <section className="relative bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center sm:mb-14">
            <h2 className="font-heading text-3xl font-bold text-[#3B7F4B] sm:text-4xl">{t("Onze Missie & Visie", "Our mission and vision")}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {/* Missiekaart in Slijpmaat-groen met witte tekst en icoon. */}
            <div className="relative overflow-hidden rounded-[2.5rem] border border-[#3B7F4B] bg-[#3B7F4B] p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-10 text-white">
              <div aria-hidden="true" className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/6" />
              <div className="relative mb-6">
                <UIconBadge name="target" variant="sage" size="lg" rounded="2xl" className="!bg-white/20 !text-white !border-white/20" />
              </div>
              <h3 className="relative font-heading text-2xl font-bold !text-white sm:text-3xl">
                {t("Elk mes in Utrecht weer het respect en de scherpte geven die het verdient.", "Give every knife in Utrecht the care and sharpness it deserves.")}
              </h3>
              <p className="relative mt-4 text-base leading-relaxed !text-white">
                {t("Koken hoort leuk, ontspannen en veilig te zijn. Wij maken professioneel messenslijpen toegankelijk voor iedereen: voor particulieren, wijkgenoten, gezinnen en thuiskoks tot professionele chefs in de Utrechtse horeca. Direct aan de voordeur geregeld zonder gedoe.", "Cooking should be enjoyable, relaxed and safe. We make professional knife sharpening accessible to everyone, from neighbours, families and home cooks to chefs in Utrecht’s restaurants. We arrange it right at your doorstep.")}
              </p>
            </div>

            {/* Visie Kaart (In het warme oranje #E87B5B behouden per gebruikerswens) */}
            <div className="relative overflow-hidden rounded-[2.5rem] border border-[#E87B5B] bg-[#E87B5B] p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-10 text-white">
              <div aria-hidden="true" className="absolute -bottom-16 -right-10 h-48 w-48 rounded-full bg-white/8" />
              <div className="relative mb-6">
                <UIconBadge name="compass-alt" variant="coral" size="lg" rounded="2xl" className="!bg-white/20 !text-white !border-white/20" />
              </div>
              <h3 className="relative font-heading text-2xl font-bold !text-white sm:text-3xl">
                {t("Duurzaam behoud als de nieuwe standaard in de keuken.", "Make caring for tools the norm in the kitchen.")}
              </h3>
              <p className="relative mt-4 text-base leading-relaxed !text-white">
                {t("In een maatschappij waar spullen snel worden weggegooid, laten wij zien dat goed gereedschap een lange levensduur verdient. Met vakkundig handmatig onderhoud behoud je de kwaliteit en voorkom je onnodig afval.", "Good tools deserve a long life. Skilled maintenance by hand helps retain their quality and prevents unnecessary waste.")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TEUN EN MIKE IN ACTIE (Fotogalerij van het ambacht aan de Gerard Noodtstraat) */}
      <section className="relative overflow-hidden bg-[#FAFAF8] px-4 py-16 sm:px-6 sm:py-24 lg:px-8 border-t border-[#d9e1d7]/60">
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-10 text-center sm:mb-14">
            <h2 className="font-heading text-3xl font-bold text-[#3B7F4B] sm:text-4xl">
              {t("Teun en Mike in actie", "Teun and Mike at work")}
            </h2>
          </div>

          <div className="mx-auto max-w-3xl lg:max-w-4xl">
            <figure className="group relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] border border-[#d9e1d7] bg-white shadow-xs transition-all duration-300 hover:shadow-md flex flex-col">
              <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/9] w-full overflow-hidden bg-[#E8EFE8]">
                <img
                  src={featuredPhoto.image}
                  alt={featuredPhoto.alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>
              <figcaption className="p-5 sm:p-7 text-left">
                <h3 className="font-heading text-lg sm:text-2xl font-bold text-[#203728]">
                  {featuredPhoto.title}
                </h3>
                <p className="mt-1 sm:mt-2 text-xs sm:text-base text-[#657068] leading-relaxed">
                  {featuredPhoto.subtitle}
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <OrganicSectionDivider
        fromColor="#FAFAF8"
        middleColor="#A9C89E"
        toColor="#3B7F4B"
        variant="rolling"
      />

      <UtrechtQuotesSection />

      <OrganicSectionDivider
        fromColor="#3B7F4B"
        middleColor="#A9C89E"
        toColor="#FAFAF8"
        variant="calm"
        mirror
      />

      {/* 6. ONZE FILOSOFIE (De 3 pijlers van ons ambacht) */}
      <section className="relative px-4 py-16 sm:px-6 sm:py-24 lg:px-8 bg-[#FAFAF8] border-t border-[#d9e1d7]/60">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center sm:mb-14">
            <h2 className="font-heading text-3xl font-bold text-[#3B7F4B] sm:text-4xl">
              {t("Onze slijpfilosofie", "How we think about sharpening")}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {philosophyItems.map((item, idx) => (
              <div
                key={idx}
                className="rounded-[2rem] border border-[#d9e1d7] bg-white p-7 sm:p-8 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#3B7F4B]/50 hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <UIconBadge name={item.icon} variant="soft" size="md" rounded="2xl" />
                  <h3 className="mt-5 font-heading text-xl font-bold text-[#3B7F4B]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#657068]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OrganicSectionDivider
        fromColor="#FAFAF8"
        middleColor="#E8EFE8"
        toColor="#3B7F4B"
        variant="scalloped"
      />

      {/* 7. GROENE GOLFSECTIE (#3B7F4B met wave dividers) */}
      <section className="relative overflow-hidden bg-[#3B7F4B] px-4 pb-28 pt-20 sm:px-6 sm:pb-36 sm:pt-24 lg:px-8">
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl sm:mb-12">
            <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
              {t("Wat kun je van jouw Maat verwachten?", "What can you expect from us?")}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
            {promises.map((p, idx) => (
              <div
                key={idx}
                className="group relative flex items-start gap-3.5 rounded-2xl bg-white p-4.5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:p-5"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F9E4DE] font-heading text-sm font-bold text-[#C95E3E] mt-0.5">
                  {idx + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-base font-bold text-[#3B7F4B]">{p.title}</h3>
                    <UIconBadge
                      name={p.icon}
                      variant="soft"
                      size="xs"
                      rounded="lg"
                      className="shrink-0"
                    />
                  </div>
                  <p className="mt-1 text-xs leading-5 text-[#657068] sm:text-sm sm:leading-6">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OrganicSectionDivider
        fromColor="#3B7F4B"
        middleColor="#A9C89E"
        toColor="#FFFFFF"
        variant="rolling"
        mirror
      />

      {/* 8. VEELGESTELDE VRAGEN OVER ONS */}
      <section id="faq" ref={(node) => { if (node) node.dataset.navigationReady = 'true'; }} className="relative scroll-mt-24 overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-1/3 h-64 w-64 rounded-full bg-[#F4F7F4] opacity-80"
        />

        <div className="relative z-10 mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div className="max-w-md">
            <h2 className="font-heading text-3xl font-bold text-[#3B7F4B] sm:text-4xl">{t("Vragen over Slijpmaat?", "Questions about Slijpmaat?")}</h2>
            <p className="mt-4 text-base leading-7 text-[#657068]">
              {t("Wil je meer weten over hoe we vanuit huis werken, onze Japanse slijpstenen of de werkwijze in Utrecht? Hier vind je antwoord.", "Want to know more about our home workshop, Japanese whetstones or how it works in Utrecht? Start here.")}
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#3B7F4B] transition-colors hover:text-[#315F3B]"
            >
              <span>{t("Stel een persoonlijke vraag via WhatsApp", "Ask us a question on WhatsApp")}</span>
              <UIcon name="arrow-right" className="text-sm transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-[#d9e1d7]/60 bg-[#FAFAF8] p-5 shadow-xs transition-all duration-200 hover:border-[#3B7F4B]/40 hover:bg-white open:border-[#3B7F4B]/50 open:bg-white open:shadow-md"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-heading text-base font-bold text-[#3B7F4B] marker:hidden sm:text-lg">
                  <span>{faq.question}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E8EFE8] text-[#3B7F4B] transition-transform duration-200 group-open:rotate-45">
                    <UIcon name="plus" className="text-xs" aria-hidden="true" />
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-[#657068]">{faq.answer}</p>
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

      {/* 9. BOTTOM CONTACT BANNER with top and bottom wave dividers */}
      <section id="over-ons-contact" className="relative scroll-mt-20 overflow-hidden bg-[#E87B5B] px-4 pb-24 pt-20 text-white sm:px-6 sm:pb-32 sm:pt-28 lg:px-8">
        <div className="relative z-10 mx-auto max-w-7xl">
          <h2 className="max-w-5xl font-heading text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
            {t("Laat je messen slijpen door je Maat.", "Let us sharpen your knives.")}
          </h2>
          <p className="mt-6 max-w-4xl text-lg leading-relaxed text-white/95 sm:text-xl">
            {t("Ervaar zelf het enorme verschil van echte handgeslepen messen in je eigen keuken.", "See what a hand-sharpened knife can do in your own kitchen.")}
          </p>

          <div className="mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onNavigate('particulieren')}
              className="group inline-flex min-h-[72px] items-center justify-between gap-4 rounded-full bg-white px-7 py-4 font-heading text-lg font-bold text-[#3B7F4B] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFF7F3] hover:shadow-lg sm:px-10 sm:text-xl cursor-pointer"
            >
              <span>{t("Plan mijn slijpbeurt", "Book my sharpening")}</span>
              <UIcon name="arrow-right" className="text-xl shrink-0 text-[#3B7F4B] transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[72px] items-center justify-between gap-4 rounded-full bg-white px-7 py-4 font-heading text-lg font-bold text-[#3B7F4B] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFF7F3] hover:shadow-lg sm:px-10 sm:text-xl"
            >
              <span>{t("Stuur een appje", "Message us")}</span>
              <UIcon name="comment-alt" className="text-2xl shrink-0 text-[#3B7F4B] transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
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
