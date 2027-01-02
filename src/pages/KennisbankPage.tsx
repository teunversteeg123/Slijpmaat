import { useTranslation } from '../context/language';
import type { FC, MouseEvent } from 'react';
import { CalendarDays, Newspaper, Plus } from 'lucide-react';
import { UIcon } from '../components/ui/UIcon';
import type { PageId } from '../types';
import { OrganicSectionDivider } from '../components/OrganicSectionDivider';
import { ResultatenSlider } from '../components/ResultatenSlider';
import { WebPhoto } from '../components/web-photo';
import { TrustBar } from '../components/TrustBar';
import { getRouteByPage } from '../seo';
import { createWhatsAppUrl } from '../utils/contact';

interface KennisbankPageProps {
  onNavigate: (page: PageId) => void;
}

export const KennisbankPage: FC<KennisbankPageProps> = ({ onNavigate }) => {
  const { t, language, paths } = useTranslation();
  const thumbnails: Partial<Record<PageId, string>> = {
    'blog-japanse-messen': '/assets/web/santoku.webp',
    'blog-hoe-slijp-je-een-mes': '/assets/web/03-slijpen.webp',
  };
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
      image: '/assets/web/samen.webp',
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
    <div className="home journal">
      <section className="home-hero">
        <div className="home-width journal-intro">
          <div className="mates-intro">
            <h1>{t("Blogs over messen slijpen en onderhoud", "Knife sharpening and knife care articles")}</h1>
            <p>
              {t('Is je mes bot? ', 'Is your knife dull? ')}
              <a className="underline underline-offset-4" href={paths['blog-mes-scherpte-testen']} onClick={e => handleArticleClick(e, 'blog-mes-scherpte-testen')}>{t('Test de scherpte', 'Test the edge')}</a>
              {t(', leer ', ', learn ')}
              <a className="underline underline-offset-4" href={paths['blog-hoe-slijp-je-een-mes']} onClick={e => handleArticleClick(e, 'blog-hoe-slijp-je-een-mes')}>{t('slijpen op een wetsteen', 'how to use a whetstone')}</a>
              {t(' of ontdek welk ', ' or find out which ')}
              <a className="underline underline-offset-4" href={paths['blog-japanse-messen']} onClick={e => handleArticleClick(e, 'blog-japanse-messen')}>{t('Japans keukenmes', 'Japanese kitchen knife')}</a>
              {t(' bij je past en hoe je het onderhoudt.', ' suits you and how to care for it.')}
            </p>
            <div className="mates-actions">
              <a href={`${paths.particulieren}#calculator`} className="mates-button group">
                <span>{t("Plan een slijpbeurt", "Book a sharpening")}</span>
                <UIcon name="arrow-small-right" className="text-lg transition-transform group-hover:translate-x-1" />
              </a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mates-app">
                <UIcon brand name="whatsapp" className="text-xl" aria-hidden="true" />
                <span>{t("Stel een vraag via WhatsApp", "Ask a question on WhatsApp")}</span>
              </a>
            </div>
          </div>
          <div className="home-photo journal-cover">
            <picture>
              <source type="image/avif" srcSet="/assets/web/blogs.avif" />
              <img
                src="/assets/web/blogs.webp"
                alt={t("Groen Slijpmaat-kaartje tussen frisgroene bladeren", "A green Slijpmaat card among bright green leaves")}
                width="672"
                height="896"
                fetchPriority="high"
              />
            </picture>
            <div className="mates-rays" aria-hidden="true"><i /><i /><i /></div>
          </div>
        </div>
      </section>

      <TrustBar
        className="home-trust"
        showRating
        items={[
          {
            icon: <UIcon name="clock-three" />,
            text: <>{t('Vaak binnen', 'Often back within')} <strong>{t('24 tot 48 uur weer retour', '24 to 48 hours')}</strong></>,
          },
          {
            icon: <UIcon name="marker" />,
            text: <>{t('Gratis ophalen & bezorgen', 'Free collection and delivery')} <strong>{t('vanaf €35', 'from €35')}</strong></>,
          },
        ]}
      />

      <OrganicSectionDivider fromColor="#FAFAF8" middleColor="#E8EFE8" toColor="#F7F4EC" variant="calm" />

      <section className="home-block journal-workshop">
        <div className="home-width">
          <h2 className="max-w-3xl">{t("Uitgelichte kennis uit onze werkplaats", "From our workshop")}</h2>

          <details className="journal-press">
            <summary>
              <Newspaper size={23} aria-hidden="true" />
              <span>{t('Interviews en nieuws over Slijpmaat', 'Interviews and news about Slijpmaat')}</span>
              <Plus size={21} aria-hidden="true" />
            </summary>
            <div className="journal-coverage">
              {mediaCoverage.map(({ source, date, title, image, imageAlt, photoCredit, href, linkText }) => (
                <article key={href}>
                  <img
                    src={image}
                    alt={imageAlt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={(event) => { event.currentTarget.hidden = true; }}
                  />
                  <p>{source} <span aria-hidden="true">·</span> <time dateTime={date}>{articleDate.format(new Date(date))}</time></p>
                  <h3>{title}</h3>
                  {photoCredit && <small>{t('Foto door', 'Photo by')} {photoCredit}</small>}
                  <a href={href} className="home-link">
                    {linkText}
                    <UIcon name="arrow-small-right" className="shrink-0 text-lg" />
                  </a>
                </article>
              ))}
            </div>
          </details>

          <div className="journal-layout">
            <div className="journal-grid">
              {articles.map((article) => (
                <article key={article.pageId} className="journal-card">
                  <a
                    href={article.path}
                    onClick={(event) => handleArticleClick(event, article.pageId)}
                    aria-label={`${t('Lees artikel', 'Read article')}: ${article.articleHeadline}`}
                  >
                    <div className="home-photo journal-print">
                      <div className="journal-crop">
                        <WebPhoto
                          src={thumbnails[article.pageId] ?? article.image}
                          alt={article.imageAlt}
                          className={article.pageId === 'blog-japanse-messen' ? 'journal-blade' : undefined}
                          loading="lazy"
                        />
                      </div>
                    </div>
                    <div className="journal-copy">
                      {article.datePublished && (
                        <time dateTime={article.datePublished}>
                          <CalendarDays size={15} aria-hidden="true" />
                          {articleDate.format(new Date(article.datePublished))}
                        </time>
                      )}
                      <h3>{article.articleHeadline}</h3>
                      <div className="journal-meta">
                        <div className="journal-byline">
                          <span aria-hidden="true">S</span>
                          <div>
                            <strong>{t("Teun & Mike van Slijpmaat", "Teun & Mike from Slijpmaat")}</strong>
                            <span>{t("Messenslijpers uit Utrecht", "Knife sharpeners in Utrecht")}</span>
                          </div>
                        </div>
                        <span className="journal-read">
                          {t("Lees artikel", "Read article")}
                          <UIcon name="arrow-small-right" />
                        </span>
                      </div>
                    </div>
                  </a>
                </article>
              ))}
            </div>

            <aside className="journal-advice">
              <h4>{t("Vraag over jouw mes?", "A question about your knife?")}</h4>
              <p>{t("Stuur ons een foto van de snede via WhatsApp. We laten direct weten wat we adviseren.", "Send us a photo of the edge on WhatsApp. We’ll tell you what we recommend.")}</p>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="home-button">
                <UIcon name="whatsapp" brand />
                {t("Stuur foto via WhatsApp", "Send a photo on WhatsApp")}
              </a>
              <div className="home-photo">
                <WebPhoto src="/assets/web/team.webp" width="880" height="584" alt="" loading="lazy" />
                <img className="home-signature" src="/assets/over-ons/mike-en-teun-handtekening.png" width="640" height="160" loading="lazy" alt="" />
              </div>
            </aside>
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#F7F4EC" middleColor="#E8EFE8" toColor="#FFFFFF" variant="calm" />

      <section className="home-block journal-results">
        <h2 className="home-width mb-6 text-center sm:mb-8">
          {t("Vers van de Japanse slijpsteen", "Fresh off the Japanese whetstone")}
        </h2>
        <ResultatenSlider />
      </section>
    </div>
  );
};
