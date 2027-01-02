import { ArrowDown, ArrowRight, Compass, MapPin, Plus } from 'lucide-react';
import { useTranslation } from '../context/language';
import { UtrechtQuotesSection } from '../components/UtrechtQuotesSection';
import { OrganicSectionDivider } from '../components/OrganicSectionDivider';
import type { PageId } from '../types';
import { UIcon } from '../components/ui/UIcon';
import { createWhatsAppUrl } from '../utils/contact';
import { OurStory } from './over-ons-verhaal';
import { WebPhoto } from '../components/web-photo';

function Portrait() {
  const { t } = useTranslation();
  return (
    <div className="mates-portrait">
      <div aria-hidden="true" className="mates-sun" />
      <WebPhoto
        className="mates-duo"
        src="/assets/web/maten.webp"
        alt={t('Teun en Mike, de twee huisgenoten achter Slijpmaat, arm in arm', 'Teun and Mike, the two housemates behind Slijpmaat, arm in arm')}
        width="960"
        height="638"
        fetchPriority="high"
      />
      <div className="mates-rays" aria-hidden="true"><i /><i /><i /></div>
      <div className="mates-autograph" aria-hidden="true">
        <img src="/assets/over-ons/mike-en-teun-handtekening.png" width="640" height="160" alt="" />
      </div>
    </div>
  );
}

function AboutQuestions() {
  const { t, paths } = useTranslation();
  const questions = [
    {
      question: t('Wie staat er straks voor mijn deur?', 'Who will turn up at my door?'),
      answer: t(
        'Teun of Mike. We regelen zelf de afspraken, halen je messen op en brengen ze ook weer terug. En ja, wij zijn ook degenen achter de slijpsteen.',
        'Teun or Mike. We arrange your booking, collect your knives and bring them back. And yes, it’s us behind the whetstone, too.'
      ),
    },
    {
      question: t('Kan ik mijn messen zelf langsbrengen?', 'Can I drop my knives off myself?'),
      answer: t(
        'Zeker! We werken vanuit huis aan de Gerard Noodtstraat in Utrecht. We hebben geen inloopwinkel, dus app of bel even om een tijd af te spreken. Ook voor het ophalen prikken we samen een moment.',
        'Of course! We work from home on Gerard Noodtstraat in Utrecht. Visits are by appointment, so call or message us and we’ll agree a time for drop-off and collection.'
      ),
    },
    {
      question: t('Komen jullie ook in mijn buurt?', 'Do you collect in my neighbourhood?'),
      answer: t(
        'Binnen Utrecht stappen we op de fiets. Vanaf €35 halen en bezorgen we gratis in onze vaste postcodegebieden. Voor afspraken verder weg pakken we de scooter. Check je postcode om te zien wat er bij jou kan.',
        'We cycle around Utrecht. Collection and return are free for orders of €35 or more in our regular postcode areas. We use a scooter for trips further afield by arrangement. Check your postcode to see what’s available.'
      ),
      link: { href: paths['ophalen-bezorgen'] + '#postcodecheck', label: t('Check mijn postcode', 'Check my postcode') },
    },
    {
      question: t('Hoe lang ben ik mijn messen kwijt?', 'How long will I be without my knives?'),
      answer: t(
        'Vaak heb je ze binnen 24 tot 48 uur weer terug. We spreken bij het plannen af wanneer we ze komen halen en wanneer ze weer in je keuken liggen.',
        'We often have them back to you within 24 to 48 hours. We agree collection and return times with you when you book.'
      ),
    },
    {
      question: t('Welke messen kan ik meegeven?', 'Which knives can I give you?'),
      answer: t(
        'We slijpen keukenmessen met een gladde snede. Kartelmessen, zoals de meeste broodmessen, nemen we niet aan. Een bijzonder mes of een beschadiging? Stuur ons vooraf een foto, dan kijken we met je mee.',
        'We sharpen plain-edge kitchen knives. We don’t take serrated knives, including most bread knives. For unusual or damaged knives, send us a photo first so we can take a look together.'
      ),
    },
    {
      question: t('Wanneer en hoe betaal ik?', 'How and when do I pay?'),
      answer: t(
        'Je betaalt achteraf, als je je messen terug hebt. Dat kan contant, via Tikkie, met SumUp of via een betaalverzoek.',
        'You pay once you get your knives back. You can pay in cash, via Tikkie, with SumUp or through a payment request.'
      ),
    },
  ];

  return (
    <section id="faq" data-navigation-ready="true" className="mates-faq">
      <div className="mates-width mates-split">
        <div>
          <h2>{t('Even onder ons.', 'Just between us.')}</h2>
          <a className="mates-link" href={paths.faq}>
            {t('Alle veelgestelde vragen', 'All frequently asked questions')} <ArrowRight aria-hidden="true" />
          </a>
        </div>
        <div>
          {questions.map(({ question, answer, link }) => (
            <details key={question}>
              <summary>{question}<Plus size={22} aria-hidden="true" /></summary>
              <p>{answer}</p>
              {link && <a className="mates-link" href={link.href}>{link.label} <ArrowRight aria-hidden="true" /></a>}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function OverOnsPage({ onNavigate }: { onNavigate: (page: PageId, sectionId?: string) => void }) {
  const { t } = useTranslation();
  const whatsappUrl = createWhatsAppUrl(t(
    'Hoi Teun en Mike, ik las jullie verhaal en heb een vraag over mijn messen!',
    'Hi Teun and Mike, I read your story and have a question about my knives!'
  ));

  return (
    <div className="mates">
      <section className="mates-hero">
        <picture>
          <source type="image/avif" srcSet="/assets/web/gracht-smal.avif 740w, /assets/web/oudegracht.avif 1400w" sizes="100vw" />
          <img className="mates-city" src="/assets/web/oudegracht.webp" srcSet="/assets/web/gracht-smal.webp 740w, /assets/web/oudegracht.webp 1400w" sizes="100vw" fetchPriority="low" alt="" width="2172" height="724" />
        </picture>
        <div className="mates-width mates-cover">
          <div className="mates-intro">
            <h1>{t('De twee maten achter Slijpmaat.', 'The two friends behind Slijpmaat.')}</h1>
            <p>
              {t('Hé, wij zijn Teun en Mike! Twee Utrechtse huisgenoten met een liefde voor koken en een hekel aan botte messen. Nu slijpen we ze voor de hele stad.',
                'Hi, we’re Teun and Mike! Two housemates in Utrecht who love cooking and can’t stand blunt knives. Now we sharpen them for cooks all over town.')}
            </p>
            <div className="mates-actions">
              <a className="mates-button" href="#ons-verhaal">
                {t('Ons verhaal', 'Our story')}<ArrowDown size={18} aria-hidden="true" />
              </a>
              <a className="mates-app" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <UIcon brand name="whatsapp" className="text-xl" />{t('App je Maat', 'Message us')}
              </a>
            </div>
          </div>
          <Portrait />
        </div>
        <div className="mates-cover-wave">
          <OrganicSectionDivider fromColor="#244A30" middleColor="#A9C89E" toColor="transparent" variant="rolling" />
        </div>
      </section>

      <OurStory />

      <OrganicSectionDivider fromColor="#244A30" middleColor="#A9C89E" toColor="#FFFFFF" variant="calm" mirror />

      <div id="missie-en-visie" className="mates-purpose mates-width">
        <section>
          <h2><MapPin aria-hidden="true" />{t('Onze missie', 'Our mission')}</h2>
          <p className="mates-statement">{t('Een scherp mes voor iedere kok in Utrecht.', 'A sharp knife for every cook in Utrecht.')}</p>
          <p>{t(
            'Of je nu voor je huisgenoten kookt of voor een vol restaurant, we maken het je makkelijk. We halen je messen op, slijpen ze met de hand en brengen ze scherp terug.',
            'Whether you cook for your housemates or a packed restaurant, we make it easy. We pick up your knives, sharpen them by hand and bring them back ready to use.'
          )}</p>
        </section>
        <section>
          <h2><Compass aria-hidden="true" />{t('Onze visie', 'Our vision')}</h2>
          <p className="mates-statement">{t('Je favoriete mes mag een leven lang mee.', 'Your favourite knife deserves a lifetime of use.')}</p>
          <p>{t(
            'Je kent dat ene mes dat je altijd als eerste uit de la pakt. Wij willen dat het net zo vanzelfsprekend wordt om dat mes te laten onderhouden als om het na het koken af te wassen.',
            'You know that one knife you always reach for first? We want looking after its edge to feel as natural as washing it after dinner.'
          )}</p>
        </section>
      </div>

      <section id="slijpfilosofie" className="mates-craft">
        <div className="mates-width mates-split">
          <div>
            <h2>{t('Onze slijpfilosofie', 'Our sharpening philosophy')}</h2>
            <h3>{t('Met de hand en met aandacht', 'By hand, with care')}</h3>
            <p>{t(
              'Voor elk mes kiezen we een passende Japanse slijpsteen. Met de hand volgen we de vorm van het lemmet en op leer werken we de snede af.',
              'We choose a Japanese whetstone for each knife, follow the shape of the blade by hand and finish the edge on leather.'
            )}</p>
            <h3>{t('Persoonlijk geregeld', 'Talk to us directly')}</h3>
            <p>{t(
              'Als je ons appt, krijg je Teun of Mike. Vertel ons wat je graag snijdt en waar je tegenaan loopt. Dan kijken we samen wat je mes nodig heeft.',
              'When you message us, you reach Teun or Mike. Tell us what you like to cut and what’s giving you trouble. Together we’ll work out what your knife needs.'
            )}</p>
            <h3>{t('Liever herstellen dan vervangen', 'Repair before replacing')}</h3>
            <p>{t(
              'Een hapje uit de snede of een afgebroken punt? We bekijken eerst of we het kunnen herstellen. Zo kun je met je vertrouwde mes blijven koken en voorkom je verspilling.',
              'A chip in the edge or a broken tip? We check whether we can repair it first, so you can keep cooking with a familiar knife and avoid waste.'
            )}</p>
            <button type="button" className="mates-link" onClick={() => onNavigate('werkwijze')}>
              {t('Zo gaan we te werk', 'See how we work')}<ArrowRight aria-hidden="true" />
            </button>
          </div>
          <div id="favoriete-mes" className="mates-knife-print">
            <WebPhoto src="/assets/web/santoku.webp" alt={t('Japans santokumes op een houten snijplank', 'Japanese santoku knife on a wooden cutting board')} width="720" height="960" loading="lazy" />
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#FFFFFF" middleColor="#A9C89E" toColor="#3B7F4B" variant="scalloped" />

      <UtrechtQuotesSection />

      <OrganicSectionDivider fromColor="#3B7F4B" middleColor="#A9C89E" toColor="#FFFFFF" variant="rolling" mirror />

      <AboutQuestions />

      <OrganicSectionDivider fromColor="#FFFFFF" middleColor="#F9E4DE" toColor="#E87B5B" variant="calm" />

      <section id="over-ons-contact" className="relative scroll-mt-20 overflow-hidden bg-[#E87B5B] px-4 pb-24 pt-20 text-white sm:px-6 sm:pb-32 sm:pt-28 lg:px-8">
        <div className="relative z-10 mx-auto max-w-7xl">
          <h2 className="max-w-5xl font-heading text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
            {t("Laat je messen slijpen door je Maat.", "Let us sharpen your knives.")}
          </h2>
          <p className="mt-6 max-w-4xl text-lg leading-relaxed text-white/95 sm:text-xl">
            {t("Ervaar zelf het enorme verschil van echte handgeslepen messen in je eigen keuken.", "See what a hand-sharpened knife can do in your own kitchen.")}
          </p>

          <div className="mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onNavigate('particulieren')}
              className="group inline-flex min-h-[72px] items-center justify-between gap-4 rounded-full bg-white px-7 py-4 font-heading text-lg font-bold text-[#3B7F4B] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFF7F3] hover:shadow-lg sm:px-10 sm:text-xl cursor-pointer"
            >
              <span>{t("Plan mijn slijpbeurt", "Book my sharpening")}</span>
              <UIcon name="arrow-right" className="text-xl shrink-0 text-[#3B7F4B] transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[72px] items-center justify-between gap-4 rounded-full bg-white px-7 py-4 font-heading text-lg font-bold text-[#3B7F4B] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFF7F3] hover:shadow-lg sm:px-10 sm:text-xl"
            >
              <span>{t("Stuur een appje", "Message us")}</span>
              <UIcon name="comment-alt" className="text-2xl shrink-0 text-[#3B7F4B] transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
      <OrganicSectionDivider fromColor="#E87B5B" middleColor="#F9E4DE" toColor="#FFFFFF" variant="scalloped" mirror />
    </div>
  );
}
