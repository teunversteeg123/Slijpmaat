import { useTranslation } from '../context/language';
import { useState, useEffect, useMemo, type FC } from 'react';
import type { PageId } from '../types';
import { ResultatenSlider } from '../components/ResultatenSlider';
import { TrustBar } from '../components/TrustBar';
import { UIcon } from '../components/ui/UIcon';
import { getRouteByPage } from '../seo';

interface BlogHoeSlijpJeEenMesPageProps {
  onNavigate: (page: PageId) => void;
}

interface NavSection {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  keywords: string[];
}

const getSections = (t: (nl: string, en: string) => string): NavSection[] => [
  {
    id: 'inleiding',
    title: t("Hoe slijp je een mes met een wetsteen?", "How do you sharpen a knife on a whetstone?"),
    shortTitle: t("Korte antwoord", "Short answer"),
    category: t("Basis", "Basics"),
    keywords: [t('messen slijpen met wetsteen', 'sharpening knives on a whetstone'), t('inleiding', 'introduction'), t('basis', 'basics'), t('snede', 'edge'), t('braam', 'burr'), t('korte antwoord', 'short answer')],
  },
  {
    id: 'diagnose',
    title: t("Wanneer is je mes toe aan een slijpbeurt?", "When does your knife need sharpening?"),
    shortTitle: t("Diagnose & tests", "Diagnosis and tests"),
    category: t("Diagnose", "Diagnosis"),
    keywords: [t('tomatentest', 'tomato test'), t('papiertest', 'paper test'), t('bot mes', 'blunt knife'), t('scherpte testen', 'sharpness tests'), t('diagnose', 'diagnosis'), t('wanneer slijpen', 'when to sharpen')],
  },
  {
    id: 'benodigdheden',
    title: t("Wat heb je nodig om zelf te slijpen?", "What do you need to sharpen a knife?"),
    shortTitle: t("Benodigdheden", "Equipment"),
    category: t("Voorbereiding", "Preparation"),
    keywords: [t('Japanse slijpsteen', 'Japanese whetstone'), t('wetsteen', 'sharpening stone'), t('korrel 1000', '1,000 grit'), t('theedoek', 'tea towel'), t('materiaal', 'materials'), t('spullen', 'tools')],
  },
  {
    id: 'japanse-slijpsteen-weken',
    title: t("Moet je een wetsteen eerst in water leggen?", "Do you need to soak a whetstone before use?"),
    shortTitle: t("De steen natmaken", "Wetting the stone"),
    category: t("Kennis", "Whetstone basics"),
    keywords: [t('weken', 'soaking'), 'splash and go', 'water', t('wetsteen', 'sharpening stone'), 'Shapton', t('holle Japanse slijpsteen', 'dished whetstone')],
  },
  {
    id: 'slijphoek',
    title: t("Welke slijphoek moet je gebruiken?", "What sharpening angle should you use?"),
    shortTitle: t("Slijphoek & stifttruc", "Angle and marker trick"),
    category: t("Techniek", "Technique"),
    keywords: [t('slijphoek', 'sharpening angle'), t('graden', 'degrees'), t('15 graden', '15 degrees'), t('20 graden', '20 degrees'), t('stifttruc', 'marker trick'), t('geometrie', 'geometry')],
  },
  {
    id: 'stappenplan',
    title: t("Het 7-stappenplan: van hiel tot punt", "Seven steps from heel to tip"),
    shortTitle: t("Het 7-stappenplan", "The seven steps"),
    category: t("Stappen", "Steps"),
    keywords: [
      t('stappenplan', 'instructions'), t('stap voor stap', 'step by step'),
      ...[1, 2, 3, 4, 5, 6, 7].map((step) => t(`stap ${step}`, `step ${step}`)),
      t('braam', 'burr'), t('ontbramen', 'deburring'),
    ],
  },
  {
    id: 'fouten',
    title: t("De 5 meest gemaakte fouten", "The five most common mistakes"),
    shortTitle: t("5 veelgemaakte fouten", "Five common mistakes"),
    category: t("Valkuilen", "Pitfalls"),
    keywords: [t('fouten', 'mistakes'), t('valkuilen', 'pitfalls'), t('druk zetten', 'applying pressure'), t('hoek veranderen', 'changing the angle'), t('braam missen', 'missing the burr')],
  },
  {
    id: 'aanzetten-vs-slijpen',
    title: t("Kun je een mes slijpen met een aanzetstaal?", "Can you sharpen a knife with a honing steel?"),
    shortTitle: t("Aanzetstaal vs slijpen", "Honing steel vs sharpening"),
    category: t("Onderscheid", "Comparison"),
    keywords: [t('aanzetstaal', 'honing rod'), t('staal richten', 'realigning the edge'), t('wetsteen', 'whetstone'), t('verschil', 'difference'), t('slijpen', 'sharpening')],
  },
  {
    id: 'wanneer-uitbesteden',
    title: t("Wanneer kun je beter professioneel laten slijpen?", "When should you have knives professionally sharpened?"),
    shortTitle: t("Professioneel laten doen", "Professional sharpening"),
    category: t("Advies", "Advice"),
    keywords: [t('uitbesteden', 'professional service'), 'chips', t('happen', 'notches'), t('punt gebroken', 'broken tip'), t('kostbaar mes', 'valuable knife'), t('vakman', 'specialist')],
  },
  {
    id: 'onderhoud',
    title: t("Hoe houd je een keukenmes langer scherp?", "How can you keep a kitchen knife sharp for longer?"),
    shortTitle: t("Onderhoud & tips", "Care and tips"),
    category: t("Nazorg", "Aftercare"),
    keywords: [t('snijplank', 'chopping board'), t('vaatwasser', 'dishwasher'), t('onderhoud', 'maintenance'), t('bewaren', 'storage'), t('scherp houden', 'keeping a knife sharp')],
  },
];

export const BlogHoeSlijpJeEenMesPage: FC<BlogHoeSlijpJeEenMesPageProps> = ({ onNavigate }) => {
  const { t, paths, language } = useTranslation();
  const article = getRouteByPage('blog-hoe-slijp-je-een-mes', language);
  const sections = useMemo(() => getSections(t), [t]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSectionId, setActiveSectionId] = useState<string>('inleiding');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Filter sections based on search query
  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return sections;
    return sections.filter(
      (sec) =>
        sec.title.toLowerCase().includes(q) ||
        sec.category.toLowerCase().includes(q) ||
        sec.shortTitle.toLowerCase().includes(q) ||
        sec.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [searchQuery, sections]);

  // Scrollspy: update active section as user scrolls
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 180;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && el.offsetTop <= scrollY) {
          setActiveSectionId(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    if (window.scrollY > 0) handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setActiveSectionId(id);
    setMobileMenuOpen(false);
    // Measure after the mobile contents panel has collapsed.
    window.requestAnimationFrame(() => {
      const section = document.getElementById(id);
      if (!section) return;
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      section.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'start' });
    });
  };

  return (
    <article className="min-h-screen bg-white text-[#244A30] font-sans">
      {/* 1. KRUIMELPAD */}
      <nav aria-label={t("Kruimelpad", "Breadcrumb")} className="border-b border-[#E8EFE8] bg-white px-4 py-3 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center gap-2 text-xs font-semibold text-[#3B7F4B] sm:text-sm">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="transition hover:text-[#203728] cursor-pointer"
          >
            Home
          </button>
          <span aria-hidden="true" className="text-[#A9C89E]">/</span>
          <button
            type="button"
            onClick={() => onNavigate('blogs')}
            className="transition hover:text-[#203728] cursor-pointer"
          >
            {t("Blogs", "Blog")}
          </button>
          <span aria-hidden="true" className="text-[#A9C89E]">/</span>
          <span className="truncate text-[#244A30] font-bold" aria-current="page">
            {article.label}
          </span>
        </div>
      </nav>

      {/* 2. ARTIKEL INTRODUCTIE & HEADER (WITTE ACHTERGROND, GROENE TYPOGRAFIE, GEEN FOTO) */}
      <header className="border-b border-[#E8EFE8] bg-white px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-12 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <button
            type="button"
            onClick={() => onNavigate('blogs')}
            className="group mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#3B7F4B] transition hover:text-[#203728] cursor-pointer sm:text-sm"
          >
            <UIcon name="arrow-left" className="text-sm transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            {t("Terug naar alle blogs", "Back to all articles")}
          </button>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3B7F4B] sm:text-sm">
              <UIcon name="calendar" className="text-xs text-[#3B7F4B]" aria-hidden="true" />
              {t("15 oktober 2026", "15 October 2026")}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3B7F4B] sm:text-sm">
              <UIcon name="clock-three" className="text-xs text-[#3B7F4B]" aria-hidden="true" />
              {t("7 min leestijd", "7 min read")}
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl font-heading text-3xl font-black leading-[1.08] tracking-tight text-[#244A30] sm:text-4xl lg:text-5xl">
            {article.label}
          </h1>

          {/* Auteursblok Teun & Mike */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8EFE8] pt-5">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8EFE8] text-base font-bold text-[#3B7F4B]">
                S
              </div>
              <div>
                <p className="text-sm font-bold text-[#244A30] sm:text-base">
                  {t("Door Teun en Mike van Slijpmaat", "By Teun and Mike from Slijpmaat")}
                </p>
                <p className="text-xs text-[#3B7F4B]/80 font-medium">
                  {t("Messenslijpers uit Utrecht · Bijgewerkt op 31 december 2026", "Knife sharpeners in Utrecht · Updated 31 December 2026")}
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EFE8] px-3 py-1 text-xs font-bold text-[#3B7F4B]">
              <UIcon name="check" className="text-xs text-[#3B7F4B]" aria-hidden="true" />
              <span>{t("Tips uit de werkplaats", "Tips from the workshop")}</span>
            </div>
          </div>
        </div>
      </header>

      {/* SNEL BALK TRUSTBAR VOOR EXTRA VERTROUWEN */}
      <div className="border-b border-[#E8EFE8] bg-white">
        <div className="mx-auto max-w-7xl">
          <TrustBar
            compact
            showRating
            items={[
              { icon: <UIcon name="clock-three" className="text-lg text-[#3B7F4B] shrink-0" aria-hidden="true" />, text: t("Vaak binnen 24 tot 48 uur weer retour", "Often back within 24 to 48 hours") },
              { icon: <UIcon name="marker" className="text-lg text-[#3B7F4B] shrink-0" aria-hidden="true" />, text: t("Gratis ophalen & bezorgen in Utrecht vanaf €35", "Free collection and delivery in Utrecht from €35") },
            ]}
          />
        </div>
      </div>

      {/* 3. MOBIELE ZOEK- EN SNELNAVIGATIE BALK (VOOR SMARTPHONES EN TABLETS) */}
      <div className="sticky top-0 z-30 border-b border-[#d9e1d7] bg-white/95 px-4 py-3 shadow-xs backdrop-blur-md lg:hidden">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex flex-1 items-center justify-between rounded-xl border border-[#d9e1d7] bg-[#F7F4EC] px-3.5 py-2 text-xs font-bold text-[#244A30]"
            aria-expanded={mobileMenuOpen}
          >
            <div className="flex items-center gap-2 truncate">
              <UIcon name="list" className="text-sm text-[#3B7F4B] shrink-0" aria-hidden="true" />
              <span className="truncate">
                {sections.find((s) => s.id === activeSectionId)?.shortTitle || t("Inhoud & snel naar onderwerp", "Contents and quick links")}
              </span>
            </div>
            <UIcon
              name={mobileMenuOpen ? 'angle-small-up' : 'angle-small-down'}
              className="text-base text-[#3B7F4B] shrink-0"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('particulieren')}
            className="shrink-0 rounded-xl bg-[#3B7F4B] px-3 py-2 text-xs font-bold text-white shadow-xs"
          >
            {t("Laten slijpen", "Get knives sharpened")}
          </button>
        </div>

        {/* UITKLAPBARE MOBIELE ZOEK- EN KEUZE-INDEX */}
        {mobileMenuOpen && (
          <div className="mt-2 max-h-[65vh] overflow-y-auto rounded-2xl border border-[#d9e1d7] bg-white p-3 shadow-xl">
            <div className="relative mb-2.5">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("Zoek in dit artikel...", "Search this article…")}
                className="w-full rounded-xl border border-[#d9e1d7] bg-[#FAFAF8] py-2 pl-9 pr-8 text-xs text-[#244A30] placeholder:text-[#3B7F4B]/60 focus:border-[#3B7F4B] focus:outline-none"
              />
              <UIcon name="search" className="absolute left-3 top-2.5 text-xs text-[#3B7F4B]" aria-hidden="true" />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-2 text-xs font-bold text-[#3B7F4B] hover:text-[#203728]"
                  aria-label={t("Zoekopdracht wissen", "Clear search")}
                >
                  <UIcon name="cross-small" className="text-base" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="space-y-1">
              {filteredSections.map((sec, idx) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollToSection(sec.id)}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition ${
                    activeSectionId === sec.id
                      ? 'bg-[#E8EFE8] font-bold text-[#244A30]'
                      : 'text-[#244A30] hover:bg-[#FAFAF8]'
                  }`}
                >
                  <span className="truncate">
                    <span className="mr-1.5 font-mono text-[#3B7F4B] font-bold">{idx + 1}.</span>
                    {sec.title}
                  </span>
                  <UIcon name="angle-small-right" className="text-xs text-[#3B7F4B] shrink-0" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 4. HOOFDCONTAINER: RECHTSTREEKS AAN HET BEGIN DE ZOEKBANK & INHOUDSOPGAVE (NIET-STICKY OP DESKTOP) */}
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        
        {/* DESKTOP ZOEKBANK & INHOUDSOPGAVE AAN HET BEGIN (SCROLLT GEWOON MEE, BLIJFT NIET STAAN) */}
        <section aria-label={t("Inhoudsopgave en zoekbank", "Contents and article search")} className="hidden lg:block mb-12 rounded-3xl border border-[#d9e1d7] bg-[#FAFAF8] p-7 shadow-xs">
          <div className="flex items-center justify-between gap-6 border-b border-[#d9e1d7]/70 pb-5">
            <div>
              <h2 className="font-heading text-xl font-black text-[#244A30]">
                {t("Inhoudsopgave: spring direct naar een onderdeel", "Contents: jump to a section")}
              </h2>
              <p className="mt-0.5 text-xs text-[#3B7F4B]/80 font-medium">
                {t("Typ een zoekterm of klik op een hoofdstuk om er direct naartoe te scrollen.", "Enter a search term or select a section to jump to it.")}
              </p>
            </div>

            {/* ZOEKVELD OP DESKTOP */}
            <div className="relative w-80 shrink-0">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("Zoek onderwerp of trefwoord...", "Search for a topic or keyword…")}
                className="w-full rounded-xl border border-[#d9e1d7] bg-white py-2.5 pl-9 pr-8 text-xs text-[#244A30] placeholder:text-[#3B7F4B]/60 transition focus:border-[#3B7F4B] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#3B7F4B]"
              />
              <UIcon name="search" className="absolute left-3 top-3 text-xs text-[#3B7F4B]" aria-hidden="true" />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-2.5 text-xs text-[#3B7F4B] hover:text-[#203728] cursor-pointer"
                  aria-label={t("Wissen", "Clear")}
                >
                  <UIcon name="cross-small" className="text-base" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* 2-KOLOMS RASTER MET KLIKBARE HOOFDSTUKKEN */}
          <nav aria-label={t("Hoofdstukken in dit artikel", "In this article")} className="mt-5 grid grid-cols-2 gap-2.5">
            {filteredSections.length === 0 ? (
              <p className="col-span-2 py-4 text-center text-xs text-[#3B7F4B]/70 italic">
                {t("Geen onderdelen gevonden voor “", "No sections found for “")}{searchQuery}{t("”.", "”.")}
              </p>
            ) : (
              filteredSections.map((sec, idx) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollToSection(sec.id)}
                  className="group flex items-center justify-between rounded-xl border border-[#d9e1d7]/60 bg-white px-4 py-3 text-left text-xs transition hover:border-[#3B7F4B] hover:bg-[#E8EFE8]/50 shadow-2xs cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E8EFE8] font-mono text-[10px] font-bold text-[#3B7F4B] group-hover:bg-[#3B7F4B] group-hover:text-white transition-colors">
                      {idx + 1}
                    </span>
                    <span className="truncate font-semibold text-[#244A30] group-hover:text-[#203728]">
                      {sec.title}
                    </span>
                  </div>
                  <UIcon name="angle-small-right" className="text-xs text-[#3B7F4B] shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </button>
              ))
            )}
          </nav>
        </section>

        {/* VOLLEDIGE ARTIKELTEKST (WITTE ACHTERGROND, GROENE TYPOGRAFIE) */}
        <main className="min-w-0">

            {/* SECTIE 1: INLEIDING & KORTE ANTWOORD */}
            <section id="inleiding" className="scroll-mt-24 pb-12 border-b border-[#E8EFE8]">
              <h2 className="font-heading text-2xl sm:text-3xl font-black text-[#244A30]">
                {t("Hoe slijp je een keukenmes met een wetsteen?", "How do you sharpen a kitchen knife on a whetstone?")}
              </h2>

              <p className="mt-4 text-base sm:text-lg font-medium leading-relaxed text-[#244A30]">
                {t("Met een wetsteen, ook wel slijpsteen genoemd, haal je een dun laagje staal van de snede. Bij een dubbelzijdig geslepen keukenmes volg je aan elke kant de bestaande slijphoek. Werk van de hiel tot de punt. Zodra er over de hele lengte een klein opstaand randje staal ontstaat, de braam, wissel je van kant. Werk de braam aan het eind weg met lichte halen.", "A whetstone, also called a sharpening stone, removes a thin layer of steel from the edge. For a double-bevel kitchen knife, follow the existing angle on each side. Work from heel to tip. Once a small lip of steel called a burr forms along the entire edge, switch sides. Finish with light strokes to remove the burr.")}
              </p>

              <p className="mt-4 text-base leading-relaxed text-[#244A30]">
                {t("Snijdt je mes nog best goed, maar glijdt het soms over een tomatenvel? Bekijk eerst ", "Does your knife still cut well but sometimes slip on tomato skin? Find out ")}<a href="#aanzetten-vs-slijpen" className="font-semibold text-[#3B7F4B] underline underline-offset-4">{t("wanneer een aanzetstaal volstaat en wanneer je een slijpsteen nodig hebt", "when to use a honing steel and when to reach for a whetstone")}</a>.
              </p>

              <figure className="mt-7 overflow-hidden rounded-3xl border border-[#d9e1d7] bg-[#FAFAF8] shadow-sm">
                <img
                  src="/assets/blog/mes-slijpen-detail-pexels-airam-dato-on.jpg"
                  alt={t("Een kok slijpt een keukenmes met de hand op een Japanse slijpsteen", "A cook sharpens a kitchen knife by hand on a Japanese whetstone")}
                  className="h-64 w-full object-cover object-[center_72%] sm:h-96"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="px-4 py-3 text-xs leading-relaxed text-[#244A30]/75 sm:px-5 sm:text-sm">
                  {t("Handmatig slijpen geeft controle over de hoek, druk en materiaalafname langs de volledige snede.", "Sharpening by hand lets you control the angle, pressure and amount of steel removed along the whole edge.")}{' '}
                  <a href="https://www.pexels.com/photo/person-sharpening-a-knife-9424944/" target="_blank" rel="noopener noreferrer" className="underline decoration-[#3B7F4B]/35 underline-offset-2 hover:text-[#3B7F4B]">
                    {t("Foto: Airam Dato-on via Pexels", "Photo: Airam Dato-on via Pexels")}
                  </a>
                </figcaption>
              </figure>

              {/* AFBAKENING KADER / BULLET WIDGET */}
              <div className="mt-6 rounded-2xl border border-[#3B7F4B]/25 bg-[#F7F4EC] p-5 text-sm leading-relaxed text-[#244A30]">
                <div className="flex items-center gap-2 font-bold text-[#3B7F4B]">
                  <UIcon name="exclamation" className="text-base text-[#3B7F4B]" aria-hidden="true" />
                  <span>{t("Voor welke messen is deze uitleg bedoeld?", "Which knives this guide covers")}</span>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-[#244A30]/90">
                  {t("Dit stappenplan is bedoeld voor stalen keukenmessen met een gladde, symmetrische snede, zoals veel koksmessen, santoku’s en gyuto’s. Voor kartelmessen, keramische messen en Japanse messen met een enkelzijdige of asymmetrische snede heb je een andere aanpak nodig.", "These steps are for steel kitchen knives with a smooth, symmetrical double bevel, including many chef’s knives, santoku and gyuto. Serrated knives, ceramic knives and Japanese knives with a single or asymmetrical bevel need a different approach.")}
                </p>
              </div>
            </section>

            {/* SECTIE 2: DIAGNOSE - WANNEER IS JE MES TOE AAN EEN SLIJPBEURT */}
            <section id="diagnose" className="scroll-mt-24 py-12 border-b border-[#E8EFE8]">
              <h2 className="font-heading text-2xl sm:text-3xl font-black text-[#244A30]">
                {t("Wanneer is je mes toe aan een slijpbeurt?", "When does your knife need sharpening?")}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#244A30]">
                {t("Een bot mes herken je meestal vanzelf tijdens het koken. De tomaat wordt eerder geplet dan doorgesneden, een uitje glijdt onder de snede vandaan of je merkt dat je ineens flink kracht moet zetten. Dat is niet alleen zonde van je ingrediënten: door harder te drukken verlies je controle over het lemmet, waardoor de kans op uitschieten fors toeneemt. Een scherp mes is daarom vele malen veiliger in de keuken dan een bot mes.", "You’ll usually notice a blunt knife while cooking. It squashes a tomato, lets an onion slide away or makes you push harder than you used to. Pushing harder makes the blade harder to control and more likely to slip. A sharp knife is safer to use.")}
              </p>

              <p className="mt-4 text-base font-bold text-[#244A30]">
                {t("Twijfel je over de huidige scherpte? Doe een van deze twee betrouwbare praktijktests:", "Unsure how sharp your knife is? Try one of these two practical tests:")}
              </p>

              {/* BULLET WIDGET: DE TWEE TESTS */}
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#d9e1d7] bg-[#FAFAF8] p-5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E8EFE8] text-[#3B7F4B]">
                      <UIcon name="check" className="text-sm font-bold" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-base font-bold text-[#244A30]">
                      {t("1. De tomatentest", "1. The tomato test")}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#244A30]/85">
                    {t("Leg het mes zonder neerwaartse druk op de gladde schil van een rijpe tomaat en trek het rustig naar je toe. Een scherp mes bijt direct in de schil zonder het vruchtvlees in te drukken.", "With no downward pressure, rest the edge on the smooth skin of a ripe tomato and draw it towards you gently. A sharp knife bites into the skin without crushing the flesh.")}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#d9e1d7] bg-[#FAFAF8] p-5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E8EFE8] text-[#3B7F4B]">
                      <UIcon name="check" className="text-sm font-bold" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-base font-bold text-[#244A30]">
                      {t("2. De papiertest", "2. The paper test")}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#244A30]/85">
                    {t("Houd een vel los printpapier verticaal vast en snijd er van boven naar beneden doorheen. Blijft het mes haken of scheurt het papier? Dan zitten er bramen of botte plekken in de snede.", "Hold a sheet of printer paper upright and slice through from the top. If the blade catches or tears the paper, the edge may have a burr or a blunt spot.")}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-xs sm:text-sm italic text-[#3B7F4B]/80">
                {t("Tip van Teun & Mike: Kijk naar hoe het mes in de praktijk snijdt, niet puur naar de kalender. De staalhardheid, je snijplank en je gebruik bepalen het slijpritme.", "Tip from Teun & Mike: pay attention to how the knife cuts. Steel hardness, your chopping board and how you use the knife all affect when it needs sharpening.")}
              </p>
              <a href={paths['blog-mes-scherpte-testen']} className="mt-4 inline-block font-semibold text-[#3B7F4B] underline underline-offset-4">
                {t('Lees hoe je test of je keukenmes scherp is', 'Read how to tell if your kitchen knife is sharp')}
              </a>
            </section>

            {/* SECTIE 3: WAT HEB JE NODIG */}
            <section id="benodigdheden" className="scroll-mt-24 py-12 border-b border-[#E8EFE8]">
              <h2 className="font-heading text-2xl sm:text-3xl font-black text-[#244A30]">
                {t("Wat heb je nodig om zelf een mes te slijpen?", "What do you need to sharpen a knife?")}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#244A30]">
                {t("Voor een bot maar onbeschadigd keukenmes heb je geen kostbare machines of ingewikkelde opstelling nodig. Met een degelijke ambachtelijke basis kun je thuis uitstekend aan de slag:", "If a kitchen knife is blunt and undamaged, you can sharpen it at home with a few basic tools:")}
              </p>

              {/* BULLET WIDGET VOOR BENODIGDHEDEN */}
              <div className="mt-6 rounded-2xl border border-[#d9e1d7] bg-[#FAFAF8] p-6">
                <h3 className="font-heading text-base font-bold text-[#244A30] mb-4">
                  {t("De basisuitrusting op een rij:", "What you’ll need:")}
                </h3>
                <ul className="space-y-3">
                  {[
                    { title: t("Vlakke Japanse slijpsteen, korrel 1000", "A flat Japanese whetstone, 1,000 grit"), desc: t("Het ideale startpunt voor normaal periodiek onderhoud en het herstellen van de basischerpte.", "A good starting point for regular maintenance and restoring a working edge.") },
                    { title: t("Water", "Water"), desc: t("Koelt de snede continu en voert losgekomen metaal- en steendeeltjes direct af.", "It cools the edge and carries away loose metal and stone particles.") },
                    { title: t("Houder voor de Japanse slijpsteen of vochtige theedoek", "A whetstone holder or damp tea towel"), desc: t("Cruciaal voor de veiligheid: de Japanse slijpsteen mag tijdens het slijpen absoluut niet wegglijden.", "A stable base keeps your whetstone from sliding while you sharpen.") },
                    { title: t("Schone zachte droogdoek", "A clean, soft drying cloth"), desc: t("Om het lemmet tussendoor droog te vegen en de controle op braamvorming te vergemakkelijken.", "Use it to dry the blade and make it easier to check for a burr.") },
                    { title: t("Optioneel: fijnere Japanse slijpsteen (korrel 3000-5000)", "Optional: a finer Japanese whetstone (3,000–5,000 grit)"), desc: t("Voor koks die de snede spiegelglad willen polijsten voor een zijdezachte snede.", "For cooks who want to polish the edge to a smooth finish.") },
                    { title: t("Optioneel: watervaste stift (marker)", "Optional: a permanent marker"), desc: t("Onmisbaar om visueel te controleren of je de juiste hoek raakt over het hele lemmet.", "Use it to check whether the angle is consistent along the blade.") },
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3B7F4B] text-white">
                        <UIcon name="check" className="text-[10px]" aria-hidden="true" />
                      </span>
                      <div className="text-xs sm:text-sm">
                        <strong className="font-bold text-[#244A30]">{item.title}: </strong>
                        <span className="text-[#244A30]/85">{item.desc}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* WAARSCHUWING BIJ SCHADE */}
              <div className="mt-5 rounded-2xl border border-[#E87B5B]/30 bg-[#FCEEE8] p-5 text-xs sm:text-sm text-[#244A30]">
                <strong className="block font-bold text-[#C95E3E] mb-1">
                  {t("Let op bij zichtbare happen of chips in de snede:", "Take care with chips or notches in the edge:")}
                </strong>
                {t("Bij een beschadigde snede of afgebroken punt hangt de aanpak af van de schade. Met een grove steen haal je snel veel staal weg en verander je de vorm van je mes. Laat het bij twijfel eerst beoordelen.", "How you repair a chipped edge or broken tip depends on the damage. A coarse stone removes steel quickly and can change the blade’s shape. If you’re unsure, get the knife assessed first.")}
              </div>
            </section>

            {/* SECTIE 4: MOET EEN JAPANSE SLIJPSTEEN ALTIJD WEKEN */}
            <section id="japanse-slijpsteen-weken" className="scroll-mt-24 py-12 border-b border-[#E8EFE8]">
              <h2 className="font-heading text-2xl sm:text-3xl font-black text-[#244A30]">
                {t("Moet je een wetsteen eerst in water leggen?", "Do you need to soak a whetstone before use?")}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#244A30]">
                {t("Dat hangt af van de steen. Sommige waterstenen moet je eerst weken. Bij een ", "It depends on the stone. Some water stones need soaking. With a ")}<em>splash-and-go</em>{t("-steen maak je voor een gewone slijpbeurt alleen het oppervlak nat.", " stone, you normally just wet the surface before sharpening.")}
              </p>

              <p className="mt-3 text-base leading-relaxed text-[#244A30]">
                {t("In onze werkplaats gebruiken we Shapton Pro. Voor het eerste gebruik adviseert ", "We use Shapton Pro stones in our workshop. For the very first use, ")}<a href="https://shapton.co.jp/en/faq/" className="font-semibold text-[#3B7F4B] underline underline-offset-4">Shapton</a>{t(" om de steen vijf tot zes minuten in water te leggen. Daarna kun je direct met wat water op de steen beginnen.", " recommends soaking the stone for five to six minutes. After that, a splash of water is enough.")}
              </p>

              <p className="mt-3 text-base leading-relaxed text-[#244A30]">
                {t("Gebruik je een andere steen? Kijk op de verpakking of bij de fabrikant of je hem mag weken en hoelang.", "Using a different stone? Check the packaging or the maker’s instructions to see whether to soak it and for how long.")}
              </p>

              <figure className="mt-7 overflow-hidden rounded-3xl border border-[#d9e1d7] bg-[#FAFAF8] shadow-sm">
                <img
                  src="/assets/blog/mes-slijpen-water-wetsteen-pexels-airam-dato-on.jpg"
                  alt={t("Water wordt op een Japanse slijpsteen gegoten tijdens het handmatig slijpen van een keukenmes", "Water is poured onto a Japanese whetstone while sharpening a kitchen knife by hand")}
                  className="h-56 w-full object-cover object-center sm:h-80"
                  loading="lazy"
                />
                <figcaption className="px-4 py-3 text-xs leading-relaxed text-[#244A30]/75 sm:px-5 sm:text-sm">
                  {t("Met wat water spoel je tijdens het slijpen losse staaldeeltjes van de steen.", "Water helps rinse loose steel particles off the stone as you sharpen.")}{' '}
                  <a href="https://www.pexels.com/photo/person-holding-stainless-steel-knife-9424942/" target="_blank" rel="noopener noreferrer" className="underline decoration-[#3B7F4B]/35 underline-offset-2 hover:text-[#3B7F4B]">
                    {t("Foto: Airam Dato-on via Pexels", "Photo: Airam Dato-on via Pexels")}
                  </a>
                </figcaption>
              </figure>

              {/* BULLET WIDGET: VLAKHOUDEN VAN DE JAPANSE SLIJPSTEEN */}
              <div className="mt-5 rounded-2xl border border-[#d9e1d7] bg-[#FAFAF8] p-5">
                <div className="flex items-center gap-2 font-bold text-[#244A30]">
                  <UIcon name="interrogation" className="text-sm text-[#3B7F4B]" aria-hidden="true" />
                  <span>{t("Zo houd je de slijpsteen vlak", "How to keep your whetstone flat")}</span>
                </div>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#244A30]/85">
                  {t("Gebruik je vooral het midden van de steen? Dan kan daar een kuiltje ontstaan. Op een holle steen is het lastiger om de slijphoek vast te houden. Controleer daarom regelmatig of de steen nog vlak is en gebruik zo nodig een afvlakplaat.", "If you mostly use the centre of the stone, it can wear into a hollow. That makes it harder to keep the angle steady. Check the stone regularly and use a flattening plate if needed.")}
                </p>
              </div>
            </section>

            {/* SECTIE 5: WELKE SLIJPHOEK GEBRUIKEN */}
            <section id="slijphoek" ref={(node) => { if (node) node.dataset.navigationReady = 'true'; }} className="scroll-mt-24 py-12 border-b border-[#E8EFE8]">
              <h2 className="font-heading text-2xl sm:text-3xl font-black text-[#244A30]">
                {t("Welke slijphoek moet je aanhouden?", "What sharpening angle should you use?")}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#244A30]">
                {t("Kijk eerst welke hoek de fabrikant voor jouw model opgeeft. De voorbeelden hieronder gelden voor messen die aan beide kanten onder dezelfde hoek zijn geslepen.", "Check the maker’s recommended angle for your model first. The examples below apply to knives ground at the same angle on both sides.")}
              </p>

              {/* BULLET WIDGET RICHTLIJNEN */}
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-[#d9e1d7] bg-[#FAFAF8] p-4 text-xs sm:text-sm">
                  <span className="font-bold text-[#3B7F4B]">{t("Japanse messen:", "Japanese knives:")}</span>
                  <p className="mt-1 text-[#244A30]/85">
                    {t("Bij ", "At ")}<strong>{t("15 graden per kant", "15 degrees per side")}</strong>{t(" is de totale hoek 30°. Bekijk de ", " the total angle is 30°. See ")}<a href={paths['blog-japanse-messen'] + '#japanse-slijphoek'} className="font-semibold underline underline-offset-4">{t("slijphoeken van Tojiro en Shun", "the sharpening angles for Tojiro and Shun")}</a>.
                  </p>
                </div>
                <div className="rounded-xl border border-[#d9e1d7] bg-[#FAFAF8] p-4 text-xs sm:text-sm">
                  <span className="font-bold text-[#3B7F4B]">{t("Europese & Duitse messen:", "European and German knives:")}</span>
                  <p className="mt-1 text-[#244A30]/85">
                    {t("Bij ", "At ")}<strong>{t("18 tot 20 graden per kant", "18 to 20 degrees per side")}</strong>{t(" kom je uit op 36 tot 40° in totaal. Ook bij Europese messen verschilt de hoek per model.", " the total angle is 36 to 40°. European knives also vary by model.")}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-base leading-relaxed text-[#244A30]">
                {t("Houd de hoek tijdens de hele haal ", "Keep the angle ")}<em>{t("constant", "steady")}</em>{t(". Beweegt de rug van het mes steeds op en neer, dan kun je het slijpvlak onbedoeld afronden. Met de stifttruc hieronder zie je waar de steen het mes raakt.", " throughout the stroke. If the spine moves up and down, you can round the bevel unintentionally. The marker trick below shows you where the stone touches the blade.")}
              </p>

              {/* DE STIFTTRUC WIDGET */}
              <div className="mt-6 rounded-2xl border-2 border-[#3B7F4B]/30 bg-[#F7F4EC] p-6">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#3B7F4B] text-white">
                    <UIcon name="document" className="text-sm font-bold" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-bold text-[#244A30]">
                      {t("Controleer je slijphoek met de stifttruc", "Check your angle with the marker trick")}
                    </h3>
                    <p className="text-xs text-[#3B7F4B]">{t("De beproefde methode uit onze eigen werkplaats", "A method we use in our workshop")}</p>
                  </div>
                </div>

                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#244A30]">
                  {t("Kleur het smalle slijpvlak langs de snede met een watervaste stift. Maak één lichte haal over de steen en kijk waar de inkt verdwijnt.", "Colour the narrow bevel along the edge with a permanent marker. Make one light pass over the stone and see where the ink comes off.")}
                </p>

                <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                  <div className="rounded-xl bg-white p-3 text-xs text-[#244A30] border border-[#d9e1d7]">
                    <strong className="block text-[#C95E3E] font-bold">{t("Inkt bovenaan weg?", "Ink gone at the top?")}</strong>
                    {t("Je houdt het mes te vlak. Til de rug een fractie op.", "The blade is too flat. Lift the spine slightly.")}
                  </div>
                  <div className="rounded-xl bg-white p-3 text-xs text-[#244A30] border border-[#d9e1d7]">
                    <strong className="block text-[#C95E3E] font-bold">{t("Alleen uiterste rand weg?", "Ink gone only at the cutting edge?")}</strong>
                    {t("Je houdt het mes te steil. Laat de rug iets zakken.", "The blade is too steep. Lower the spine slightly.")}
                  </div>
                  <div className="rounded-xl bg-[#E8EFE8] p-3 text-xs text-[#244A30] border border-[#3B7F4B]/30">
                    <strong className="block text-[#3B7F4B] font-bold">{t("Overal gelijk weg?", "Ink removed evenly?")}</strong>
                    {t("Perfecte hoek! Je volgt de exacte snede.", "That’s the angle. You’re following the existing bevel.")}
                  </div>
                </div>
              </div>
            </section>

            {/* SECTIE 6: HET 7-STAPPENPLAN */}
            <section id="stappenplan" className="scroll-mt-24 py-12 border-b border-[#E8EFE8]">
              <h2 className="font-heading text-2xl sm:text-3xl font-black text-[#244A30]">
                {t("Het stappenplan: een mes slijpen in 7 stappen", "How to sharpen a knife in seven steps")}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#244A30]">
                {t("Neem rustig de tijd. Handmatig slijpen is een beheerst ambacht; haastige bewegingen zorgen voor uitschieters en een onregelmatige snede.", "Take your time. Sharpening by hand takes a steady motion. Rushing makes slips and an uneven edge more likely.")}
              </p>

              <div className="mt-8 space-y-8">
                {[
                  {
                    step: '01',
                    title: t("Zet de wetsteen stevig neer", "Set up your whetstone"),
                    prose:
                      t("Maak de steen nat volgens de aanwijzingen van de fabrikant. Leg hem op een stroeve houder of een vochtige theedoek. Controleer of hij op een prettige werkhoogte ligt en niet verschuift.", "Wet or soak the stone according to the maker’s instructions. Set it in a non-slip holder or on a damp tea towel. Make sure the stone is at a comfortable height and stays put as you work."),
                    bullet: t("Stabiele ondergrond, constante waterfilm op het oppervlak.", "Stable base, even film of water on the surface."),
                  },
                  {
                    step: '02',
                    title: t("De slijphoek opzoeken en fixeren", "Find and hold the sharpening angle"),
                    prose:
                      t("Zet de hiel van het mes op de steen. Kantel het lemmet tot het slijpvlak op de steen rust. Controleer dit eventueel met de stifttruc. Houd je pols stil en beweeg vanuit je armen en schouders.", "Set the heel of the knife on the whetstone. Tilt the blade until the bevel sits flat against the surface. Use the marker trick to check if needed. Keep your wrist steady and move smoothly from your arms and shoulders."),
                    bullet: t("Pols vergrendelen, beweging vanuit de elleboog en schouders.", "Keep your wrist steady and move from the elbows and shoulders."),
                  },
                  {
                    step: '03',
                    title: t("Beheerst slijpen van hiel naar punt", "Sharpen steadily from heel to tip"),
                    prose:
                      t("Beweeg het lemmet gecontroleerd over de Japanse slijpsteen. Zorg dat de hiel, het rechte middenstuk en de gebogen punt allemaal gelijkmatig behandeld worden. Bij de punt van het mes til je je handvat een fractie mee op, zodat ook de kromming van het lemmet dezelfde slijphoek behoudt.", "Move the blade over the stone with control. Sharpen the heel, straight middle and curved tip evenly. Lift the handle a little as you get to the tip to maintain the angle along the curve."),
                    bullet: t("Lichte gelijkmatige druk, handvat licht optillen bij de ronding van de punt.", "Use light, even pressure and lift the handle slightly at the curve."),
                  },
                  {
                    step: '04',
                    title: t("Braamvorming controleren over de hele lengte", "Check for a burr along the entire edge"),
                    prose:
                      t("Blijf deze zijde slijpen totdat je aan de tegenoverliggende kant over de volledige lengte van de snede een microscopisch opstaand randje metaal voelt: de braam. Voel altijd voorzichtig dwars van de snede af met je vingertop, nooit in de lengterichting van het mes! Pas wanneer de braam overal voelbaar is, heeft het staal de apex bereikt.", "Keep sharpening this side until you can feel a tiny lip of metal, called a burr, along the entire edge on the opposite side. Check it carefully with your fingertip, moving across and away from the edge. Avoid running your finger along the blade. A burr along the whole edge means you’ve reached the apex."),
                    bullet: t("Controleer hiel, midden én punt; dwars op de snede voelen.", "Check the heel, middle and tip, and feel across the edge."),
                  },
                  {
                    step: '05',
                    title: t("Draai het mes om en herhaal aan de andere zijde", "Turn the knife over and repeat on the other side"),
                    prose:
                      t("Draai je mes om en slijp de andere kant onder dezelfde hoek. Controleer of de braam over de hele lengte naar de eerste kant is omgeslagen. Het aantal halen dat je daarvoor nodig hebt, kan per kant verschillen.", "Turn the knife over and sharpen the other side at the same angle. Check that the burr has moved to the first side along the entire edge. You may need a different number of strokes on each side."),
                    bullet: t("Symmetrische materiaalafname aan beide kanten van de snede.", "Remove steel evenly on both sides of the edge."),
                  },
                  {
                    step: '06',
                    title: t("Verfijnen en de braam verwijderen (ontbramen)", "Refine the edge and remove the burr"),
                    prose:
                      t("Verminder de druk en wissel na elke lichte haal van kant om de braam te verwijderen. Je kunt de snede daarna verder afwerken op een fijnere steen of een leren strop.", "Reduce the pressure and alternate sides with each light stroke to remove the burr. You can then finish the edge on a finer stone or a leather strop."),
                    bullet: t("Vederlichte afwerkhalingen, eventueel afwerken op leer.", "Finish with feather-light passes and use leather if you have it."),
                  },
                  {
                    step: '07',
                    title: t("Mes grondig reinigen en scherpte testen", "Clean the knife and check its sharpness"),
                    prose:
                      t("Spoel de slijpresten en metaaldeeltjes af en droog het lemmet direct met een schone theedoek. Controleer met de tomaten- of papiertest of het mes over de hele snede soepel snijdt.", "Rinse off the slurry and metal particles and dry the blade immediately with a clean tea towel. Use the tomato or paper test to check for a clean cut along the full edge."),
                    bullet: t("Grondig drogen, direct testen, vlijmscherp resultaat.", "Dry thoroughly and test the edge straight away."),
                  },
                ].map((s) => (
                  <div key={s.step} className="border-l-2 border-[#3B7F4B]/30 pl-5 sm:pl-7">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#3B7F4B]">
                      <span>{t("Stap ", "Step ")}{s.step}</span>
                    </div>
                    <h3 className="mt-1 font-heading text-lg sm:text-xl font-bold text-[#244A30]">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-[#244A30]">
                      {s.prose}
                    </p>

                    {/* BULLET WIDGET PER STAP */}
                    <div className="mt-3 inline-flex items-center gap-2 rounded-xl bg-[#F7F4EC] px-3.5 py-1.5 text-xs font-semibold text-[#244A30] border border-[#d9e1d7]">
                      <UIcon name="check" className="text-xs text-[#3B7F4B] shrink-0" aria-hidden="true" />
                      <span>{s.bullet}</span>
                    </div>
                  </div>
                ))}
              </div>

              <figure className="mt-9 overflow-hidden rounded-3xl border border-[#d9e1d7] bg-[#FAFAF8] shadow-sm">
                <img
                  src="/assets/blog/scherp-mes-tomatentest-pexels-rdne.webp"
                  alt={t("Een scherp keukenmes snijdt door een rode tomaat op een houten snijplank", "A sharp kitchen knife cuts through a red tomato on a wooden chopping board")}
                  className="h-56 w-full object-cover object-center sm:h-80"
                  loading="lazy"
                />
                <figcaption className="px-4 py-3 text-xs leading-relaxed text-[#244A30]/75 sm:px-5 sm:text-sm">
                  {t("Een gelijkmatig geslepen mes snijdt zonder veel druk door de schil van een rijpe tomaat.", "An evenly sharpened knife cuts through ripe tomato skin with little pressure.")}{' '}
                  <a href="https://www.pexels.com/photo/chef-cutting-tomato-on-cutting-board-10432691/" target="_blank" rel="noopener noreferrer" className="underline decoration-[#3B7F4B]/35 underline-offset-2 hover:text-[#3B7F4B]">
                    {t("Foto: RDNE Stock project via Pexels", "Photo: RDNE Stock project via Pexels")}
                  </a>
                </figcaption>
              </figure>
            </section>

            {/* SECTIE 7: DE 5 MEEST GEMAAKTE FOUTEN */}
            <section id="fouten" className="scroll-mt-24 py-12 border-b border-[#E8EFE8]">
              <h2 className="font-heading text-2xl sm:text-3xl font-black text-[#244A30]">
                {t("De vijf fouten die we het vaakst tegenkomen", "The five mistakes we see most often")}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#244A30]">
                {t("Wanneer klanten ons vragen waarom hun eigen slijppoging niet het gewenste scheermesresultaat opleverde, ligt de oorzaak vrijwel altijd bij een van deze vijf veelgemaakte vergissingen:", "When customers ask why sharpening at home didn’t give them the edge they hoped for, it usually comes down to one of these five mistakes:")}
              </p>

              {/* BULLET WIDGET: 5 FOUTEN MET UITLEG */}
              <div className="mt-6 space-y-3.5">
                {[
                  {
                    num: '1',
                    fout: t("Steeds van slijphoek veranderen tijdens de beweging", "Changing the sharpening angle during the stroke"),
                    uitleg: t("Als je handvat tijdens de haal omhoog en omlaag beweegt, ontstaat een bolle (convexe) stompe snede in plaats van een vlijmscherpe facetlijn. Beweeg rustiger en fixeer je pols.", "If the handle moves up and down as you sharpen, you round the bevel and lose sharpness. Slow down and keep your wrist steady."),
                  },
                  {
                    num: '2',
                    fout: t("Veel te veel spierkracht zetten op het lemmet", "Pressing too hard on the blade"),
                    uitleg: t("Met te veel druk kun je de snede ombuigen of je steen beschadigen. Houd de druk licht en gelijkmatig.", "Heavy pressure can bend the edge or damage the stone. Use light, even pressure."),
                  },
                  {
                    num: '3',
                    fout: t("Alleen maar halen tellen in plaats van de braam controleren", "Counting passes without checking the burr"),
                    uitleg: t("Zeggen \"ik doe twintig halen per kant\" werkt niet. Het ene mes heeft harder staal dan het andere. Stop pas als je daadwerkelijk een braam voelt over de volledige snede.", "Twenty passes on each side won’t suit every knife. Steels vary in hardness. Work until you can feel a burr along the full edge."),
                  },
                  {
                    num: '4',
                    fout: t("Te snel overstappen naar een te fijne polijststeen", "Moving to a fine polishing stone too soon"),
                    uitleg: t("Controleer eerst of de snede over de hele lengte scherp is op je steen met korrel 1000. Met een fijnere steen kun je de snede daarna verder afwerken.", "Check that the edge is sharp from heel to tip on your 1,000-grit stone before moving to a finer stone to refine it."),
                  },
                  {
                    num: '5',
                    fout: t("De Japanse slijpsteen tussentijds niet afvlakken", "Forgetting to flatten your Japanese whetstone"),
                    uitleg: t("Een hol gesleten Japanse slijpsteen raakt alleen de zijkanten en mist het midden van je mes. Houd je Japanse slijpstenen altijd strak waterpas met een diamantafvlakker.", "A dished stone makes uneven contact with the blade. Keep your stones flat with a diamond flattening plate."),
                  },
                ].map((item) => (
                  <div key={item.num} className="rounded-2xl border border-[#d9e1d7] bg-[#FAFAF8] p-4 sm:p-5 flex items-start gap-3.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#E8EFE8] font-mono text-xs font-bold text-[#3B7F4B]">
                      {item.num}
                    </span>
                    <div className="text-xs sm:text-sm">
                      <strong className="block font-bold text-[#244A30] text-sm sm:text-base mb-0.5">
                        {item.fout}
                      </strong>
                      <span className="text-[#244A30]/85 leading-relaxed">{item.uitleg}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* SECTIE 8: AANZETTEN VS SLIJPEN */}
            <section id="aanzetten-vs-slijpen" className="scroll-mt-24 py-12 border-b border-[#E8EFE8]">
              <h2 className="font-heading text-2xl sm:text-3xl font-black text-[#244A30]">
                {t("Kun je een mes slijpen met een aanzetstaal?", "Can you sharpen a knife with a honing steel?")}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#244A30]">
                {t("Met een glad aanzetstaal kun je een licht omgebogen snede weer richten. Is de snede door gebruik afgesleten? Dan heb je een slijpsteen nodig om weer een scherpe rand te vormen.", "A smooth honing steel can realign a slightly rolled edge. If the edge has worn down through use, a whetstone can restore it.")}
              </p>

              {/* BULLET WIDGET VERGELIJKING */}
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#d9e1d7] bg-[#FAFAF8] p-5">
                  <h3 className="font-heading text-base font-bold text-[#244A30]">
                    {t("Met een klassiek aanzetstaal", "With a traditional honing steel")}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#244A30]/85">
                    {t("Kijk eerst of de maker aanzetten adviseert voor jouw mes. Snijdt het daarna weer soepel door een tomatenvel? Dan kan de slijpbeurt nog even wachten.", "First check whether the maker recommends honing your knife. If it slices easily through tomato skin again afterwards, sharpening can wait.")}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#3B7F4B]/30 bg-[#E8EFE8]/50 p-5">
                  <h3 className="font-heading text-base font-bold text-[#244A30]">
                    {t("Met een wetsteen", "With a whetstone")}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#244A30]">
                    {t("Een wetsteen neemt een dun laagje staal weg. Bij een dubbelzijdig geslepen mes werk je aan beide kanten tot de slijpvlakken weer samenkomen in een scherpe snede.", "A whetstone removes a thin layer of steel. On a double-bevel knife, sharpen both sides until the bevels meet again at a sharp edge.")}
                  </p>
                </div>
              </div>
            </section>

            {/* SECTIE 9: WANNEER PROFESSIONEEL LATEN SLIJPEN */}
            <section id="wanneer-uitbesteden" className="scroll-mt-24 py-12 border-b border-[#E8EFE8]">
              <h2 className="font-heading text-2xl sm:text-3xl font-black text-[#244A30]">
                {t("Wanneer kun je een mes beter laten slijpen?", "When should you have a knife professionally sharpened?")}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#244A30]">
                {t("Een bot keukenmes met een intacte snede kun je vaak prima zelf slijpen. Is de punt afgebroken of twijfel je aan de slijphoek? Dan kijken we graag eerst met je mee.", "You can often sharpen a dull kitchen knife with an intact edge at home. If the tip is broken or you’re unsure of the angle, we’re happy to take a look first.")}
              </p>

              <p className="mt-3 text-base leading-relaxed text-[#244A30]">
                {t("Bekijk ", "See ")}<a href={paths.werkwijze} className="font-bold text-[#3B7F4B] underline decoration-[#3B7F4B]/35 underline-offset-4 hover:text-[#203728]">{t("hoe Slijpmaat je messen met de hand slijpt", "how Slijpmaat sharpens knives by hand")}</a>{t(" of ga direct naar de ", " or go straight to ")}<a href={paths.particulieren + '#calculator'} className="font-bold text-[#3B7F4B] underline decoration-[#3B7F4B]/35 underline-offset-4 hover:text-[#203728]">{t("slijptarieven per mes", "prices and booking")}</a>.
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#244A30]">
                {t("Wil je ", "Need to ")}<a href={paths.horeca} className="font-bold text-[#3B7F4B] underline decoration-[#3B7F4B]/35 underline-offset-4 hover:text-[#203728]">{t("messen laten slijpen voor je restaurant", "get knives sharpened for your restaurant")}</a>{t("? Horeca uit heel Nederland kan messen op afspraak in Utrecht brengen en ophalen.", "? Hospitality businesses from across the Netherlands can drop off and collect knives in Utrecht by appointment.")}
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#244A30]">
                {t("Lees ook ", "Read about ")}<a href={paths['blog-japanse-messen']} className="font-bold text-[#3B7F4B] underline decoration-[#3B7F4B]/35 underline-offset-4 hover:text-[#203728]">{t("hoe je Japanse messen slijpt", "sharpening Japanese knives")}</a>{t(" en wat het staal en de vorm van de snede daarbij uitmaken.", " and how the steel and edge shape affect it.")}
              </p>

              {/* BULLET WIDGET REDENEN */}
              <div className="mt-5 rounded-2xl border border-[#d9e1d7] bg-[#FAFAF8] p-5">
                <ul className="grid gap-2.5 sm:grid-cols-2 text-xs sm:text-sm">
                  {[
                    t("Er zitten chips, deuken of happen in de snede", "There are chips, dents or notches in the edge"),
                    t("De punt van het koksmes is verbogen of afgebroken", "The tip of a chef’s knife is bent or broken"),
                    t("Het lemmet is te dik geworden en moet worden uitgedund", "The blade has become too thick and needs thinning"),
                    t("Je hebt een dierbaar Japans koksmes (VG-10, Aogami, SG2)", "You own a treasured Japanese chef’s knife (VG-10, Aogami, SG2)"),
                    t("Je vindt het lastig om een constante hoek vast te houden", "You struggle to hold a consistent angle"),
                    t("Je hebt geen tijd of zin om Japanse slijpstenen te onderhouden", "You’d rather leave whetstone maintenance to someone else"),
                  ].map((reason, idx) => (
                    <li key={idx} className="flex items-center gap-2.5">
                      <UIcon name="check" className="text-xs text-[#3B7F4B] shrink-0" aria-hidden="true" />
                      <span className="text-[#244A30] font-medium">{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA KADER MET ACTIEKNOPPEN */}
              <div className="mt-6 rounded-2xl bg-[#E8EFE8] p-6 text-center sm:text-left sm:flex sm:items-center sm:justify-between sm:gap-6">
                <div>
                  <h3 className="font-heading text-base sm:text-lg font-bold text-[#244A30]">
                    {t("Je keukenmessen liever laten slijpen?", "Prefer to have your kitchen knives sharpened?")}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#3B7F4B]">
                    {t("Breng je messen op afspraak in Utrecht of ", "Drop off your knives in Utrecht by appointment or ")}<a href={paths['ophalen-bezorgen'] + '#postcodecheck'} className="font-semibold underline underline-offset-4">{t("check of we ze bij je ophalen", "check if we can collect them")}</a>{t(". Meestal heb je ze binnen 24 tot 48 uur weer terug.", ". You’ll usually have them back in 24 to 48 hours.")}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('particulieren')}
                  className="mt-4 sm:mt-0 inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#3B7F4B] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-xs transition hover:bg-[#203728] cursor-pointer"
                >
                  <span>{t("Bekijk tarieven", "See prices")}</span>
                  <UIcon name="arrow-right" className="text-xs" aria-hidden="true" />
                </button>
              </div>
            </section>

            {/* SECTIE 10: ONDERHOUD & 4 GOUDEN REGELS */}
            <section id="onderhoud" className="scroll-mt-24 py-12">
              <h2 className="font-heading text-2xl sm:text-3xl font-black text-[#244A30]">
                {t("Hoe houd je een keukenmes langer scherp?", "How can you keep a kitchen knife sharp for longer?")}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#244A30]">
                {t("Je snijplank, de afwas en de plek waar je je mes bewaart hebben invloed op de snede. Deze vier gewoontes helpen om je mes tussen slijpbeurten scherp te houden.", "Your cutting board, washing up and knife storage all affect the edge. These four habits help keep your knife sharp between sharpenings.")}
              </p>

              {/* BULLET WIDGET 4 GOUDEN REGELS */}
              <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
                {[
                  {
                    rule: t("1. Snijd alleen op hout of zacht kunststof", "1. Cut on wood or soft plastic"),
                    desc: t("Een harde ondergrond zoals glas, marmer of een bord kan de snede beschadigen. Leg een snijplank op je werkblad.", "Hard surfaces such as glass, marble or a plate can damage the edge. Use a chopping board on your worktop."),
                  },
                  {
                    rule: t("2. Was een goed mes altijd met de hand af", "2. Wash a good knife by hand"),
                    desc: t("Nooit in de vaatwasser. De agressieve vaatwaszouten, het schudden tegen ander bestek en de hoge hitte tasten de snede onherstelbaar aan.", "Dishwasher salts, knocks against other cutlery and high heat can damage the edge."),
                  },
                  {
                    rule: t("3. Berg het mes veilig en beschermd op", "3. Store the knife with the edge protected"),
                    desc: t("Niet los in de keukenla waar het tegen ander metaal botst. Gebruik een houten messenblok, een magneetstrip of een stevige lemmetbeschermer.", "Keep it from knocking against other metal in a drawer. Use a wooden knife block, a magnetic strip or a sturdy blade guard."),
                  },
                  {
                    rule: t("4. Schuif gesneden voedsel met de rug", "4. Use the spine to move chopped food"),
                    desc: t("Schuif gesneden kruiden of uien van je plank met de botte bovenkant van het lemmet, nooit met de vlijmscherpe snede.", "Use the blunt spine to scrape chopped herbs or onions off the board and keep the cutting edge out of contact."),
                  },
                ].map((item, idx) => (
                  <div key={idx} className="rounded-2xl border border-[#d9e1d7] bg-[#FAFAF8] p-4 sm:p-5">
                    <h3 className="font-heading text-sm sm:text-base font-bold text-[#3B7F4B]">
                      {item.rule}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#244A30]/85">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>

          </main>
        </div>

      {/* 5. SLIDER MET RESULTATEN (WASLIJN MET ECHTE GESLEPEN MESSEN) */}
      <section className="border-t border-[#E8EFE8] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 text-center">
              <h2 className="font-heading text-2xl sm:text-3xl font-black text-[#244A30]">
              {t("Vers van de Japanse slijpsteen in Utrecht", "Fresh off the Japanese whetstone in Utrecht")}
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-xs sm:text-sm text-[#3B7F4B]/80">
              {t("Bekijk hoe messen er na het handmatig slijpen op Japanse slijpstenen en ontbramen uitzien.", "See what knives look like after sharpening by hand on Japanese whetstones and removing the burr.")}
            </p>
          </div>

          <ResultatenSlider />
        </div>
      </section>

      {/* 6. BOTTOM NAVIGATIE BALK */}
      <footer className="border-t border-[#E8EFE8] bg-[#FAFAF8] px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <button
            type="button"
            onClick={() => onNavigate('blogs')}
            className="inline-flex items-center gap-2 rounded-xl border border-[#d9e1d7] bg-white px-5 py-2.5 text-xs font-bold text-[#244A30] shadow-xs transition hover:bg-[#E8EFE8] cursor-pointer"
          >
            <UIcon name="arrow-left" className="text-xs" aria-hidden="true" />
            {t("Terug naar alle blogs", "Back to all articles")}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('particulieren')}
            className="inline-flex items-center gap-2 rounded-xl bg-[#3B7F4B] px-6 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#203728] cursor-pointer"
          >
            <span>{t("Tarieven bekijken & afspraak maken", "See prices and book a sharpening")}</span>
            <UIcon name="arrow-right" className="text-xs" aria-hidden="true" />
          </button>
        </div>
      </footer>
    </article>
  );
};
