import { useEffect, useRef, useState } from 'react';
import { useTranslation } from '../context/language';

interface HeroVideoProps {
  ariaLabel: string;
  className?: string;
  src: string;
  mobileSrc: string;
}

export const HeroVideo = ({ ariaLabel, className = '', src, mobileSrc }: HeroVideoProps) => {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const allowAutoplay = () => !motion.matches && !connection?.saveData;
    const stopForPreference = () => { if (!allowAutoplay()) setPaused(true); };
    motion.addEventListener('change', stopForPreference);
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting && allowAutoplay()) setShouldLoad(true);
    });
    if (containerRef.current) observer.observe(containerRef.current);
    return () => { observer.disconnect(); motion.removeEventListener('change', stopForPreference); };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (visible && shouldLoad && !paused) void video.play().catch(() => setPlaying(false));
    else video.pause();
  }, [visible, shouldLoad, paused]);

  return (
    <div ref={containerRef} className={`relative h-full w-full bg-[#203728] ${className}`}>
      <video
        ref={videoRef}
        className={`relative h-full w-full object-cover ${isReady ? 'opacity-100' : 'opacity-0'}`}
        muted
        loop
        playsInline
        preload="none"
        aria-label={ariaLabel}
        onCanPlay={() => setIsReady(true)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        {shouldLoad && <>
          <source src={mobileSrc} media="(max-width: 767px)" type="video/mp4" />
          <source src={src} type="video/mp4" />
        </>}
      </video>
      <button type="button" aria-label={playing ? t('Pauzeer video', 'Pause video') : t('Speel video af', 'Play video')} onClick={() => { setShouldLoad(true); setPaused(playing); if (!playing && shouldLoad) void videoRef.current?.play().catch(() => setPlaying(false)); }} className="absolute bottom-3 right-3 min-h-11 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#203728] shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
        {playing ? t('Pauzeer', 'Pause') : t('Speel video', 'Play video')}
      </button>
    </div>
  );
};
