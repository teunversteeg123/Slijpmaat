import React, { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from '../context/language';
import type { Slide } from './ui/polaroid-line-carousel';

const PolaroidLineCarousel = lazy(() => import('./ui/polaroid-line-carousel'));

interface ResultatenSliderProps {
  slides?: Slide[];
  className?: string;
  height?: number | string;
}

type LocalisedSlide = Omit<Slide, 'alt' | 'title'> & {
  alt: readonly [string, string];
  title: readonly [string, string];
};

const DEFAULT_RESULT_SLIDES: LocalisedSlide[] = [
  {
    image: '/assets/resultaten/slider/slijpresultaat-4091.webp',
    thumbnail: '/assets/resultaten/slider/slijpresultaat-4091-thumb.webp',
    alt: ['Mes met licht houten handvat op een houten snijplank', 'Knife with a light wooden handle on a wooden chopping board'],
    title: ['Mes met licht houten handvat', 'Knife with a light wooden handle'],
  },
  {
    image: '/assets/resultaten/slider/slijpresultaat-4095.webp',
    thumbnail: '/assets/resultaten/slider/slijpresultaat-4095-thumb.webp',
    alt: ['Koksmes met gehamerd lemmet op een houten snijplank', 'Chef’s knife with a hammered blade on a wooden chopping board'],
    title: ['Koksmes met gehamerd lemmet', 'Chef’s knife with a hammered blade'],
  },
  {
    image: '/assets/resultaten/slider/slijpresultaat-4094.webp',
    thumbnail: '/assets/resultaten/slider/slijpresultaat-4094-thumb.webp',
    alt: ['Lemmet met Japanse tekens op een houten snijplank', 'Blade with Japanese lettering on a wooden chopping board'],
    title: ['Lemmet met Japanse tekens', 'Blade with Japanese lettering'],
  },
  {
    image: '/assets/resultaten/slider/slijpresultaat-4046.webp',
    thumbnail: '/assets/resultaten/slider/slijpresultaat-4046-thumb.webp',
    alt: ['Koksmes met zwart handvat op een houten snijplank', 'Chef’s knife with a black handle on a wooden chopping board'],
    title: ['Koksmes met zwart handvat', 'Chef’s knife with a black handle'],
  },
  {
    image: '/assets/resultaten/slider/slijpresultaat-4041.webp',
    thumbnail: '/assets/resultaten/slider/slijpresultaat-4041-thumb.webp',
    alt: ['Koksmes met kuiltjes op een houten snijplank', 'Chef’s knife with dimples on a wooden chopping board'],
    title: ['Koksmes met kuiltjes', 'Chef’s knife with dimples'],
  },
  {
    image: '/assets/resultaten/slider/slijpresultaat-4028.webp',
    thumbnail: '/assets/resultaten/slider/slijpresultaat-4028-thumb.webp',
    alt: ['Lemmet met patroon op een houten snijplank', 'Patterned blade on a wooden chopping board'],
    title: ['Lemmet met patroon', 'Patterned blade'],
  },
  {
    image: '/assets/resultaten/slider/slijpresultaat-4026.webp',
    thumbnail: '/assets/resultaten/slider/slijpresultaat-4026-thumb.webp',
    alt: ['Rechthoekig groentemes op een houten snijplank', 'Rectangular vegetable knife on a wooden chopping board'],
    title: ['Rechthoekig groentemes', 'Rectangular vegetable knife'],
  },
  {
    image: '/assets/resultaten/slider/dun-japans-mes-houten-handvat.webp',
    thumbnail: '/assets/resultaten/slider/dun-japans-mes-houten-handvat-thumb.webp',
    alt: ['Dun Japans mes met houten handvat op een houten snijplank', 'Thin Japanese knife with a wooden handle on a wooden chopping board'],
    title: ['Dun Japans mes', 'Thin Japanese knife'],
  },
  {
    image: '/assets/resultaten/slider/japans-koksmes-blauw-handvat.webp',
    thumbnail: '/assets/resultaten/slider/japans-koksmes-blauw-handvat-thumb.webp',
    alt: ['Japans koksmes met blauw houten handvat op een houten snijplank', 'Japanese chef’s knife with a blue wooden handle on a wooden chopping board'],
    title: ['Japans koksmes met blauw handvat', 'Japanese chef’s knife with a blue handle'],
  },
  {
    image: '/assets/resultaten/slider/japans-koksmes-rood-handvat.webp',
    thumbnail: '/assets/resultaten/slider/japans-koksmes-rood-handvat-thumb.webp',
    alt: ['Japans koksmes met rood houten handvat op een houten snijplank', 'Japanese chef’s knife with a red wooden handle on a wooden chopping board'],
    title: ['Japans koksmes met rood handvat', 'Japanese chef’s knife with a red handle'],
  },
  {
    image: '/assets/resultaten/slider/japans-hakmes-houten-handvat.webp',
    thumbnail: '/assets/resultaten/slider/japans-hakmes-houten-handvat-thumb.webp',
    alt: ['Japans hakmes met houten handvat op een houten snijplank', 'Japanese cleaver with a wooden handle on a wooden chopping board'],
    title: ['Japans hakmes', 'Japanese cleaver'],
  },
  {
    image: '/assets/resultaten/slider/japans-santokumes.webp',
    thumbnail: '/assets/resultaten/slider/japans-santokumes-thumb.webp',
    alt: ['Japans santokumes met donker handvat op een houten snijplank', 'Japanese santoku with a dark handle on a wooden chopping board'],
    title: ['Japans santokumes', 'Japanese santoku'],
  },
  {
    image: '/assets/resultaten/slider/global-koksmes.webp',
    thumbnail: '/assets/resultaten/slider/global-koksmes-thumb.webp',
    alt: ['Global koksmes op een houten snijplank', 'Global chef’s knife on a wooden chopping board'],
    title: ['Global koksmes', 'Global chef’s knife'],
  },
  {
    image: '/assets/resultaten/slider/global-mes-lang-lemmet.webp',
    thumbnail: '/assets/resultaten/slider/global-mes-lang-lemmet-thumb.webp',
    alt: ['Global keukenmes met lang lemmet op een houten snijplank', 'Long-bladed Global kitchen knife on a wooden chopping board'],
    title: ['Global mes met lang lemmet', 'Long-bladed Global knife'],
  },
  {
    image: '/assets/resultaten/slider/herman-keukenmes.webp',
    thumbnail: '/assets/resultaten/slider/herman-keukenmes-thumb.webp',
    alt: ['Herman keukenmes met zwart handvat op een houten snijplank', 'Herman kitchen knife with a black handle on a wooden chopping board'],
    title: ['Herman keukenmes', 'Herman kitchen knife'],
  },
  {
    image: '/assets/resultaten/slider/global-breed-keukenmes.webp',
    thumbnail: '/assets/resultaten/slider/global-breed-keukenmes-thumb.webp',
    alt: ['Global keukenmes met breed lemmet op een houten snijplank', 'Wide-bladed Global kitchen knife on a wooden chopping board'],
    title: ['Global mes met breed lemmet', 'Wide-bladed Global knife'],
  },
  {
    image: '/assets/resultaten/slider/cuisinart-koksmes.webp',
    thumbnail: '/assets/resultaten/slider/cuisinart-koksmes-thumb.webp',
    alt: ['Cuisinart-koksmes met zwart handvat op een houten snijplank', 'Cuisinart chef’s knife with a black handle on a wooden chopping board'],
    title: ['Cuisinart-koksmes', 'Cuisinart chef’s knife'],
  },
  {
    image: '/assets/resultaten/slider/satake-mes-breed-lemmet.webp',
    thumbnail: '/assets/resultaten/slider/satake-mes-breed-lemmet-thumb.webp',
    alt: ['Satake-mes met breed lemmet en licht houten handvat op een snijplank', 'Wide-bladed Satake knife with a light wooden handle on a chopping board'],
    title: ['Satake-mes met breed lemmet', 'Wide-bladed Satake knife'],
  },
  {
    image: '/assets/resultaten/slider/groentemes-recht-lemmet.webp',
    thumbnail: '/assets/resultaten/slider/groentemes-recht-lemmet-thumb.webp',
    alt: ['Groentemes met rechthoekig lemmet en licht houten handvat op een snijplank', 'Vegetable knife with a rectangular blade and light wooden handle on a chopping board'],
    title: ['Groentemes met recht lemmet', 'Straight-bladed vegetable knife'],
  },
  {
    image: '/assets/resultaten/slider/herman-mes-smal-lemmet.webp',
    thumbnail: '/assets/resultaten/slider/herman-mes-smal-lemmet-thumb.webp',
    alt: ['Herman-keukenmes met smal lemmet en zwart handvat op een houten snijplank', 'Narrow-bladed Herman kitchen knife with a black handle on a wooden chopping board'],
    title: ['Herman-mes met smal lemmet', 'Narrow-bladed Herman knife'],
  },
  {
    image: '/assets/resultaten/slider/satake-mes-smal-lemmet.webp',
    thumbnail: '/assets/resultaten/slider/satake-mes-smal-lemmet-thumb.webp',
    alt: ['Satake-mes met smal lemmet en licht houten handvat op een snijplank', 'Narrow-bladed Satake knife with a light wooden handle on a chopping board'],
    title: ['Satake-mes met smal lemmet', 'Narrow-bladed Satake knife'],
  },
  {
    image: '/assets/resultaten/slider/koksmes-met-stalen-krop.webp',
    thumbnail: '/assets/resultaten/slider/koksmes-met-stalen-krop-thumb.webp',
    alt: ['Koksmes met stalen krop en drie klinknagels in het zwarte handvat op een houten snijplank', 'Chef’s knife with a steel bolster and three rivets in the black handle on a wooden chopping board'],
    title: ['Koksmes met stalen krop', 'Chef’s knife with a steel bolster'],
  },
  {
    image: '/assets/resultaten/slider/wusthof-classic-koksmes.webp',
    thumbnail: '/assets/resultaten/slider/wusthof-classic-koksmes-thumb.webp',
    alt: ['Wüsthof Classic-koksmes met zwart handvat op een houten snijplank', 'Wüsthof Classic chef’s knife with a black handle on a wooden chopping board'],
    title: ['Wüsthof Classic-koksmes', 'Wüsthof Classic chef’s knife'],
  },
  {
    image: '/assets/resultaten/slider/slijpresultaat-3926.webp',
    thumbnail: '/assets/resultaten/slider/slijpresultaat-3926-thumb.webp',
    alt: ['Breed keukenmes met gehamerd lemmet en donker handvat op een houten snijplank', 'Wide-bladed kitchen knife with a hammered blade and dark handle on a wooden chopping board'],
    title: ['Breed keukenmes', 'Wide-bladed kitchen knife'],
  },
  {
    image: '/assets/resultaten/slider/slijpresultaat-3927.webp',
    thumbnail: '/assets/resultaten/slider/slijpresultaat-3927-thumb.webp',
    alt: ['Keukenmes met lang, smal lemmet en zwart handvat op een houten snijplank', 'Kitchen knife with a long, narrow blade and black handle on a wooden chopping board'],
    title: ['Mes met lang lemmet', 'Long-bladed knife'],
  },
  {
    image: '/assets/resultaten/slider/slijpresultaat-3928.webp',
    thumbnail: '/assets/resultaten/slider/slijpresultaat-3928-thumb.webp',
    alt: ['Koksmes met zwart handvat en drie klinknagels op een houten snijplank', 'Chef’s knife with a black handle and three rivets on a wooden chopping board'],
    title: ['Koksmes met zwart handvat', 'Chef’s knife with a black handle'],
  },
  {
    image: '/assets/resultaten/slider/slijpresultaat-3929.webp',
    thumbnail: '/assets/resultaten/slider/slijpresultaat-3929-thumb.webp',
    alt: ['Klein keukenmes met puntig lemmet en zwart handvat op een houten snijplank', 'Small kitchen knife with a pointed blade and black handle on a wooden chopping board'],
    title: ['Klein keukenmes', 'Small kitchen knife'],
  },
  {
    image: '/assets/resultaten/slider/slijpresultaat-3938.webp',
    thumbnail: '/assets/resultaten/slider/slijpresultaat-3938-thumb.webp',
    alt: ['Keukenmes met een patroon in het lemmet en een licht houten handvat op een houten snijplank', 'Kitchen knife with a patterned blade and light wooden handle on a wooden chopping board'],
    title: ['Mes met patroon in het lemmet', 'Knife with a patterned blade'],
  },
];

export const ResultatenSlider: React.FC<ResultatenSliderProps> = ({
  slides,
  className = '',
  height = 'clamp(430px, 48vw, 480px)',
}) => {
  const { t } = useTranslation();
  const gallery = useRef<HTMLDivElement>(null);
  const [nearby, setNearby] = useState(false);
  useEffect(() => {
    if (!gallery.current || !window.IntersectionObserver) {
      setNearby(true);
      return;
    }
    // Load the controls before the carousel starts requesting nearby thumbnails.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setNearby(true);
    }, { rootMargin: '1000px 0px' });
    observer.observe(gallery.current);
    return () => observer.disconnect();
  }, []);
  const defaultSlides = useMemo(() => DEFAULT_RESULT_SLIDES.map(({ alt, title, ...slide }) => ({
    ...slide,
    alt: t(...alt),
    title: t(...title),
  })), [t]);

  return (
    <div
      ref={gallery}
      style={{ height }}
      className={`relative w-full overflow-hidden ${className}`}
      aria-label={t("Resultaatfoto's van Slijpmaat", 'Slijpmaat sharpening result photos')}
    >
      {nearby && (
        <Suspense fallback={null}>
          <PolaroidLineCarousel
            slides={slides ?? defaultSlides}
            height={height}
            cardWidth={260}
            sag={36}
            swing={0}
            autoplay={0}
            string="#3B7F4B"
            background="transparent"
            ink="#203728"
            expandable
          />
        </Suspense>
      )}
    </div>
  );
};
