import { useTranslation } from '../context/language';
import type { FC, MouseEvent } from 'react';
import { ChevronDown } from 'lucide-react';
import { UIcon } from '../components/ui/UIcon';
import type { PageId } from '../types';
import { OrganicSectionDivider } from '../components/OrganicSectionDivider';
import { ResultatenSlider } from '../components/ResultatenSlider';
import { TrustBar } from '../components/TrustBar';
import { getRouteByPage } from '../seo';
import { createWhatsAppUrl } from '../utils/contact';

interface KennisbankPageProps {
  onNavigate: (page: PageId) => void;
}

export const KennisbankPage: FC<KennisbankPageProps> = ({ onNavigate }) => {
  const { t, language } = useTranslation();
  const articles = [
    getRouteByPage('blog-mes-scherpte-testen', language),
    getRouteByPage('blog-japanse-messen', language),
    getRouteByPage('blog-hoe-slijp-je-een-mes', language),
  ];
  const articleDate = new Intl.DateTimeFormat(t('nl-NL', 'en-GB'), { dateStyle: 'long', timeZone: 'UTC' });
  const mediaCoverage = [
    {
      source: 'Trajectum',
      date: '2026-11-25',
      title: t('Waarom HU-studenten Teun en Mike heel Utrecht willen voorzien van scherpe messen', 'Why HU students Teun and Mike want everyone in Utrecht to have sharp knives'),
      image: '/assets/team/teun-en-mike-samen.webp',
      imageAlt: t('Teun en Mike van Slijpmaat samen in Utrecht', 'Teun and Mike from Slijpmaat together in Utrecht'),
      href: 'https://trajectum.hu.nl/waarom-hu-studenten-teun-en-mike-heel-utrecht-willen-voorzien-van-scherpe-messen/',
      linkText: t('Lees het interview bij Trajectum', 'Read the Trajectum interview (in Dutch)'),
    },
    {
      source: 'DUIC',
      date: '2026-12-13',
      title: t('Een bot mes? Daar weten Utrechtse studenten Mike en Teun wel raad mee', 'A blunt knife? Utrecht students Mike and Teun know what to do'),
      image: 'https://images.pubble.cloud/worker/webp/default/728/148433/c7a064d0/content/2026/12/63561538-1875-4207-bfd4-5168f87294e9',
      imageAlt: t('Teun en Mike, gefotografeerd voor het artikel in DUIC', 'Teun and Mike, photographed for the DUIC article'),
      photoCredit: 'Annabel van den Bosch',
      href: 'https://www.duic.nl/ondernemen/ondernemen/61754/een-bot-mes-daar-weten-utrechtse-studenten-mike-en-teun-wel-raad-mee',
      linkText: t('Lees het artikel bij DUIC', 'Read the DUIC article (in Dutch)'),
    },
    {
      source: 'Regio Leidsche Rijn',
      date: '2026-12-01',
      title: t('Teun en Mike slijpen de messen van Utrechtse koks in hun studentenkeuken', 'Teun and Mike sharpen Utrecht chefs’ knives in their student kitchen'),
      image: 'https://www.regioleidscherijn.nl/wp-content/uploads/2026/12/Teun_en_Mike_van_Slijpmaat.jpg',
      imageAlt: t('Teun en Mike op de foto bij het artikel van Regio Leidsche Rijn', 'Teun and Mike in the photo accompanying the Regio Leidsche Rijn article'),
      href: 'https://www.regioleidscherijn.nl/2026/12/01/teun-en-mike-slijpen-de-messen-van-utrechtse-koks-in-hun-studentenkeuken/',
      linkText: t('Lees het stuk bij Regio Leidsche Rijn', 'Read the Regio Leidsche Rijn article (in Dutch)'),
    },
  ];
  const whatsappUrl = createWhatsAppUrl(t("Hoi Teun en Mike, ik las jullie blogs en heb een vraag over het onderhoud van mijn messen!", "Hi Teun and Mike, I read your articles and have a question about caring for my knives!"));
  const handleArticleClick = (event: MouseEvent<HTMLAnchorElement>, pageId: PageId) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(pageId);
  };

  return (
    <div className="overflow-hidden bg-[#FAFAF8]">
      {/* 1. HERO SECTIE */}
      <section className="site-hero relative overflow-hidden px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="site-hero-grid mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="site-hero-copy">
            <h1 className="site-hero-title font-heading text-4xl font-bold leading-[1.04] tracking-tight text-[#3B7F4B] sm:text-5xl lg:text-6xl">
              {t("Blogs over messen slijpen en onderhoud", "Knife sharpening and knife care articles")}
            </h1>
            <p className="site-hero-description mt-5 max-w-xl text-base leading-7 text-[#657068] sm:text-lg lg:text-xl lg:leading-8">
              {t("Praktische gidsen, stappenplannen en vakkennis over messen. Leer hoe je je messen in topconditie houdt en wanneer handmatig slijpen op Japanse slijpstenen het verschil maakt.", "Practical guides and step-by-step advice. Learn how to keep your knives in good condition and when sharpening by hand on Japanese whetstones makes a difference.")}
            </p>

            <div className="site-hero-actions mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onNavigate('particulieren')}
                className="group inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-[#E87B5B] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#C95E3E] hover:shadow-md active:scale-[0.98] sm:text-base cursor-pointer"
              >
                <span>{t("Plan een slijpbeurt", "Book a sharpening")}</span>
                <UIcon name="arrow-right" className="text-sm transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-[#E87B5B]/20 bg-[#FCEEE8] px-7 py-3.5 text-sm font-bold text-[#C95E3E] transition-all duration-200 hover:bg-[#F8DFD6] sm:text-base"
              >
                <UIcon name="comment-alt" className="text-base" aria-hidden="true" />
                <span>{t("Stel een vraag via WhatsApp", "Ask a question on WhatsApp")}</span>
              </a>
            </div>
          </div>

          <div className="site-hero-media site-hero-media-wide relative mx-auto w-full max-w-xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-6 -left-6 h-44 w-44 rounded-[42%_58%_62%_38%/55%_42%_58%_45%] bg-[#A9C89E] opacity-90 transition-transform duration-500 hover:scale-105 sm:h-56 sm:w-56"
            />
            <div className="mobile-media-frame relative aspect-[4/3] overflow-hidden rounded-[2.5rem] border border-[#d9e1d7] bg-white shadow-lg sm:aspect-square">
              <img
                src="/assets/kennisbank-slijpmaat-kaartje-planten.webp"
                alt={t("Groen Slijpmaat-kaartje tussen frisgroene bladeren", "A green Slijpmaat card among bright green leaves")}
                className="h-full w-full object-cover object-center"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      <TrustBar
        showRating
        items={[
          { icon: <UIcon name="clock-three" className="text-lg text-[#3B7F4B] shrink-0" aria-hidden="true" />, text: t("Doorgaans binnen 24-48 uur retour", "Usually back within 24–48 hours") },
          { icon: <UIcon name="marker" className="text-lg text-[#3B7F4B] shrink-0" aria-hidden="true" />, text: t("Gratis ophalen & bezorgen vanaf €35", "Free collection and delivery from €35") },
        ]}
      />

      <OrganicSectionDivider
        fromColor="#FAFAF8"
        middleColor="#E8EFE8"
        toColor="#F7F4EC"
        variant="calm"
      />

      {/* 3. ARTIKELEN GRID IN WARM CREAM #F7F4EC */}
      <section className="relative overflow-hidden bg-[#F7F4EC] px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-20 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-1/4 h-72 w-72 rounded-[55%_45%_60%_40%/50%_55%_45%_50%] bg-[#E8EFE8]/70"
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl sm:mb-14">
            <h2 className="font-heading text-3xl font-bold text-[#3B7F4B] sm:text-4xl">
              {t("Uitgelichte kennis uit onze werkplaats", "From our workshop")}
            </h2>
          </div>

          <details className="group/press mb-8 rounded-[2rem] border border-[#d9e1d7] bg-white shadow-xs">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 rounded-[2rem] px-5 py-3.5 text-[#203728] hover:bg-[#E8EFE8]/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B7F4B] sm:px-7 [&::-webkit-details-marker]:hidden">
              <span className="font-heading text-lg font-bold leading-snug sm:text-xl">
                {t('Interviews en nieuws over Slijpmaat', 'Interviews and news about Slijpmaat')}
              </span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8EFE8] text-[#3B7F4B]">
                <ChevronDown className="h-5 w-5 group-open/press:rotate-180" aria-hidden="true" />
              </span>
            </summary>
            <div className="grid gap-4 border-t border-[#d9e1d7] p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-3">
              {mediaCoverage.map(({ source, date, title, image, imageAlt, photoCredit, href, linkText }) => (
                <article key={href} className="flex min-w-0 flex-col overflow-hidden rounded-[1.5rem] border border-[#d9e1d7] bg-[#FAFAF8]">
                  <img
                    src={image}
                    alt={imageAlt}
                    className="aspect-video w-full bg-[#E8EFE8] object-cover"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <p className="text-xs font-semibold text-[#657068]">
                      {source} <span aria-hidden="true">·</span> <time dateTime={date}>{articleDate.format(new Date(date))}</time>
                    </p>
                    <h3 className="mt-2 font-heading text-lg font-bold leading-snug text-[#203728]">{title}</h3>
                    {photoCredit && <p className="mt-2 text-xs text-[#657068]">{t('Foto door', 'Photo by')} {photoCredit}</p>}
                    <a
                      href={href}
                      className="mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-2 text-sm font-bold text-[#3B7F4B] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B7F4B]"
                    >
                      {linkText}
                      <UIcon name="arrow-right" className="shrink-0 text-sm" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </details>

          <div className="grid gap-8 lg:grid-cols-3">
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-2">
              {articles.map((article) => (
                <article key={article.pageId} className="group relative flex flex-col justify-between overflow-hidden rounded-[2.5rem] border border-[#d9e1d7] bg-white p-5 sm:p-6 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#3B7F4B]/50 hover:shadow-xl">
                  <a
                    href={article.path}
                    onClick={(event) => handleArticleClick(event, article.pageId)}
                    className="absolute inset-0 z-20 h-full w-full cursor-pointer rounded-[2.5rem] focus:outline-none focus:ring-2 focus:ring-[#3B7F4B] focus:ring-offset-2"
                    aria-label={`Lees artikel: ${article.articleHeadline}`}
                  />

                  <div>
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[2rem] bg-[#203728] sm:aspect-[2/1]">
                      <img
                        src={article.image}
                        alt={article.imageAlt}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#203728]/85 via-black/20 to-transparent" />

                      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-2 sm:bottom-5 sm:left-5">
                        {article.datePublished && (
                          <time dateTime={article.datePublished} className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#203728] backdrop-blur-xs">
                            {articleDate.format(new Date(article.datePublished))}
                          </time>
                        )}
                      </div>
                    </div>

                    <div className="mt-6">
                      <h3 className="font-heading text-2xl font-bold leading-tight text-[#203728] transition-colors duration-200 group-hover:text-[#3B7F4B]">
                        {article.articleHeadline}
                      </h3>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#d9e1d7]/70 pt-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E8EFE8] font-heading text-sm font-bold text-[#3B7F4B]">
                        S
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-[#203728] sm:text-sm">
                          {t("Teun & Mike van Slijpmaat", "Teun & Mike from Slijpmaat")}
                        </span>
                        <span className="text-[11px] text-[#657068]">
                          {t("Messenslijpers uit Utrecht", "Knife sharpeners in Utrecht")}
                        </span>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-2 rounded-full bg-[#E8EFE8] px-4 py-2 text-xs font-bold text-[#3B7F4B] transition-colors group-hover:bg-[#3B7F4B] group-hover:text-white sm:text-sm">
                      <span>{t("Lees artikel", "Read article")}</span>
                      <UIcon name="arrow-right" className="text-sm transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </article>
              ))}
            </div>

            {/* Only published content is shown; no empty article promises. */}
            <div className="flex flex-col gap-6">
              {/* DIRECT ADVIES KAART */}
              <div className="rounded-[2.25rem] border border-[#3B7F4B]/20 bg-[#E8EFE8]/70 p-6 sm:p-7 shadow-xs">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#3B7F4B] text-white">
                    <UIcon name="interrogation" className="text-base text-white" aria-hidden="true" />
                  </span>
                  <h4 className="font-heading text-base font-bold text-[#203728]">
                    {t("Vraag over jouw mes?", "A question about your knife?")}
                  </h4>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#505d54] sm:text-sm">
                  {t("Stuur ons een foto van de snede via WhatsApp. We laten direct weten wat we adviseren.", "Send us a photo of the edge on WhatsApp. We’ll tell you what we recommend.")}
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#3B7F4B] hover:underline sm:text-sm"
                >
                  <UIcon name="comment-alt" className="text-sm" aria-hidden="true" />
                  <span>{t("Stuur foto via WhatsApp", "Send a photo on WhatsApp")}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <OrganicSectionDivider
        fromColor="#F7F4EC"
        middleColor="#E8EFE8"
        toColor="#FFFFFF"
        variant="calm"
      />

      {/* 4. RESULTATEN SLIDER (De authentieke waslijn met echte geslepen messen) */}
      <section className="relative w-full overflow-hidden bg-white py-12 sm:py-16">
        <div className="mb-6 px-4 text-center sm:mb-8 sm:px-6">
          <h2 className="font-heading text-3xl font-bold text-[#3B7F4B] sm:text-4xl">
            {t("Vers van de Japanse slijpsteen", "Fresh off the Japanese whetstone")}
          </h2>
        </div>

        <ResultatenSlider />
      </section>
    </div>
  );
};
