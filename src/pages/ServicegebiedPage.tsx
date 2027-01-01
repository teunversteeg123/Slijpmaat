import React, { useState, useRef } from 'react';
import { useTranslation } from '../context/language';
import { SERVICEGEBIED_FAQS } from '../data/siteData';
import { EN_SERVICEGEBIED_FAQS } from '../data/site-data-en';
import { FREE_DELIVERY_THRESHOLD_CENTS, getDeliveryFeeCents, getDutchPostcodePrefix, isValidDutchPostcode, SERVICE_AREA_GROUPS } from '../data/delivery';
import { OrganicSectionDivider } from '../components/OrganicSectionDivider';
import { ServiceAreaMap } from '../components/ServiceAreaMap';
import { TrustBar } from '../components/TrustBar';
import { createWhatsAppUrl } from '../utils/contact';
import { formatEuroCents } from '../utils/format';
import {
  MapPin,
  Clock3,
  MessageCircle,
  ArrowRight,
  ArrowDown,
  Phone,
  Bike,
  Plus,
} from 'lucide-react';

export const ServicegebiedPage: React.FC = () => {
  const { t, paths, language } = useTranslation();
  const freeDeliveryThreshold = formatEuroCents(FREE_DELIVERY_THRESHOLD_CENTS, language).replace(/[,.]00$/, '');
  const faqs = language === 'en' ? EN_SERVICEGEBIED_FAQS : SERVICEGEBIED_FAQS;
  const serviceSteps = [
    {
      title: t('Plan je slijpbeurt', 'Book a time'),
      text: t(
        'Bereken je prijs en spreek via WhatsApp een ophaalmoment met ons af.',
        'Calculate your price and arrange a collection time with us on WhatsApp.',
      )
    },
    {
      title: t('Wij halen ze op', 'We collect your knives'),
      text: t('We fietsen naar je huis of restaurant in Utrecht. Geef je messen veilig verpakt mee.', 'We cycle to your home or restaurant in Utrecht. Have your knives safely wrapped for us.')
    },
    {
      title: t('Met de hand geslepen', 'Sharpened by hand'),
      text: t(
        'We kiezen per mes een passende Japanse slijpsteen en werken de snede af op leer.',
        'We choose a suitable Japanese whetstone for each knife and finish the edge on leather.',
      )
    },
    {
      title: t('Vlijmscherp retour', 'Back to you sharp'),
      text: t(
        'Meestal zijn je messen binnen 24 tot 48 uur terug. Betaal contant, via Tikkie of een betaalverzoek.',
        'We usually return your knives within 24 to 48 hours. Pay in cash, via Tikkie or with a payment request.',
      )
    },
  ];
  const whatsappUrl = createWhatsAppUrl(t('Hoi Teun en Mike, ik heb een vraag over het servicegebied!', 'Hi Teun and Mike, I have a question about your service area!'));

  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [zipInput, setZipInput] = useState('');
  const [checked, setChecked] = useState(false);
  const checker = useRef<HTMLFormElement>(null);
  const valid = isValidDutchPostcode(zipInput);
  const prefix = getDutchPostcodePrefix(zipInput);
  const fee = getDeliveryFeeCents(zipInput, 0, false);
  const district = SERVICE_AREA_GROUPS.find(group => group.postcodes.some(code => code === prefix))?.district.split(' · ')[0];

  function pickPostcode(code: string) {
    setZipInput(code);
    setChecked(true);
    requestAnimationFrame(() => {
      checker.current?.focus({ preventScroll: true });
      checker.current?.scrollIntoView({ block: 'nearest' });
    });
  }

  return (
    <div className="home area">
      <section className="home-hero">
        <div className="home-width area-intro">
          <div className="mates-intro">
            <h1>{t('Messen ophalen en bezorgen in Utrecht', 'Knife collection and delivery in Utrecht')}</h1>
            <p>{t(
              `Check je postcode voor de bezorgkosten. Vanaf ${freeDeliveryThreshold} halen en bezorgen we gratis in ons vaste gebied.`,
              `Check your postcode for delivery fees. Collection and return are free on orders of ${freeDeliveryThreshold} or more in our service area.`,
            )}</p>

            <form id="postcodecheck" className="area-form scroll-mt-32" ref={checker} tabIndex={-1}
              aria-label={t('Postcodecheck', 'Postcode checker')}
              onSubmit={event => {
                event.preventDefault();
                setChecked(true);
              }}>
              <div className="area-fields">
                <label htmlFor="service-postcode">
                  <MapPin size={21} aria-hidden="true" />
                  <span className="sr-only">{t('Jouw postcode', 'Your postcode')}</span>
                </label>
                <input
                  id="service-postcode"
                  type="text"
                  autoComplete="postal-code"
                  maxLength={7}
                  placeholder={t('Jouw postcode', 'Your postcode')}
                  value={zipInput}
                  onChange={event => {
                    setZipInput(event.target.value);
                    setChecked(false);
                  }}
                  aria-invalid={checked && !valid}
                  aria-describedby={checked ? 'postcode-result' : undefined}
                />
                <button type="submit" className="home-button">
                  {t('Check tarief', 'Check fee')}
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>

              <div id="postcode-result" role="status" aria-atomic="true">
                {checked && (!valid ? (
                  <div className="area-warning">{t('Vul je postcode in, bijvoorbeeld 3511 of 3511 AB.', 'Enter your postcode, e.g. 3511 or 3511 AB.')}</div>
                ) : fee === null ? (
                  <div className="area-result" key={prefix}>
                    <strong>{prefix} · {t('Vervoer op aanvraag', 'Transport on request')}</strong>
                    {t('Deze postcode ligt buiten onze vaste route. App ons hoeveel messen je hebt. Dan kijken we of we langs kunnen komen en wat dat kost.', 'You’re outside our regular area. Tell us how many knives you have so we can discuss options and costs.')}
                    <a className="home-link" target="_blank" rel="noopener noreferrer" href={createWhatsAppUrl(t(
                      `Hoi Teun en Mike, kunnen jullie mijn messen ophalen en terugbrengen bij postcode ${prefix}? Wat zou dat kosten?`,
                      `Hi Teun and Mike, could you collect and return my knives in postcode area ${prefix}? How much would that cost?`,
                    ))}>
                      <MessageCircle size={18} aria-hidden="true" />{t('Vraag vervoer aan', 'Ask about transport')}
                    </a>
                  </div>
                ) : (
                  <div className="area-result" key={prefix}>
                    <strong><Bike size={23} aria-hidden="true" />{prefix} · {district}</strong>
                    {fee === 0
                      ? t('Ophalen en terugbrengen is bij jou altijd gratis.', 'Collection and delivery are always free for you.')
                      : t(
                        `Voor ophalen en terugbrengen betaal je ${formatEuroCents(fee, language)} bij een bestelling onder ${freeDeliveryThreshold}. Vanaf ${freeDeliveryThreshold} is het gratis.`,
                        `Collection and delivery cost ${formatEuroCents(fee, language)} for orders under ${freeDeliveryThreshold}. From ${freeDeliveryThreshold}, they’re free.`,
                      )}
                    <div className="area-next">
                      <a className="home-link" href={`${paths.particulieren}#calculator`}>{t('Bereken je prijs', 'Calculate your price')}<ArrowRight size={16} aria-hidden="true" /></a>
                      <a className="home-link" href={paths.horeca}>{t('Voor horeca', 'For restaurants')}<ArrowRight size={16} aria-hidden="true" /></a>
                    </div>
                  </div>
                ))}
              </div>
            </form>
            <a href="#langskomen-van-buiten-utrecht" className="home-link area-drop-link">
              {t('Zelf langsbrengen op afspraak', 'Drop off by appointment')}
              <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
          <ServiceAreaMap onPick={pickPostcode} threshold={freeDeliveryThreshold} />
        </div>
      </section>

      <TrustBar
        className="home-trust"
        items={[
          {
            icon: <Clock3 aria-hidden="true" />,
            text: <>{t('Vaak binnen', 'Often back within')} <strong>{t('24 tot 48 uur weer retour', '24 to 48 hours')}</strong></>,
          },
          {
            icon: <Bike aria-hidden="true" />,
            text: <>{t('Ophalen & bezorgen', 'Collection & delivery')} <strong>{t('binnen Utrecht', 'within Utrecht')}</strong></>,
          },
        ]}
      />

      <OrganicSectionDivider fromColor="#FAFAF8" middleColor="#A9C89E" toColor="#244A30" variant="calm" />

      <section className="home-block home-steps area-steps">
        <div className="home-width">
          <h2 className="mb-10">{t('Zo werkt ophalen en bezorgen', 'How collection and delivery work')}</h2>
          <ol className="steps-route">
            {serviceSteps.map((step, index) => (
              <li key={step.title}>
                <span className="home-number" aria-hidden="true">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="area-links">
            <a href={`${paths.particulieren}#calculator`} className="home-button">
              {t('Bereken je prijs', 'Calculate your price')}
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <a href={paths.horeca} className="home-button">
              {t('Voor horeca', 'For restaurants')}
            </a>
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#244A30" middleColor="#A9C89E" toColor="#FFFFFF" variant="rolling" mirror />

      <section id="langskomen-van-buiten-utrecht" aria-labelledby="langsbrengen-titel" className="home-block area-drop scroll-mt-28">
        <div className="home-width area-pair">
          <div>
            <h2 id="langsbrengen-titel">{t('Waar kan ik mijn messen laten slijpen?', 'Where can I get my knives sharpened?')}</h2>
            <p className="home-description">
              {t(
                'Je kunt je messen op afspraak brengen en ophalen aan de Gerard Noodtstraat in Utrecht, ook als je buiten de stad woont. Je betaalt dan geen bezorgkosten. App ons hoeveel messen je hebt en wanneer je ze weer nodig hebt.',
                'Drop off and collect your knives by appointment on Gerard Noodtstraat in Utrecht, even if you live outside the city. There’s no drop-off fee. Tell us how many knives you have and when you need them back.',
              )}
            </p>
            <a href={createWhatsAppUrl(t(
              'Hoi Teun en Mike, ik wil graag een afspraak maken om mijn messen in Utrecht te brengen en later op te halen.',
              'Hi Teun and Mike, I’d like to arrange to drop off my knives in Utrecht and collect them later.',
            ))} target="_blank" rel="noopener noreferrer" className="home-button">
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              {t('Plan een afspraak via WhatsApp', 'Book a time via WhatsApp')}
            </a>
          </div>
          <div className="home-photo area-portrait">
            <img
              src="/assets/team/teun-en-mike-samen.webp"
              alt={t("Slijpmaat-oprichters Teun en Mike staan naast elkaar voor een groene haag", 'Slijpmaat founders Teun and Mike stand together in front of a green hedge')}
              width="1100"
              height="730"
              loading="lazy"
            />
            <div className="mates-rays" aria-hidden="true"><i /><i /><i /></div>
            <img className="home-signature" src="/assets/over-ons/mike-en-teun-handtekening.png" width="640" height="160" alt="" />
          </div>
        </div>
      </section>

      <section className="home-block home-faq area-faq">
        <div className="home-width grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <h2>{t('Vragen over ophalen, bezorgen en langsbrengen', 'Questions about collection, delivery and drop-off')}</h2>
          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.q} className="area-answer">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={`servicegebied-faq-${index}`}
                  >
                    <span>{faq.q}</span>
                    <Plus size={20} aria-hidden="true" />
                  </button>
                  <div id={`servicegebied-faq-${index}`} hidden={!isOpen}>
                    <p>{faq.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#FFFFFF" middleColor="#F9E4DE" toColor="#E87B5B" variant="calm" />

      <section id="service-contact" className="relative scroll-mt-20 overflow-hidden bg-[#E87B5B] px-4 pb-24 pt-20 text-[#203728] sm:px-6 sm:pb-32 sm:pt-28 lg:px-8">
        <div className="relative z-10 mx-auto max-w-7xl">
          <h2 className="max-w-5xl font-heading text-4xl font-bold leading-[1.05] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
            {t('Vraag het direct aan je Maat', 'Ask us directly')}
          </h2>
          <p className="mt-6 max-w-4xl text-lg leading-relaxed sm:text-xl">
            {t(
              'Wil je vervoer buiten het vaste bezorggebied aanvragen? Stuur je postcode en het aantal messen via WhatsApp. Dan laten we weten of vervoer mogelijk is en wat het kost.',
              'Need transport outside the regular delivery area? Send us your postcode and the number of knives on WhatsApp. We’ll tell you if we can arrange transport and what it would cost.',
            )}
          </p>

          <div className="mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[72px] items-center justify-between gap-4 rounded-full bg-white px-7 py-4 font-heading text-lg font-bold text-[#3B7F4B] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFF7F3] hover:shadow-lg sm:px-10 sm:text-xl"
            >
              <span>{t('Stuur je Maat een appje', 'Message us on WhatsApp')}</span>
              <MessageCircle className="h-8 w-8 shrink-0 text-[#3B7F4B] transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
            </a>
            <a
              href="tel:+31682074967"
              className="group inline-flex min-h-[72px] items-center justify-between gap-4 rounded-full bg-white px-7 py-4 font-heading text-lg font-bold text-[#3B7F4B] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFF7F3] hover:shadow-lg sm:px-10 sm:text-xl"
            >
              <span>{t('Bel je Maat', 'Call us')}</span>
              <Phone className="h-8 w-8 shrink-0 text-[#3B7F4B] transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <OrganicSectionDivider fromColor="#E87B5B" middleColor="#F9E4DE" toColor="#FFFFFF" variant="scalloped" mirror />
    </div>
  );
};
