import { useTranslation } from '../context/language';
import React from 'react';
import { UIcon } from '../components/ui/UIcon';
import { SlijpmaatFaqSection } from '../components/SlijpmaatFaqSection';
import { OrganicSectionDivider } from '../components/OrganicSectionDivider';
import { TrustBar } from '../components/TrustBar';
import { createWhatsAppUrl } from '../utils/contact';

export const FaqPage: React.FC = () => {
  const { t, paths } = useTranslation();
  const whatsappUrl = createWhatsAppUrl(t("Hoi Teun en Mike, ik heb een vraag over het slijpen van mijn messen!", "Hi Teun and Mike, I have a question about getting my knives sharpened!"));

  return (
    <div className="home faq-page">
      <section className="home-hero">
        <div className="home-width faq-intro">
          <div className="mates-intro">
            <h1>{t("Veelgestelde vragen over messen slijpen", "Knife sharpening frequently asked questions")}</h1>
            <p>
              {t("Wat kost een slijpbeurt? Welke messen kun je laten slijpen en wanneer krijg je ze terug? Hier lees je ook hoe je ze veilig meegeeft.", "How much does sharpening cost? Which knives do we sharpen and when will you get them back? Find out how to pack them safely, too.")}
            </p>
            <div className="mates-actions">
              <a href={`${paths.particulieren}#calculator`} className="mates-button group">
                <span>{t("Plan een slijpbeurt", "Book a sharpening")}</span>
                <UIcon name="arrow-small-right" className="text-lg transition-transform group-hover:translate-x-1" />
              </a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mates-app">
                <UIcon brand name="whatsapp" className="text-xl" aria-hidden="true" />
                <span>{t("Stel je vraag via WhatsApp", "Ask on WhatsApp")}</span>
              </a>
            </div>
          </div>
          <div className="home-photo faq-cover">
            <picture>
              <source type="image/avif" srcSet="/assets/web/faq.avif" />
              <img
                src="/assets/web/faq.webp"
                alt={t("Groen Slijpmaat-kaartje tussen oranje bessen en groene bladeren", "Green Slijpmaat card among orange berries and green leaves")}
                width="672"
                height="896"
                fetchPriority="high"
              />
            </picture>
            <div className="mates-rays" aria-hidden="true"><i /><i /><i /></div>
          </div>
        </div>
      </section>

      <TrustBar
        className="home-trust"
        items={[
          {
            icon: <UIcon name="comment-alt" />,
            text: <>{t("Direct contact", "Contact us directly")} <strong>{t("via WhatsApp", "on WhatsApp")}</strong></>,
          },
          {
            icon: <UIcon name="shield-check" />,
            text: <>{t("Duidelijk en", "Clear, honest")} <strong>{t("eerlijk advies", "advice")}</strong></>,
          },
        ]}
      />

      <OrganicSectionDivider fromColor="#FAFAF8" middleColor="#E8EFE8" toColor="#FFFFFF" variant="calm" />

      <section className="home-block">
        <div className="home-width faq-layout">
          <aside className="faq-help">
            <div>
              <h2>{t("Snel naar het antwoord dat je zoekt", "Find the answer you need")}</h2>
              <p>
                <a className="font-semibold underline underline-offset-4" href={`${paths.particulieren}#calculator`}>{t('Bereken je slijpkosten', 'Calculate your sharpening costs')}</a>
                {t(' of ', ' or ')}
                <a className="font-semibold underline underline-offset-4" href={`${paths['ophalen-bezorgen']}#postcodecheck`}>{t('check je postcode', 'check your postcode')}</a>
                {t(' voor ophalen en bezorgen. Heb je nog een vraag? App Teun of Mike gerust.', ' for collection and delivery. Still have a question? Message Teun or Mike.')}
              </p>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="home-button">
                <UIcon name="whatsapp" brand />
                {t("Stel een persoonlijke vraag", "Ask us a question")}
              </a>
            </div>
            <img src="/assets/web/maten.webp" alt="" width="960" height="638" loading="lazy" />
          </aside>

          <SlijpmaatFaqSection defaultOpenIndex={0} />
        </div>
      </section>

      <OrganicSectionDivider fromColor="#FFFFFF" middleColor="#F9E4DE" toColor="#E87B5B" variant="rolling" />

      <section id="faq-contact" className="relative scroll-mt-20 overflow-hidden bg-[#E87B5B] px-4 pb-24 pt-20 text-white sm:px-6 sm:pb-32 sm:pt-28 lg:px-8">
        <div className="relative z-10 mx-auto max-w-7xl">
          <h2 className="max-w-5xl font-heading text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
            {t("Vraag het je Maat", "Ask your sharpeners")}
          </h2>
          <p className="mt-6 max-w-4xl text-lg leading-relaxed text-white/95 sm:text-xl">
            {t("We denken graag met je mee over afwijkende messen, chips, horeca-aanvragen of spoedopdrachten.", "We’re happy to help with unusual knives, chipped edges, restaurant requests or urgent jobs.")}
          </p>

          <div className="mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[72px] items-center justify-between gap-4 rounded-full bg-white px-7 py-4 font-heading text-lg font-bold text-[#3B7F4B] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFF7F3] hover:shadow-lg sm:px-10 sm:text-xl"
            >
              <span>{t("Stuur je Maat een appje", "Message us on WhatsApp")}</span>
              <UIcon name="comment-alt" className="text-2xl shrink-0 text-[#3B7F4B] transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
            </a>
            <a
              href="tel:+31682074967"
              className="group inline-flex min-h-[72px] items-center justify-between gap-4 rounded-full bg-white px-7 py-4 font-heading text-lg font-bold text-[#3B7F4B] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFF7F3] hover:shadow-lg sm:px-10 sm:text-xl"
            >
              <span>{t("Bel je Maat", "Call us")}</span>
              <UIcon name="phone-call" className="text-2xl shrink-0 text-[#3B7F4B] transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#E87B5B" middleColor="#F9E4DE" toColor="#FFFFFF" variant="scalloped" mirror />
    </div>
  );
};
