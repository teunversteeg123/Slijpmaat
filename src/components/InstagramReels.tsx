import { useEffect, useRef, useState } from 'react';
import { useTranslation } from '../context/language';
import { UIcon } from './ui/UIcon';

const reels = ['04', '01', '02', '03'];
const reelDirectory = '/assets/resultaten/reels';
const storyButtonClass = 'pointer-events-auto inline-grid size-11 shrink-0 place-items-center rounded-full text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white';
const storyNavClass = 'pointer-events-auto flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-xl text-white disabled:pointer-events-none disabled:opacity-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white lg:w-1/2';

function reelIndex(track: HTMLDivElement) {
  return Math.max(0, Math.min(reels.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
}

function scrollToReel(track: HTMLDivElement, index: number) {
  const slide = track.children.item(index);
  if (slide instanceof HTMLElement) track.scrollTo({ left: slide.offsetLeft });
}

export function InstagramReels({ copy, skipLink }: {
  copy?: { title: string; description: string };
  skipLink?: { href: string; label: string };
}) {
  const { t } = useTranslation();
  const trackRef = useRef<HTMLDivElement>(null);
  const touchingTrack = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [loadPosters, setLoadPosters] = useState(false);
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.intersectionRatio >= 0.5);
    }, { threshold: 0.5 });
    const posterObserver = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setLoadPosters(true);
      posterObserver.disconnect();
    }, { rootMargin: '800px 0px' });
    observer.observe(track);
    posterObserver.observe(track);
    return () => {
      observer.disconnect();
      posterObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const setTouching = (event: TouchEvent) => { touchingTrack.current = event.touches.length > 0; };
    const events = ['touchstart', 'touchend', 'touchcancel'] as const;
    events.forEach(name => track.addEventListener(name, setTouching, { passive: true }));
    return () => events.forEach(name => track.removeEventListener(name, setTouching));
  }, []);

  useEffect(() => {
    const videos = trackRef.current?.querySelectorAll('video');
    if (!videos) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const activeVideo = videos[activeIndex];
    videos.forEach((video, index) => {
      if (index !== activeIndex || !inView) video.pause();
    });
    if (activeVideo && inView && !motion.matches && !connection?.saveData) {
      void activeVideo.play().catch(() => {});
    }

    const respectMotionPreference = (event: MediaQueryListEvent) => {
      if (event.matches) activeVideo?.pause();
    };
    motion.addEventListener('change', respectMotionPreference);
    return () => motion.removeEventListener('change', respectMotionPreference);
  }, [activeIndex, inView]);

  function updateActiveReel(track: HTMLDivElement) {
    if (!track.clientWidth) return;
    const index = reelIndex(track);
    if (index === activeIndex) return;

    const video = track.querySelectorAll('video')[index];
    if (!video) return;
    setProgress(Number.isFinite(video.duration) ? video.currentTime / video.duration : 0);
    setPlaying(!video.paused);
    setActiveIndex(index);
  }

  function goToReel(index: number) {
    const track = trackRef.current;
    if (track) scrollToReel(track, index);
  }

  function togglePlayback() {
    const video = trackRef.current?.querySelectorAll('video')[activeIndex];
    if (!video) return;

    if (video.paused) void video.play().catch(() => {});
    else video.pause();
  }

  return (
    <section aria-labelledby="instagram-reels-title" className="bg-[#FAFAF8] px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-7 text-center lg:grid lg:grid-cols-2 lg:grid-rows-[1fr_auto_1fr] lg:gap-x-16 lg:gap-y-5 lg:text-left">
        <h2 id="instagram-reels-title" className="font-heading text-3xl font-bold text-[#3B7F4B] sm:text-4xl lg:col-start-1 lg:row-start-1 lg:self-end">
          {copy?.title ?? t('Check je Maat op socials', 'Find Slijpmaat on social media')}
        </h2>

        <p className="hidden max-w-lg text-lg leading-relaxed text-[#657068] lg:col-start-1 lg:row-start-2 lg:block">
          {copy?.description ?? t('Kijk mee over de schouder van je Maat terwijl we je favoriete mes met de hand slijpen. Je ziet de eerste halen over de Japanse slijpsteen en de scherpteproef aan het eind. Volg je Maat voor meer scherpe resultaten uit Utrecht.', 'See how we sharpen your favourite knife by hand, from the first passes on a Japanese whetstone to the final sharpness test. Follow Slijpmaat for more from our Utrecht workshop.')}
        </p>

        <div className="reels-phone mx-auto w-full max-w-[min(78vw,19rem)] lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mr-8 lg:max-w-[min(25rem,46svh)] lg:-translate-x-9 xl:mr-16">
          <div className="relative lg:rounded-[2.5rem] lg:bg-[#292b2e] lg:p-2 lg:shadow-xl lg:ring-1 lg:ring-[#55595e]">
            <span aria-hidden="true" className="pointer-events-none absolute top-5 left-1/2 z-20 hidden h-[18px] w-[65px] -translate-x-1/2 rounded-full bg-[#0b0b0b] lg:block" />
            <span aria-hidden="true" className="absolute top-[22%] -left-[3px] hidden h-11 w-[3px] rounded-l bg-[#55595e] lg:block" />
            <span aria-hidden="true" className="absolute top-[29%] -right-[3px] hidden h-14 w-[3px] rounded-r bg-[#55595e] lg:block" />
            <div className="relative isolate overflow-hidden rounded-2xl text-white lg:rounded-[2rem]">
              <div
                ref={trackRef}
                role="region"
                aria-label={t('Slijpmaat-resultaten', 'Slijpmaat sharpening results')}
                tabIndex={0}
                className="relative flex aspect-[9/16] snap-x snap-mandatory overflow-x-auto overflow-y-hidden [scrollbar-width:none] motion-safe:scroll-smooth bg-[#151515] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white lg:aspect-[9/17]"
                onScroll={(event) => updateActiveReel(event.currentTarget)}
                onKeyDown={(event) => {
                  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                  event.preventDefault();
                  goToReel(activeIndex + (event.key === 'ArrowRight' ? 1 : -1));
                }}
              >
                {reels.map((reel, index) => {
                  const src = `${reelDirectory}/slijpresultaat-${reel}`;
                  return (
                    <div key={reel} className="h-full w-full shrink-0 snap-start snap-always" aria-hidden={index !== activeIndex}>
                      <video
                        aria-label={t(`Slijpresultaat ${index + 1} van ${reels.length}`, `Sharpening result ${index + 1} of ${reels.length}`)}
                      className="pointer-events-none block h-full w-full object-cover object-center"
                        muted
                        playsInline
                        preload="none"
                        poster={loadPosters ? `${src}.webp` : undefined}
                        src={`${src}-stil.mp4`}
                        onTimeUpdate={(event) => {
                          const video = event.currentTarget;
                          if (index === activeIndex && Number.isFinite(video.duration) && video.duration > 0) {
                            setProgress(video.currentTime / video.duration);
                          }
                        }}
                        onPlay={() => { if (index === activeIndex) setPlaying(true); }}
                        onPause={() => { if (index === activeIndex) setPlaying(false); }}
                        onEnded={() => {
                          if (index === activeIndex) {
                            setPlaying(false);
                            if (!touchingTrack.current) goToReel(index + 1);
                          }
                        }}
                      />
                    </div>
                  );
                })}
              </div>

              <div className="pointer-events-none absolute inset-x-0 top-0 z-10 bg-linear-to-b from-black/75 to-transparent px-3 pt-3 pb-6 lg:pt-9">
                <div aria-hidden="true" className="flex gap-1">
                  {reels.map((reel, index) => (
                    <span key={reel} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/45">
                      <span className="block h-full origin-left rounded-full bg-white" style={{ transform: `scaleX(${index < activeIndex ? 1 : index === activeIndex ? progress : 0})` }} />
                    </span>
                  ))}
                </div>
                <div className="mt-1 flex items-center gap-2 text-left">
                  <img src="/favicon.png" alt="" width="32" height="32" className="size-8 rounded-full bg-[#3B7F4B]" />
                  <span className="mr-auto text-sm font-bold">{t('Resultaten ✨', 'Results ✨')}</span>
                  <button type="button" aria-label={playing ? t('Pauzeer video', 'Pause video') : t('Speel video af', 'Play video')} onClick={togglePlayback} className={storyButtonClass}>
                    <UIcon name={playing ? 'pause' : 'play'} />
                  </button>
                  <a href={skipLink?.href ?? '#home-prijzen'} aria-label={skipLink?.label ?? t('Verder naar de prijzen', 'Skip to prices')} className={storyButtonClass}>
                    <UIcon name="cross-small" className="text-2xl" />
                  </a>
                </div>
              </div>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-linear-to-t from-black/65 to-transparent p-2 lg:inset-y-24 lg:items-stretch lg:bg-none">
                <button type="button" aria-label={t('Vorige video', 'Previous video')} disabled={activeIndex === 0} onClick={() => goToReel(activeIndex - 1)} className={`${storyNavClass} lg:justify-start`}>
                  <span className="grid size-9 place-items-center rounded-full bg-black/55"><UIcon name="angle-left" /></span>
                </button>
                <span aria-hidden="true" className="text-xs font-semibold lg:hidden">{t('Veeg naar links of rechts', 'Swipe left or right')}</span>
                <button type="button" aria-label={t('Volgende video', 'Next video')} disabled={activeIndex === reels.length - 1} onClick={() => goToReel(activeIndex + 1)} className={`${storyNavClass} lg:justify-end`}>
                  <span className="grid size-9 place-items-center rounded-full bg-black/55"><UIcon name="angle-right" /></span>
                </button>
              </div>
              <p className="sr-only" aria-live="polite">{t(`Video ${activeIndex + 1} van ${reels.length}`, `Video ${activeIndex + 1} of ${reels.length}`)}</p>
            </div>
          </div>
        </div>

        <nav aria-label={t('Slijpmaat op sociale media', 'Slijpmaat on social media')} className="flex items-start justify-center gap-6 lg:col-start-1 lg:row-start-3 lg:self-start lg:justify-self-start lg:gap-9">
          {[
            { name: 'Instagram', href: 'https://www.instagram.com/slijpmaat.nl/', color: 'bg-[radial-gradient(circle_at_22%_105%,#ffdc80_4%,#ff7a25_26%,#f52253_48%,#c219a6_69%,#6445df_96%)]',
              icon: (<svg aria-hidden="true" viewBox="0 0 24 24" className="size-[70%]" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="1" y="1" width="22" height="22" rx="6.5" />
              <circle cx="12" cy="12" r="5.1" />
              <circle cx="18.5" cy="5.5" r="1.4" fill="currentColor" stroke="none" />
            </svg>) },
            { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61589739536849', color: 'bg-[#0866ff]',
              icon: <UIcon name="facebook" brand className="text-2xl lg:text-4xl" aria-hidden="true" /> },
            { name: 'TikTok', href: 'https://www.tiktok.com/@slijpmaat', color: 'bg-black',
              icon: <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[70%]">
                <path fill="currentColor" style={{filter:'drop-shadow(-.7px -.6px #25f4ee) drop-shadow(.7px .6px #fe2c55)'}} d="M13 2h3.5a5.5 5.5 0 0 0 5.5 5.5V11a9 9 0 0 1-5.5-1.88V16a6.5 6.5 0 1 1-6.5-6.5h.8v3.6a3 3 0 1 0 2.2 2.9Z"/>
              </svg> },
          ].map(({name, href, color, icon}) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer"
              className="group flex flex-col items-center gap-2 rounded-xl font-heading text-sm font-bold text-[#244A30] focus-visible:outline-2 focus-visible:outline-offset-4 lg:text-base">
              <span className={color + ' grid size-12 place-items-center rounded-[25%] text-white group-hover:shadow-md motion-safe:transition motion-safe:group-hover:scale-105 lg:size-16'}>
                {icon}
              </span>
              {name}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
