import { useEffect, useRef, useState } from 'react';
import { useTranslation } from '../context/language';
import { WebPhoto } from '../components/web-photo';

type Scene = {
  file: string;
  caption: string;
  description: string;
  title: string;
  story: string;
};

export function OurStory() {
  const { t } = useTranslation();
  const album = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState<number | null>(null);
  const scenes: Scene[] = [
    {
      file: '/assets/web/01-beoordelen.webp',
      caption: t('Het begint met een mes', 'It starts with a knife'),
      description: t('Een keukenmes wordt met een snijbestendige handschoen bekeken.', 'A kitchen knife being inspected with a cut-resistant glove.'),
      title: t('Een bot begin.', 'A dull start.'),
      story: t(
        'In ons Utrechtse studentenhuis hadden we een la vol messen. Op een avond lukte het met geen van die dingen om fatsoenlijk een stukje kip te snijden. Teun nam er een paar mee naar zijn moeder. Die had nog een slijper liggen.',
        'We had a whole drawer of knives in our student house in Utrecht. One night, we could barely get through a piece of chicken with any of them. Teun took a few over to his mum’s. She had a sharpener somewhere.'
      ),
    },
    {
      file: '/assets/web/02-stenen-kiezen.webp',
      caption: t('Onze Japanse slijpstenen', 'Our Japanese whetstones'),
      description: t('Een blauwe en een gele slijpsteen op de werktafel.', 'A blue and a yellow whetstone on the worktop.'),
      title: t('Kan het nóg scherper?', 'Could we get them sharper?'),
      story: t(
        'Die vraag hield ons allebei bezig. We kochten Japanse slijpstenen en oefenden op de messen van familie en vrienden. Toen de buren ons hun mooiste Japanse messen wilden meegeven, vroegen we of we over drie maanden terug mochten komen. Eerst nog even oefenen.',
        'We both wanted to find out. We bought Japanese whetstones and practised on knives from friends and family. When our neighbours offered us their prized Japanese knives, we asked if we could come back in three months. We wanted to get a bit more practice in first.'
      ),
    },
    {
      file: '/assets/team/teun-en-mike-met-kaartje-768.webp',
      caption: t('Jullie slijpmaatjes', 'Your sharpening mates'),
      description: t('Teun en Mike met het groene Slijpmaat-kaartje voor een haag.', 'Teun and Mike holding the green Slijpmaat card in front of a hedge.'),
      title: t('We bleven aan de praat.', 'We stayed for a chat.'),
      story: t(
        'Even een mes ophalen? Voor je het weet sta je een kwartier aan de deur te kletsen over koken. Inmiddels komen we ook bij chefs in de keuken. Sommigen noemen ons hun slijpmaatjes. Dan hebben we onze naam toch goed gekozen.',
        'Just popping by to pick up a knife? Fifteen minutes later we’re still at the door talking about food. These days we visit restaurant kitchens too. Some chefs call us their “slijpmaatjes”, or sharpening mates. Looks like we picked the right name.'
      ),
    },
  ];

  useEffect(() => {
    const container = album.current;
    if (!container) return;
    const columns = window.matchMedia('(min-width: 52rem) and (min-height: 36rem)');
    const chapters = Array.from(container.querySelectorAll<HTMLElement>('.mates-scene-text'));

    // On wide screens, match the pinned photo to the chapter at reading height.
    function selectScene() {
      if (!columns.matches) {
        setCurrent(null);
        return;
      }
      const line = window.innerHeight * 0.53;
      const next = chapters.findIndex(chapter => chapter.getBoundingClientRect().bottom > line);
      setCurrent(next === -1 ? chapters.length - 1 : next);
    }

    selectScene();
    window.addEventListener('scroll', selectScene, { passive: true });
    window.addEventListener('resize', selectScene);
    return () => {
      window.removeEventListener('scroll', selectScene);
      window.removeEventListener('resize', selectScene);
    };
  }, []);

  return (
    <section id="ons-verhaal" aria-label={t('Ons verhaal', 'Our story')} className="mates-story">
      <div className="mates-album mates-width" ref={album}>
        {scenes.map((scene, index) => (
          <article className="mates-scene" key={scene.file}>
            <div className="mates-scene-text">
              <h2>{scene.title}</h2>
              <p>{scene.story}</p>
              {index === scenes.length - 1 && (
                <a className="mates-link" href="https://www.duic.nl/ondernemen/ondernemen/61754/een-bot-mes-daar-weten-utrechtse-studenten-mike-en-teun-wel-raad-mee" target="_blank" rel="noopener noreferrer">
                  {t('Lees het interview in DUIC', 'Read our interview in DUIC (in Dutch)')} <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
            <figure className="mates-print" data-current={current === null || current === index}>
              <div className="mates-negative">
                <WebPhoto src={scene.file} loading="lazy" alt={scene.description} />
              </div>
              <figcaption>{scene.caption}</figcaption>
            </figure>
          </article>
        ))}
      </div>
    </section>
  );
}
