import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { GoogleIcon, GOOGLE_REVIEW_COUNT } from './google-rating';
import { GOOGLE_REVIEWS } from './GoogleReviewsSection';
import { ReviewStars } from './ReviewStars';
import { useTranslation } from '../context/language';

const FEATURED_QUOTES = [
  'Thomas Brader',
  'Jodocus van Lodensteinstraat',
  'Suus',
  'Calandra Culinaria',
  'Huib Botman',
  'Melle van Sprew',
]
  .map(name => GOOGLE_REVIEWS.find(review => review.name === name))
  .filter((review): review is (typeof GOOGLE_REVIEWS)[number] => Boolean(review?.text));

export function UtrechtQuotesSection() {
  const { t } = useTranslation();
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const count = FEATURED_QUOTES.length;

  function move(direction: number) {
    const strip = track.current;
    if (!strip) return;
    const next = (index + direction + count) % count;
    const animate = Math.abs(next - index) === 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    strip.scrollTo({ left: next * strip.clientWidth, behavior: animate ? 'smooth' : 'instant' });
  }

  return (
    <section id="utrechtse-quotes" className="mates-quotes" aria-labelledby="mates-reviews-title">
      <div className="mates-width">
        <h2 id="mates-reviews-title">{t('Uit Utrechtse keukens', 'From Utrecht kitchens')}</h2>
        <div className="mates-reviews">
          <button type="button" onClick={() => move(-1)} aria-label={t('Vorige review', 'Previous review')}>
            <ArrowLeft aria-hidden="true" />
          </button>
          <div
            className="mates-strip"
            ref={track}
            onScroll={({ currentTarget }) => setIndex(Math.round(currentTarget.scrollLeft / currentTarget.clientWidth))}
          >
            {FEATURED_QUOTES.map(item => (
              <figure key={item.name}>
                <blockquote lang={item.language ?? 'nl'}>“{item.text}”</blockquote>
                <figcaption>{item.name}</figcaption>
              </figure>
            ))}
          </div>
          <button type="button" onClick={() => move(1)} aria-label={t('Volgende review', 'Next review')}>
            <ArrowRight aria-hidden="true" />
          </button>
          <span className="mates-progress" aria-live="polite" aria-atomic="true">
            <span className="sr-only">{t('Review', 'Review')} {index + 1} {t('van', 'of')} {count}. {FEATURED_QUOTES[index]?.text}</span>
            {FEATURED_QUOTES.map((item, i) => <i key={item.name} data-current={i === index} aria-hidden="true" />)}
          </span>
        </div>
        <div className="mates-rating">
          <GoogleIcon /><ReviewStars />{GOOGLE_REVIEW_COUNT} {t('Google-reviews', 'Google reviews')}
        </div>
      </div>
    </section>
  );
}
