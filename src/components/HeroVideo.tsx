import { useEffect, useRef, useState } from 'react';
import { useTranslation } from '../context/language';
import { useVideoAutoplay } from './use-video-autoplay';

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
  const autoplay = useVideoAutoplay();
  const [visible, setVisible] = useState(false);
  const [manual, setManual] = useState<boolean | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.intersectionRatio >= 0.1);
    }, { threshold: 0.1 });
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const update = () => {
      if (visible && !document.hidden && (manual ?? autoplay)) void video.play().catch(() => setPlaying(false));
      else video.pause();
    };
    update();
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, [visible, autoplay, manual]);

  return (
    <div ref={containerRef} className={`relative h-full w-full bg-[#203728] ${className}`}>
      {import.meta.env.SSR && <link rel="preload" as="image" type="image/avif" href="/assets/web/koksmes.avif" fetchPriority="high" />}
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
        <source src={mobileSrc} media="(max-width: 767px)" type="video/mp4" />
        <source src={src} type="video/mp4" />
      </video>
      <button type="button" aria-label={playing ? t('Pauzeer video', 'Pause video') : t('Speel video af', 'Play video')} onClick={() => {
        setManual(!playing);
        if (!playing) void videoRef.current?.play().catch(() => setPlaying(false));
      }} className="absolute bottom-3 right-3 min-h-11 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#203728] shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
        {playing ? t('Pauzeer', 'Pause') : t('Speel video', 'Play video')}
      </button>
    </div>
  );
};
