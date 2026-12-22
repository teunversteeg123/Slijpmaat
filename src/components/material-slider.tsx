import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { useTranslation } from '../context/language';
import { useMaterials } from './materials';

export function MaterialSlider() {
  const { t } = useTranslation();
  const materials = useMaterials();
  const count = materials.length;
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const dragged = useRef(false);
  const opener = useRef<HTMLButtonElement | null>(null);
  const detailTitle = useRef<HTMLHeadingElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [returning, setReturning] = useState(false);
  const detail = selected === null ? null : materials[selected];
  const [position, setPosition] = useState(1);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(preference.matches);
    update();
    preference.addEventListener('change', update);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= 0.25), { threshold: 0.25 });
    if (track.current) observer.observe(track.current);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    if (!visible || paused || hovering || reduced) return;
    const timer = window.setInterval(() => setPosition(index => (index + 1) % count), 4500);
    return () => window.clearInterval(timer);
  }, [visible, paused, hovering, reduced, count]);

  useEffect(() => {
    const stage = track.current;
    if (!stage) return;
    const behavior = reduced ? 'instant' : 'smooth';
    if (selected === null) {
      if (!opener.current) return;
      opener.current?.focus({ preventScroll: true });
      opener.current = null;
      if (stage.getBoundingClientRect().top < 110) {
        stage.scrollIntoView({ block: 'center', behavior });
      }
      return;
    }
    detailTitle.current?.focus({ preventScroll: true });
    const { top, bottom, height } = stage.getBoundingClientRect();
    const notice = document.querySelector('[aria-labelledby="christmas-notice-heading"]');
    const limit = notice?.getBoundingClientRect().top || window.innerHeight;
    if (top < 110 || bottom > limit) {
      stage.scrollIntoView({ block: height + 130 > limit ? 'start' : 'center', behavior });
    }
  }, [selected, reduced]);

  function closeDetail() {
    if (reduced) setSelected(null);
    else setReturning(true);
  }

  function step(direction: number) {
    setPaused(true);
    setPosition(index => (index + direction + count) % count);
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId) return;
    const dx = event.clientX - drag.current.x;
    const dy = event.clientY - drag.current.y;
    drag.current = null;
    dragged.current = Math.hypot(dx, dy) > 8;
    if (!detail && Math.abs(dx) > 32 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
  }

  return (
    <section id="materiaal" className="material-slider home-block" aria-labelledby="material-title"
      aria-roledescription={t('carrousel', 'carousel')}
      onFocus={() => setPaused(true)}
      onKeyDown={event => {
        if (detail) {
          if (event.key === 'Escape') void closeDetail();
          return;
        }
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          step(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
    >
      <div className="home-width">
        <h2 id="material-title">{t('Het gereedschap van je Maat', 'The tools we use')}</h2>
        <p className="material-hint" aria-hidden={!!detail}>
          <span>{t('Klik op een steen voor meer uitleg.', 'Click a stone to learn more.')}</span>
          <span>{t('Tik op een steen voor meer uitleg.', 'Tap a stone to learn more.')}</span>
        </p>
      </div>
      <div className="material-stage" ref={track} data-open={!!detail}
        data-returning={returning}
        onAnimationEnd={event => {
          if (event.animationName === 'material-exit') setSelected(null);
          if (event.animationName === 'material-return') setReturning(false);
        }}
        onPointerEnter={event => { if (event.pointerType === 'mouse') setHovering(true); }}
        onPointerLeave={() => setHovering(false)}
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return;
          dragged.current = false;
          if (detail) return;
          setPaused(true);
          drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
          const target = (event.target as Element).closest('button') ?? event.currentTarget;
          target.setPointerCapture(event.pointerId);
        }}
        onPointerUp={finishDrag}
        onPointerCancel={() => { drag.current = null; }}
      >
        {materials.map((item, index) => {
          // Keep the neighbours mounted across the transition from the last photo to the first.
          const offset = (index - position + count + 2) % count - 2;
          return (
            <button type="button" className="material-item" key={item.image} data-position={offset}
              hidden={Math.abs(offset) > 2} inert={Math.abs(offset) > 1 || (!!detail && selected !== index)}
              aria-expanded={selected === index}
              aria-label={selected === index ? t('Sluit uitleg', 'Close details') : t('Meer over ', 'About ') + item.label}
              onClick={event => {
                if (event.detail && dragged.current) return;
                if (detail) {
                  void closeDetail();
                  return;
                }
                opener.current = event.currentTarget;
                setPaused(true);
                setSelected(index);
              }}>
              <img src={`/assets/materiaal/${item.image}.webp`} width="840" height="560" alt=""
                draggable={false} loading={visible ? 'eager' : 'lazy'} decoding="async" />
              <span>{item.label}</span>
            </button>
          );
        })}
        {detail && (
          <div className="material-detail">
            <p className="material-label">{detail.label}</p>
            <h3 ref={detailTitle} tabIndex={-1} aria-describedby="material-description">{detail.heading}</h3>
            <p id="material-description">{detail.description}</p>
            <button className="material-back" type="button" onClick={closeDetail}>
              <ArrowLeft aria-hidden="true" /> {t('Terug naar alle materialen', 'Back to all tools')}
            </button>
            <button type="button" className="material-close" aria-label={t('Sluiten', 'Close')}
              onClick={closeDetail}>
              <X aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
      <div className="material-controls" hidden={!!detail}>
        <button type="button" aria-label={t('Vorig materiaal', 'Previous tool')} onClick={() => step(-1)}>
          <ArrowLeft aria-hidden="true" />
        </button>
        <button type="button" aria-label={t('Volgend materiaal', 'Next tool')} onClick={() => step(1)}>
          <ArrowRight aria-hidden="true" />
        </button>
        <span className="sr-only" aria-live={paused || reduced ? 'polite' : 'off'} aria-atomic="true">
          {materials[position].label}
        </span>
      </div>
    </section>
  );
}
