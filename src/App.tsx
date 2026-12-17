import { lazy, Suspense, useState, useEffect, type MouseEvent } from 'react';
import type { Language, PageId } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ChristmasNotice } from './components/christmas-notice';
import { CookieConsentProvider } from './context/CookieConsentContext';
import { LanguageProvider } from './context/language';
import { PageLoadBoundary } from './components/PageLoadBoundary';
import { trackAnalyticsEvent, trackPageView } from './utils/analytics';
import { getLocalHorecaSlug } from './data/local-horeca';

const routePreloads = new Map<PageId | null, () => Promise<unknown>>();

function lazyPage<Component extends React.ComponentType<any>>(page: PageId | null, load: () => Promise<{ default: Component }>) {
  let pending: ReturnType<typeof load> | undefined;
  const preload = () => pending ??= load();
  routePreloads.set(page, preload);
  return lazy(preload);
}

export async function preloadCurrentRoute(pathname: string) {
  const pageId = getRouteByPath(pathname)?.pageId ?? null;
  if (getLocalHorecaSlug(pageId)) {
    await loadLocalHorecaPage();
    return;
  }
  await routePreloads.get(pageId)?.();
}

// Pages
const HomePage = lazyPage('home', () => import('./pages/HomePage').then((module) => ({ default: module.HomePage })));
const ParticulierenPage = lazyPage('particulieren', () => import('./pages/ParticulierenPage').then((module) => ({ default: module.ParticulierenPage })));
const HorecaPage = lazyPage('horeca', () => import('./pages/HorecaPage').then((module) => ({ default: module.HorecaPage })));
const loadLocalHorecaPage = () => import('./pages/local-horeca-page');
const LocalHorecaPage = lazy(loadLocalHorecaPage);
const WerkwijzePage = lazyPage('werkwijze', () => import('./pages/WerkwijzePage').then((module) => ({ default: module.WerkwijzePage })));
const ServicegebiedPage = lazyPage('ophalen-bezorgen', () => import('./pages/ServicegebiedPage').then((module) => ({ default: module.ServicegebiedPage })));
const KennisbankPage = lazyPage('blogs', () => import('./pages/KennisbankPage').then((module) => ({ default: module.KennisbankPage })));
const BlogHoeSlijpJeEenMesPage = lazyPage('blog-hoe-slijp-je-een-mes', () => import('./pages/BlogHoeSlijpJeEenMesPage').then((module) => ({ default: module.BlogHoeSlijpJeEenMesPage })));
const BlogJapanseMessenPage = lazyPage('blog-japanse-messen', () => import('./pages/blog-japanse-messen-page').then((module) => ({ default: module.BlogJapanseMessenPage })));
const BlogMesScherpteTestenPage = lazyPage('blog-mes-scherpte-testen', () => import('./pages/blog-mes-scherpte-testen-page').then((module) => ({ default: module.BlogMesScherpteTestenPage })));
const OverOnsPage = lazyPage('over-ons', () => import('./pages/OverOnsPage').then((module) => ({ default: module.OverOnsPage })));
const FaqPage = lazyPage('faq', () => import('./pages/FaqPage').then((module) => ({ default: module.FaqPage })));
const VoorwaardenPage = lazyPage('algemene-voorwaarden', () => import('./pages/VoorwaardenPage').then((module) => ({ default: module.VoorwaardenPage })));
const PrivacyPage = lazyPage('privacy', () => import('./pages/PrivacyPage').then((module) => ({ default: module.PrivacyPage })));
const NotFoundPage = lazyPage(null, () => import('./pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })));
import { getLanguageAlternates, getLanguageByPath, getNotFoundSeo, getPagePaths, getRouteByPage, getRouteByPath, getSocialImageAlt, getSocialImageUrl, jsonLdString, PAGE_PATHS, SITE_URL } from './seo';

const setMetaContent = (selector: string, attribute: 'name' | 'property', key: string, content: string) => {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
};

const setCanonical = (url: string) => {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.rel = 'canonical';
    document.head.appendChild(element);
  }
  element.href = url;
};

const setLanguageAlternates = (pageId: PageId | null) => {
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((link) => link.remove());
  for (const alternate of getLanguageAlternates(pageId)) {
    const link = document.createElement('link');
    link.rel = 'alternate';
    link.hreflang = alternate.language;
    link.href = `${SITE_URL}${alternate.path}`;
    document.head.appendChild(link);
  }
};

const setStructuredData = (pathname: string) => {
  let element = document.head.querySelector<HTMLScriptElement>('#route-jsonld');
  if (!element) {
    element = document.createElement('script');
    element.id = 'route-jsonld';
    element.type = 'application/ld+json';
    document.head.appendChild(element);
  }
  element.text = jsonLdString(pathname);
};

const scrollToSectionWhenReady = (id: string) => {
  const requestedUrl = window.location.href;
  const isOrderForm = id === 'calculator' || id === 'zakelijk-formulier';
  const waitsForHydration = isOrderForm || id === 'home-contact' || id === 'slijphoek' || id === 'japanse-messen' || id === 'faq';
  const scroll = () => {
    const target = document.getElementById(id);
    if (!target || (waitsForHydration && target.dataset.navigationReady !== 'true')) return false;
    const smoothScroll = window.matchMedia('(min-width: 64rem) and (prefers-reduced-motion: no-preference)').matches;
    target.scrollIntoView({ behavior: isOrderForm || !smoothScroll ? 'instant' : 'smooth', block: 'start' });
    if (isOrderForm) target.focus({ preventScroll: true });
    return true;
  };
  if (scroll()) return;
  // Wait for lazy routes, including client hydration of prerendered form headings.
  const observer = new MutationObserver(() => {
    if (window.location.href !== requestedUrl || scroll()) {
      observer.disconnect();
      window.clearTimeout(timeout);
    }
  });
  const timeout = window.setTimeout(() => observer.disconnect(), 5000);
  observer.observe(document.getElementById('root') ?? document.body, {
    childList: true, subtree: true, attributes: true, attributeFilter: ['data-navigation-ready'],
  });
};

type AppProps = {
  initialPath?: string;
};

const LEGACY_HASH_PAGES: Readonly<Record<string, PageId>> = {
  home: 'home',
  particulieren: 'particulieren',
  horeca: 'horeca',
  'dienst-keukenmessen': 'particulieren',
  'dienst-japanse-messen': 'particulieren',
  'dienst-chips-herstellen': 'particulieren',
  'dienst-wel-niet': 'particulieren',
  werkwijze: 'werkwijze',
  'ophalen-bezorgen': 'ophalen-bezorgen',
  'buiten-utrecht': 'ophalen-bezorgen',
  kennisbank: 'blogs',
  blogs: 'blogs',
  'hoe-slijp-je-een-mes': 'blog-hoe-slijp-je-een-mes',
  'blog-hoe-slijp-je-een-mes': 'blog-hoe-slijp-je-een-mes',
  'over-ons': 'over-ons',
  faq: 'faq',
  'algemene-voorwaarden': 'algemene-voorwaarden',
  privacy: 'privacy',
};

export default function App({ initialPath }: AppProps) {
  const browserPath = typeof window !== 'undefined' ? window.location.pathname : '/';
  const startingPath = initialPath ?? browserPath;
  const [currentPage, setCurrentPage] = useState<PageId | null>(() => getRouteByPath(startingPath)?.pageId ?? null);
  const [language, setLanguage] = useState(() => getLanguageByPath(startingPath));

  useEffect(() => {
    const metadata = currentPage ? getRouteByPage(currentPage, language) : getNotFoundSeo(language);
    const canonicalUrl = `${SITE_URL}${metadata.path}`;

    document.documentElement.lang = language;
    document.title = metadata.title;
    setMetaContent('meta[name="description"]', 'name', 'description', metadata.description);
    setMetaContent('meta[name="robots"]', 'name', 'robots', metadata.index ? 'index,follow' : 'noindex,follow');
    setMetaContent('meta[property="og:title"]', 'property', 'og:title', metadata.title);
    setMetaContent('meta[property="og:description"]', 'property', 'og:description', metadata.description);
    setMetaContent('meta[property="og:type"]', 'property', 'og:type', 'datePublished' in metadata && metadata.datePublished ? 'article' : 'website');
    setMetaContent('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaContent('meta[property="og:locale"]', 'property', 'og:locale', language === 'en' ? 'en_GB' : 'nl_NL');
    setMetaContent('meta[property="og:image"]', 'property', 'og:image', getSocialImageUrl(metadata));
    setMetaContent('meta[property="og:image:alt"]', 'property', 'og:image:alt', getSocialImageAlt(metadata));
    setMetaContent('meta[name="twitter:title"]', 'name', 'twitter:title', metadata.title);
    setMetaContent('meta[name="twitter:description"]', 'name', 'twitter:description', metadata.description);
    setMetaContent('meta[name="twitter:image"]', 'name', 'twitter:image', getSocialImageUrl(metadata));
    setMetaContent('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', getSocialImageAlt(metadata));
    setCanonical(canonicalUrl);
    setLanguageAlternates(currentPage);
    setStructuredData(metadata.path);
    trackPageView(metadata.path, metadata.title);
  }, [currentPage, language]);

  const handleNavigate = (page: PageId, sectionId?: string, nextLanguage: Language = language) => {
    const nextPath = getPagePaths(nextLanguage)[page];
    const nextUrl = sectionId ? `${nextPath}#${sectionId}` : nextPath;
    const fromPath = currentPage ? getPagePaths(language)[currentPage] : window.location.pathname;

    if (fromPath !== nextPath) {
      trackAnalyticsEvent('navigation_click', {
        from_path: fromPath,
        to_path: nextPath,
      });
    }

    setLanguage(nextLanguage);
    setCurrentPage(page);
    if (`${window.location.pathname}${window.location.hash}` !== nextUrl) {
      window.history.pushState(null, '', nextUrl);
    }
    const requestedUrl = window.location.href;
    // Let the mobile menu release its scroll lock before positioning the page.
    window.requestAnimationFrame(() => {
      if (window.location.href !== requestedUrl) return;
      if (sectionId) {
        scrollToSectionWhenReady(sectionId);
        return;
      }

      const smoothScroll = window.matchMedia('(min-width: 64rem) and (prefers-reduced-motion: no-preference)').matches;
      window.scrollTo({ top: 0, left: 0, behavior: smoothScroll ? 'smooth' : 'instant' });
    });
  };

  const handleLanguageChange = (nextLanguage: Language) => {
    handleNavigate(currentPage ?? 'home', window.location.hash.slice(1) || undefined, nextLanguage);
  };

  const handleContentLink = (event: MouseEvent<HTMLElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href]');
    if (!link || link.target || link.hasAttribute('download') || link.origin !== window.location.origin) return;
    if (!link.hash || link.search || link.pathname === window.location.pathname) return;

    const route = getRouteByPath(link.pathname);
    if (!route) return;
    event.preventDefault();
    handleNavigate(route.pageId, link.hash.slice(1), getLanguageByPath(link.pathname));
  };

  // Ondersteun echte paden, browsernavigatie en oude hashlinks.
  useEffect(() => {
    const syncLocation = () => {
      const hash = window.location.hash.replace('#', '');
      let pathname = window.location.pathname;
      const pathLanguage = getLanguageByPath(pathname);
      setLanguage(pathLanguage);
      if (pathname === '/zakelijk' || pathname === '/zakelijk/') {
        pathname = PAGE_PATHS.horeca;
        window.history.replaceState(null, '', `${pathname}${window.location.search}${window.location.hash}`);
      }
      const route = getRouteByPath(pathname);
      if (/^\/diensten\/(keukenmessen-slijpen|japanse-messen-slijpen|chips-herstellen|wat-slijpen-we)\/?$/.test(window.location.pathname)) {
        setCurrentPage('particulieren');
        window.history.replaceState(null, '', PAGE_PATHS.particulieren);
        return;
      }
      if (pathname === '/contact' || pathname === '/contact/' || hash === 'contact' ||
          (hash === 'home-contact' && route?.pageId !== 'home')) {
        setCurrentPage('home');
        window.history.replaceState(null, '', `${getPagePaths(pathLanguage).home}#home-contact`);
        window.requestAnimationFrame(() => scrollToSectionWhenReady('home-contact'));
        return;
      }
      if (pathLanguage === 'nl' && hash === 'prijzen-bestellen') {
        setCurrentPage('particulieren');
        window.history.replaceState(null, '', PAGE_PATHS.particulieren);
        window.setTimeout(() => {
          scrollToSectionWhenReady('calculator');
        }, 60);
        return;
      }
      if (pathLanguage === 'nl' && (hash === 'onze-maten' || hash === 'reviews')) {
        setCurrentPage('over-ons');
        window.history.replaceState(null, '', PAGE_PATHS['over-ons']);
        window.setTimeout(() => {
          scrollToSectionWhenReady('utrechtse-quotes');
        }, 60);
        return;
      }
      const isLocalFaq = hash === 'faq' && (
        route?.pageId === 'particulieren' || route?.pageId === 'horeca' || route?.pageId === 'over-ons'
      );
      const page = pathLanguage === 'nl' && Object.hasOwn(LEGACY_HASH_PAGES, hash) ? LEGACY_HASH_PAGES[hash] : undefined;
      if (page && !isLocalFaq) {
        setCurrentPage(page);
        window.history.replaceState(null, '', PAGE_PATHS[page]);
        return;
      }

      setCurrentPage(route?.pageId ?? null);
      if (route && hash) {
        const requestedUrl = window.location.href;
        window.requestAnimationFrame(() => {
          if (window.location.href === requestedUrl) scrollToSectionWhenReady(hash);
        });
      }
    };

    window.addEventListener('popstate', syncLocation);
    window.addEventListener('hashchange', syncLocation);
    syncLocation();
    return () => {
      window.removeEventListener('popstate', syncLocation);
      window.removeEventListener('hashchange', syncLocation);
    };
  }, []);

  const renderCurrentPage = () => {
    const localHorecaSlug = getLocalHorecaSlug(currentPage);
    if (localHorecaSlug) return <LocalHorecaPage slug={localHorecaSlug} />;

    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'particulieren':
        return <ParticulierenPage />;
      case 'horeca':
        return <HorecaPage />;
      case 'werkwijze':
        return <WerkwijzePage onNavigate={handleNavigate} />;
      case 'ophalen-bezorgen':
        return <ServicegebiedPage />;
      case 'blogs':
        return <KennisbankPage onNavigate={handleNavigate} />;
      case 'blog-hoe-slijp-je-een-mes':
        return <BlogHoeSlijpJeEenMesPage onNavigate={handleNavigate} />;
      case 'blog-japanse-messen':
        return <BlogJapanseMessenPage />;
      case 'blog-mes-scherpte-testen':
        return <BlogMesScherpteTestenPage />;
      case 'over-ons':
        return <OverOnsPage onNavigate={handleNavigate} />;
      case 'faq':
        return <FaqPage onNavigate={handleNavigate} />;
      case 'algemene-voorwaarden':
        return <VoorwaardenPage onNavigate={handleNavigate} />;
      case 'privacy':
        return <PrivacyPage onNavigate={handleNavigate} />;
      default:
        return <NotFoundPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <LanguageProvider language={language}>
      <CookieConsentProvider>
        <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#244A30] antialiased font-sans">
          <Header currentPage={currentPage} onNavigate={handleNavigate} onLanguageChange={handleLanguageChange} />
          <main className="flex-1 focus:outline-none" tabIndex={-1} onClick={handleContentLink}>
            <PageLoadBoundary key={currentPage} language={language}>
              <Suspense fallback={<div role="status" className="min-h-[70svh] px-6 py-20 text-center text-[#3B7F4B]">{language === 'en' ? 'Loading page…' : 'Pagina laden…'}</div>}>
                {renderCurrentPage()}
              </Suspense>
            </PageLoadBoundary>
          </main>
          <Footer onNavigate={handleNavigate} />
          <ChristmasNotice />
        </div>
      </CookieConsentProvider>
    </LanguageProvider>
  );
}
