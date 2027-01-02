import { once } from 'node:events';
import { access, readFile } from 'node:fs/promises';
import { createDistServer } from './serve-dist.mjs';

const routes = [
  ['/', true, 'Jouw messenslijper in Utrecht'],
  ['/particulier/', true, 'Laat je keukenmessen slijpen'],
  ['/horeca/', true, 'Koksmessen laten slijpen voor horeca'],
  ['/werkwijze/', true, 'Ieder mes met de hand geslepen.'],
  ['/servicegebied/', true, 'Messen ophalen en bezorgen in Utrecht'],
  ['/blogs/', true, 'Blogs over messen slijpen en onderhoud'],
  ['/blogs/hoe-slijp-je-een-mes/', true, 'Hoe slijp je een keukenmes op een slijpsteen?'],
  ['/blogs/japanse-messen/', true, 'Japanse messen: soorten, staal en slijpen'],
  ['/blogs/hoe-test-je-of-je-mes-scherp-is/', true, 'Hoe test je of je keukenmes scherp is?'],
  ['/over-ons/', true, 'De twee maten achter Slijpmaat'],
  ['/veelgestelde-vragen/', true, 'Veelgestelde vragen over messen slijpen'],
  ['/algemene-voorwaarden/', false, 'Algemene voorwaarden Slijpmaat'],
  ['/privacyverklaring/', false, 'Privacyverklaring Slijpmaat'],
  ['/horeca/woerden/', true, 'Messen slijpen voor horeca uit Woerden'],
  ['/horeca/hilversum/', true, 'Messen slijpen voor horeca uit Hilversum'],
  ['/horeca/zeist/', true, 'Messen slijpen voor horeca uit Zeist'],
  ['/horeca/de-bilt/', true, 'Messen slijpen voor horeca uit De Bilt'],
  ['/horeca/nieuwegein/', true, 'Messen slijpen voor horeca uit Nieuwegein'],
  ['/horeca/amersfoort/', true, 'Messen slijpen voor horeca uit Amersfoort'],
  ['/horeca/bussum/', true, 'Messen slijpen voor horeca uit Bussum'],
  ['/horeca/baarn/', true, 'Messen slijpen voor horeca uit Baarn'],
  ['/horeca/laren/', true, 'Messen slijpen voor horeca uit Laren'],
  ['/horeca/driebergen-rijsenburg/', true, 'Messen slijpen voor horeca uit Driebergen-Rijsenburg'],
  ['/horeca/houten/', true, 'Messen slijpen voor horeca uit Houten'],
  ['/horeca/ijsselstein/', true, 'Messen slijpen voor horeca uit IJsselstein'],
  ['/horeca/breukelen/', true, 'Messen slijpen voor horeca uit Breukelen'],
  ['/horeca/bunnik/', true, 'Messen slijpen voor horeca uit Bunnik'],
  ['/horeca/vianen/', true, 'Messen slijpen voor horeca uit Vianen'],
  ['/horeca/soest/', true, 'Messen slijpen voor horeca uit Soest'],
  ['/horeca/leusden/', true, 'Messen slijpen voor horeca uit Leusden'],
  ['/horeca/odijk/', true, 'Messen slijpen voor horeca uit Odijk'],
  ['/horeca/culemborg/', true, 'Messen slijpen voor horeca uit Culemborg'],
  ['/horeca/doorn/', true, 'Messen slijpen voor horeca uit Doorn'],
  ['/horeca/montfoort/', true, 'Messen slijpen voor horeca uit Montfoort'],
  ['/horeca/soesterberg/', true, 'Messen slijpen voor horeca uit Soesterberg'],
  ['/horeca/wijk-bij-duurstede/', true, 'Messen slijpen voor horeca uit Wijk bij Duurstede'],
  ['/horeca/loenen-aan-de-vecht/', true, 'Messen slijpen voor horeca uit Loenen aan de Vecht'],
  ['/horeca/maartensdijk/', true, 'Messen slijpen voor horeca uit Maartensdijk'],
  ['/horeca/wilnis/', true, 'Messen slijpen voor horeca uit Wilnis'],
  ['/horeca/harmelen/', true, 'Messen slijpen voor horeca uit Harmelen'],
  ['/horeca/vinkeveen/', true, 'Messen slijpen voor horeca uit Vinkeveen'],
  ['/horeca/woudenberg/', true, 'Messen slijpen voor horeca uit Woudenberg'],
  ['/horeca/linschoten/', true, 'Messen slijpen voor horeca uit Linschoten'],
  ['/horeca/loosdrecht/', true, 'Messen slijpen voor horeca uit Loosdrecht'],
  ['/horeca/kortenhoef/', true, 'Messen slijpen voor horeca uit Kortenhoef'],
  ['/horeca/maarn/', true, 'Messen slijpen voor horeca uit Maarn'],
  ['/horeca/eemnes/', true, 'Messen slijpen voor horeca uit Eemnes'],
  ['/horeca/oudewater/', true, 'Messen slijpen voor horeca uit Oudewater'],
  ['/horeca/lopik/', true, 'Messen slijpen voor horeca uit Lopik'],
  ['/horeca/beusichem/', true, 'Messen slijpen voor horeca uit Beusichem'],
  ['/horeca/nederhorst-den-berg/', true, 'Messen slijpen voor horeca uit Nederhorst den Berg'],
  ['/horeca/ameide/', true, 'Messen slijpen voor horeca uit Ameide'],
];

// These links should be available before hydration as well as after navigating in React.
const serviceLinks = {
  '/': ['/particulier/', '/particulier/#calculator', '/servicegebied/#postcodecheck', '/blogs/hoe-slijp-je-een-mes/', '/werkwijze/', '/over-ons/', '/veelgestelde-vragen/'],
  '/particulier/': ['/servicegebied/#postcodecheck', '/servicegebied/#langskomen-van-buiten-utrecht'],
  '/werkwijze/': ['/particulier/#calculator', '/blogs/hoe-slijp-je-een-mes/#stappenplan'],
  '/veelgestelde-vragen/': ['/particulier/#calculator', '/servicegebied/#postcodecheck'],
  '/blogs/': ['/particulier/#calculator', '/blogs/hoe-test-je-of-je-mes-scherp-is/', '/blogs/japanse-messen/', '/blogs/hoe-slijp-je-een-mes/'],
};

const englishPaths = [
  '/en/', '/en/home-cooks/', '/en/restaurants/', '/en/how-we-sharpen/', '/en/service-area/', '/en/blog/',
  '/en/blog/how-to-sharpen-a-knife/', '/en/blog/japanese-knives/', '/en/blog/how-to-test-if-a-kitchen-knife-is-sharp/', '/en/about/', '/en/faq/',
  '/en/terms-and-conditions/', '/en/privacy-policy/',
  ...routes.filter(([path]) => /^\/horeca\/[^/]+\/$/.test(path)).map(([path]) => path.replace('/horeca/', '/en/restaurants/')),
];

const match = (html, expression, label, pathname) => {
  const value = html.match(expression)?.[1];
  if (!value) throw new Error(`${pathname}: ${label} ontbreekt`);
  return value;
};

const decodeHtml = (value) => value
  .replace(/<[^>]+>/g, ' ')
  .replace(/•/g, ' ')
  .replace(/&amp;/g, '&')
  .replace(/&quot;/g, '"')
  .replace(/&#x27;|&#39;/g, "'")
  .replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>')
  .replace(/&nbsp;/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

const forbiddenClaims = [
  /vanaf\s+(?:drie|3)\s+messen/i,
  /gratis[^.]{0,80}(?:drie|3)\s+messen/i,
  /collegekaart/i,
  /duizenden uren/i,
  /uiterlijk 48 uur/i,
  /200\s*°?C/i,
  /0\s*°?C/i,
  /99%/i,
  /fabriekshardheid/i,
  /vervoerstassen/i,
  /messenbeschermers/i,
  /wurgcontract/i,
];

const server = createDistServer();
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const address = server.address();
if (!address || typeof address === 'string') throw new Error('Testserver heeft geen TCP-poort');
const baseUrl = `http://127.0.0.1:${address.port}`;

try {
  const results = [];
  for (const [pathname, indexable, expectedH1] of routes) {
    const response = await fetch(`${baseUrl}${pathname}`);
    const html = await response.text();
    if (response.status !== 200) throw new Error(`${pathname}: HTTP ${response.status}, verwacht 200`);

    const title = match(html, /<title>(.*?)<\/title>/s, 'title', pathname);
    const description = match(html, /<meta name="description" content="(.*?)"/s, 'description', pathname);
    const canonical = match(html, /<link rel="canonical" href="(.*?)"/s, 'canonical', pathname);
    const robots = match(html, /<meta name="robots" content="(.*?)"/s, 'robots', pathname);
    const rootHtml = match(html, /<div id="root">([\s\S]*)<\/div>\s*<\/body>/s, 'statische rootinhoud', pathname);
    const rootText = decodeHtml(rootHtml);
    if (serviceLinks[pathname]) {
      const main = match(rootHtml, /<main\b[^>]*>(.*?)<\/main>/s, 'hoofdinhoud', pathname);
      for (const href of serviceLinks[pathname]) {
        if (!main.includes(`href="${href}"`)) throw new Error(`${pathname}: link naar ${href} ontbreekt in de hoofdinhoud`);
      }
    }
    if (!rootText.includes('KvK: 42198662')) throw new Error(`${pathname}: KvK-nummer ontbreekt`);
    if (rootHtml.includes('href="/diensten/')) throw new Error(`${pathname}: link naar verwijderde dienstpagina`);
    if (pathname === '/' && (title !== 'Messen slijpen in Utrecht | Slijpmaat' || description !== 'Messen laten slijpen in Utrecht? Slijpmaat slijpt met de hand voor particulieren en horeca. Wij halen je messen op en bezorgen ze vaak binnen 2 dagen terug.')) {
      throw new Error('Homepage gebruikt niet de bevestigde SEO-titel en metabeschrijving');
    }
    const jsonLd = match(html, /<script id="route-jsonld" type="application\/ld\+json">(.*?)<\/script>/s, 'JSON-LD', pathname);
    const schema = JSON.parse(jsonLd);
    const schemaTypes = schema['@graph'].map((item) => item['@type']);
    const h1Count = [...rootHtml.matchAll(/<h1\b/gi)].length;
    const socialImage = match(html, /<meta property="og:image" content="(.*?)"/s, 'og:image', pathname);
    const socialImageAlt = match(html, /<meta property="og:image:alt" content="(.*?)"/s, 'og:image:alt', pathname);
    const socialType = match(html, /<meta property="og:type" content="(.*?)"/s, 'og:type', pathname);
    const twitterImage = match(html, /<meta name="twitter:image" content="(.*?)"/s, 'twitter:image', pathname);

    const isLocal = /^\/horeca\/[^/]+\/$/.test(pathname);
    if (isLocal ? decodeHtml(match(rootHtml, /<h1\b[^>]*>(.*?)<\/h1>/s, 'plaatskop', pathname).replace(/<[^>]+>/g, '')) !== expectedH1 : !rootHtml.includes(expectedH1)) throw new Error(`${pathname}: verwachte primaire tekst ontbreekt in ruwe HTML`);
    if (h1Count !== 1) throw new Error(`${pathname}: ${h1Count} H1-elementen gevonden, verwacht exact 1`);
    if (canonical !== `https://slijpmaat.nl${pathname}`) throw new Error(`${pathname}: onjuiste canonical ${canonical}`);
    if (robots !== (indexable ? 'index,follow' : 'noindex,follow')) throw new Error(`${pathname}: onjuiste robots ${robots}`);
    if (!socialImage.startsWith('https://slijpmaat.nl/assets/')) throw new Error(`${pathname}: onjuiste absolute og:image`);
    if (!socialImageAlt.trim()) throw new Error(`${pathname}: lege og:image:alt`);
    if (twitterImage !== socialImage) throw new Error(`${pathname}: twitter:image wijkt af van og:image`);
    const isArticle = pathname.startsWith('/blogs/') && pathname !== '/blogs/';
    if (socialType !== (isArticle ? 'article' : 'website')) throw new Error(`${pathname}: onjuist og:type ${socialType}`);
    const socialImageResponse = await fetch(`${baseUrl}${new URL(socialImage).pathname}`);
    if (socialImageResponse.status !== 200 || !socialImageResponse.headers.get('content-type')?.startsWith('image/')) {
      throw new Error(`${pathname}: social-afbeelding is niet als afbeelding bereikbaar`);
    }
    if (!schemaTypes.includes('WebSite') || !schemaTypes.includes('WebPage')) throw new Error(`${pathname}: WebSite/WebPage-schema ontbreekt`);
    if (pathname !== '/' && !schemaTypes.includes('BreadcrumbList')) throw new Error(`${pathname}: BreadcrumbList ontbreekt`);
    if ((pathname === '/servicegebied/' || pathname === '/veelgestelde-vragen/') !== schemaTypes.includes('FAQPage')) {
      throw new Error(`${pathname}: FAQPage-schema komt niet overeen met zichtbare FAQ-inhoud`);
    }
    const faqSchema = schema['@graph'].find((item) => item['@type'] === 'FAQPage');
    for (const item of faqSchema?.mainEntity ?? []) {
      const question = decodeHtml(item.name);
      const answer = decodeHtml(item.acceptedAnswer?.text ?? '');
      if (!rootText.includes(question) || !rootText.includes(answer)) {
        throw new Error(`${pathname}: FAQ-schema bevat tekst die niet exact zichtbaar is: ${question}`);
      }
    }
    const articleSchema = schema['@graph'].find((item) => item['@type'] === 'BlogPosting');
    if (isArticle) {
      if (!articleSchema?.headline || !articleSchema?.image?.length || !articleSchema?.datePublished || !articleSchema?.author?.length) {
        throw new Error(`${pathname}: BlogPosting-schema is onvolledig`);
      }
      const articleHeading = decodeHtml(match(rootHtml, /<h1\b[^>]*>(.*?)<\/h1>/s, 'artikelkop', pathname));
      if (articleHeading !== expectedH1 || articleSchema.headline !== articleHeading || !decodeHtml(title).startsWith(articleHeading)) {
        throw new Error(`${pathname}: artikelkop, title en BlogPosting komen niet overeen`);
      }
      if (pathname === '/blogs/hoe-slijp-je-een-mes/') {
        const serviceSection = match(rootHtml, /<section id="wanneer-uitbesteden"[^>]*>(.*?)<\/section>/s, 'uitbesteden-sectie', pathname);
        if (!serviceSection.includes('href="/horeca/"')) throw new Error(`${pathname}: horecalink in uitbesteden-sectie ontbreekt`);
      }
    } else if (articleSchema) {
      throw new Error(`${pathname}: onverwacht BlogPosting-schema`);
    }
    if (schemaTypes.some((type) => type === 'LocalBusiness' || type === 'Organization')) throw new Error(`${pathname}: onbevestigd bedrijfsschema gevonden`);
    for (const expression of forbiddenClaims) {
      if (expression.test(rootText)) throw new Error(`${pathname}: onbevestigde of te absolute claim gevonden: ${expression}`);
    }

    results.push({ pathname, title, description, canonical, rootHtml });
  }

  const unique = (values) => new Set(values).size === values.length;
  if (!unique(results.map((result) => result.title))) throw new Error('Titles zijn niet uniek');
  if (!unique(results.map((result) => result.description))) throw new Error('Descriptions zijn niet uniek');
  if (!unique(results.map((result) => result.canonical))) throw new Error('Canonicals zijn niet uniek');

  const internalHrefs = new Set(
    results.flatMap(({ rootHtml }) => [...rootHtml.matchAll(/href="(\/[^"#?]*)/g)].map((result) => result[1])),
  );
  for (const [pathname, indexable] of routes) {
    if (indexable && pathname !== '/' && !internalHrefs.has(pathname)) {
      throw new Error(`${pathname}: geen crawlbare interne link gevonden`);
    }
  }

  const englishResults = await Promise.all(englishPaths.map(async (pathname, index) => {
    const [dutchPath, indexable, dutchHeading] = routes[index];
    const response = await fetch(`${baseUrl}${pathname}`);
    const html = await response.text();
    const dutchHtml = results[index].rootHtml;
    if (response.status !== 200 || !html.includes('<html lang="en">')) {
      throw new Error(`${pathname}: Engelse pagina is niet statisch beschikbaar`);
    }

    const h1 = decodeHtml(match(html, /<h1\b[^>]*>(.*?)<\/h1>/s, 'Engelse H1', pathname));
    const title = match(html, /<title>(.*?)<\/title>/s, 'title', pathname);
    const description = match(html, /<meta name="description" content="(.*?)"/s, 'description', pathname);
    if (h1 === dutchHeading || title === results[index].title || description === results[index].description) {
      throw new Error(`${pathname}: Nederlandse kop of metadata gevonden`);
    }
    if (!html.includes(`<link rel="canonical" href="https://slijpmaat.nl${pathname}"`) ||
        !html.includes(`<meta name="robots" content="${indexable ? 'index,follow' : 'noindex,follow'}"`)) {
      throw new Error(`${pathname}: onjuiste canonical of robots-tag`);
    }
    if (!html.includes(`hreflang="nl" href="https://slijpmaat.nl${dutchPath}"`) ||
        !html.includes(`hreflang="en" href="https://slijpmaat.nl${pathname}"`) ||
        !html.includes(`hreflang="x-default" href="https://slijpmaat.nl${dutchPath}"`)) {
      throw new Error(`${pathname}: onjuiste taalalternatieven`);
    }
    const dutchResponse = await fetch(`${baseUrl}${dutchPath}`);
    if (!(await dutchResponse.text()).includes(`hreflang="en" href="https://slijpmaat.nl${pathname}"`) ||
        !dutchHtml.includes(`href="${pathname}"`) || !html.includes(`href="${dutchPath}"`)) {
      throw new Error(`${pathname}: taalpaden zijn niet wederkerig`);
    }
    const schema = JSON.parse(match(html, /<script id="route-jsonld" type="application\/ld\+json">(.*?)<\/script>/s, 'JSON-LD', pathname));
    const webPage = schema['@graph'].find((item) => item['@type'] === 'WebPage');
    if (webPage?.inLanguage !== 'en') throw new Error(`${pathname}: Engelse schema-taal ontbreekt`);
    const article = schema['@graph'].find((item) => item['@type'] === 'BlogPosting');
    if (article && (article.headline !== h1 || article.inLanguage !== 'en')) {
      throw new Error(`${pathname}: Engelse artikelkop of schema-taal wijkt af`);
    }
    const faq = schema['@graph'].find((item) => item['@type'] === 'FAQPage');
    const text = decodeHtml(match(html, /<div id="root">([\s\S]*)<\/div>\s*<\/body>/s, 'statische rootinhoud', pathname));
    for (const { name, acceptedAnswer } of faq?.mainEntity ?? []) {
      if (!text.includes(decodeHtml(name)) || !text.includes(decodeHtml(acceptedAnswer.text))) {
        throw new Error(`${pathname}: tekst uit Engelstalig FAQ-schema ontbreekt: ${name}`);
      }
    }
    return { pathname, title, description, rootHtml: html };
  }));
  // A valid URL can still land on the wrong content if the fragment has disappeared.
  const pages = new Map([...results, ...englishResults].map(({ pathname, rootHtml }) => [pathname, rootHtml]));
  const media = new Set();
  for (const [pathname, html] of pages) {
    const main = match(html, /<main\b[^>]*>(.*?)<\/main>/s, 'hoofdinhoud', pathname);
    for (const [, value] of html.matchAll(/\s(?:src|srcset|poster|href)="(\/assets\/[^"]+)"/gi)) {
      for (const candidate of value.split(',')) {
        const file = candidate.trim().split(/\s/)[0];
        if (file.startsWith('/assets/')) media.add(file);
      }
    }
    if (/<video\b(?![^>]*\bpreload="none")[^>]*>/i.test(main)) {
      throw new Error(`${pathname}: video kan al tijdens het laden van de pagina downloaden`);
    }
    if (main.includes('id="klantreviews"') && (main.match(/class="review-marquee"/g) ?? []).length !== 1) {
      throw new Error(`${pathname}: reviews ontbreken of worden dubbel opgebouwd`);
    }
    const horeca = pathname.match(/^\/(?:horeca|en\/restaurants)\/(?:([^/]+)\/)?$/);
    if (horeca) {
      const ruler = match(main, /<section id="horeca-prijzen"[^>]*>(.*?)<\/section>/s, 'horecameetlat', pathname);
      if (!ruler.includes('type="range"') || !ruler.includes('href="#zakelijk-formulier"') || !main.includes('id="zakelijk-formulier"')) {
        throw new Error(`${pathname}: meetlat of koppeling naar het offerteformulier ontbreekt`);
      }
      if (horeca[1] && !main.includes(`data-landing-path="${pathname}"`)) {
        throw new Error(`${pathname}: onjuiste herkomstpagina voor de offerte`);
      }
    }
    for (const [, href] of main.matchAll(/<a\b[^>]*\shref="([^"]*#[^"]+)"/g)) {
      const target = new URL(href, baseUrl + pathname);
      if (target.origin !== baseUrl) continue;
      if (!pages.get(target.pathname)?.includes(`id="${decodeURIComponent(target.hash.slice(1))}"`)) {
        throw new Error(`${pathname}: doel van interne link ${href} ontbreekt`);
      }
    }
  }
  await Promise.all([...media].map(file => access(`dist${file}`)));
  const englishHorecaResponse = await fetch(`${baseUrl}/en/restaurants/`);
  const englishHorecaHtml = await englishHorecaResponse.text();
  for (const pathname of englishPaths.filter((path) => /^\/en\/restaurants\/[^/]+\/$/.test(path))) {
    if (!englishHorecaHtml.includes(`href="${pathname}"`)) throw new Error(`${pathname}: ontbreekt in het Engelse locatieoverzicht`);
  }
  if (!unique([...results, ...englishResults].map(({ title }) => title)) ||
      !unique([...results, ...englishResults].map(({ description }) => description))) {
    throw new Error('Meertalige titles of descriptions zijn niet uniek');
  }

  const robotsResponse = await fetch(`${baseUrl}/robots.txt`);
  const robotsText = await robotsResponse.text();
  if (robotsResponse.status !== 200 || !robotsText.includes('Sitemap: https://slijpmaat.nl/sitemap.xml')) throw new Error('robots.txt is niet correct bereikbaar');

  const sitemapResponse = await fetch(`${baseUrl}/sitemap.xml`);
  const sitemap = await sitemapResponse.text();
  if (sitemapResponse.status !== 200) throw new Error('sitemap.xml is niet bereikbaar');
  const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((result) => result[1]);
  const expectedUrls = [
    ...routes.filter(([, indexable]) => indexable).map(([pathname]) => pathname),
    ...englishPaths.filter((_, index) => routes[index][1]),
  ].map((pathname) => `https://slijpmaat.nl${pathname}`);
  if (JSON.stringify(sitemapUrls) !== JSON.stringify(expectedUrls)) throw new Error('Sitemap bevat niet exact de indexeerbare canonieke routes');

  const redirects = await readFile(new URL('../dist/_redirects', import.meta.url), 'utf8');
  for (const pathname of ['/zakelijk', '/zakelijk/']) {
    const response = await fetch(`${baseUrl}${pathname}`, { redirect: 'manual' });
    if (response.status !== 301 || response.headers.get('location') !== '/horeca/') throw new Error(`${pathname}: permanente redirect naar /horeca/ ontbreekt`);
    if (internalHrefs.has(pathname)) throw new Error(`${pathname}: verouderde horecalink gevonden`);
  }
  for (const slug of ['keukenmessen-slijpen', 'japanse-messen-slijpen', 'chips-herstellen', 'wat-slijpen-we']) {
    for (const suffix of ['', '/']) {
      const pathname = `/diensten/${slug}${suffix}`;
      if (!redirects.split(/\r?\n/).includes(`${pathname} /particulier/ 301`)) throw new Error(`${pathname}: permanente redirect ontbreekt`);
      const response = await fetch(`${baseUrl}${pathname}`, { redirect: 'manual' });
      if (response.status !== 301 || response.headers.get('location') !== '/particulier/') throw new Error(`${pathname}: onjuiste HTTP-redirect`);
    }
  }
  if (!redirects.split(/\r?\n/).includes('/contact /#home-contact 301')) {
    throw new Error('Permanente redirect van /contact naar /#home-contact ontbreekt');
  }
  if (!redirects.split(/\r?\n/).includes('/contact/ /#home-contact 301')) {
    throw new Error('Permanente redirect van /contact/ naar /#home-contact ontbreekt');
  }

  const missingResponse = await fetch(`${baseUrl}/dit-pad-bestaat-niet-9f3c`);
  const missingHtml = await missingResponse.text();
  if (missingResponse.status !== 404) throw new Error(`Onbekend pad geeft HTTP ${missingResponse.status} in plaats van 404`);
  if (!missingHtml.includes('<meta name="robots" content="noindex,follow"')) throw new Error('404-pagina mist noindex');
  if (!missingHtml.includes('Pagina niet gevonden')) throw new Error('404-pagina mist zichtbare foutmelding');

  const missingEnglishResponse = await fetch(`${baseUrl}/en/missing-page-9f3c`);
  const missingEnglishHtml = await missingEnglishResponse.text();
  if (missingEnglishResponse.status !== 404 || !missingEnglishHtml.includes('<html lang="en">') ||
      !missingEnglishHtml.includes('Page not found') || !missingEnglishHtml.includes('<meta name="robots" content="noindex,follow"')) {
    throw new Error('Engelse 404-pagina heeft een onjuiste status, taal of robots-tag');
  }
  console.log(`SEO-verificatie geslaagd: ${routes.length + englishPaths.length} routes, ${expectedUrls.length} sitemap-URL's, robots.txt, taalalternatieven en HTTP 404/noindex.`);
} finally {
  server.close();
  await once(server, 'close');
}
