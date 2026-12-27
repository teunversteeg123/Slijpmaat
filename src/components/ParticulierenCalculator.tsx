import React, { useState } from 'react';
import { useTranslation } from '../context/language';
import {
  Plus,
  Minus,
  MessageCircle,
  Wrench,
  Check,
  AlertCircle,
  ChevronDown,
  Info,
  MapPin
} from 'lucide-react';
import {
  FREE_DELIVERY_THRESHOLD_CENTS,
  getDeliveryFeeCents,
  getDeliveryZone,
  isValidDutchPostcode,
  normalizeDutchPostcode,
} from '../data/delivery';
import { createWhatsAppUrl } from '../utils/contact';
import { getPrices } from '../data/site-data-en';
import { formatEuro, formatEuroCents as formatMoney } from '../utils/format';
import { useOrderFunnel } from '../hooks/useOrderFunnel';
import { SLIJPMAAT_INFO, STUDENT_PRICE_CENTS } from '../data/siteData';
import { OrderTermsCheckbox } from './order-terms-checkbox';
import { BladeMeasurement } from './blade-measurement';

const SELF_DROPOFF_ADDRESS = SLIJPMAAT_INFO.fullAddress;

export const ParticulierenCalculator: React.FC = () => {
  const { t, language } = useTranslation();
  const formatEuroCents = (cents: number) => formatMoney(cents, language);
  const prices = getPrices(language);
  const chipRepairPrice = formatEuro(prices.chipRepair.price, language);
  const reprofilingPrice = formatEuro(prices.profileRepair.price, language);
  const knifeCategories = [prices.small, prices.normal, prices.large, prices.extraLarge].map((category, index) => ({
    id: index,
    name: index === 3 ? t('Extra groot', category.name) : category.name,
    sizeDesc: category.size,
    basePrice: Math.round(category.price * 100),
    badge: index === 1 ? t('Meest gekozen', 'Most popular') : undefined,
  }));
  const funnel = useOrderFunnel('consumer');
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0]);
  const [isStudent, setIsStudent] = useState<boolean>(false);
  const [wantsLoanKnife, setWantsLoanKnife] = useState(false);
  const [selfDropoff, setSelfDropoff] = useState<boolean>(false);
  const [postcode, setPostcode] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [specialRequest, setSpecialRequest] = useState<string>('');

  const [showMeasureHelp, setShowMeasureHelp] = useState<boolean>(false);
  const [showDamageHelp, setShowDamageHelp] = useState<boolean>(false);
  const [showSpecialRequest, setShowSpecialRequest] = useState<boolean>(false);
  const [errorField, setErrorField] = useState<'knives' | 'postcode' | 'address' | 'name' | 'terms' | null>(null);
  const errors = {
    knives: t('Kies minimaal 1 mes om te laten slijpen.', 'Choose at least one knife to sharpen.'),
    postcode: t('Vul een geldige postcode in, bijvoorbeeld 3513 AB.', 'Enter a valid Dutch postcode, such as 3513 AB.'),
    address: t('Vul je straat en huisnummer in.', 'Enter your street and house number.'),
    name: t('Vul je voor- en achternaam in.', 'Enter your first and last name.'),
  };
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [confirmedNoSerratedKnives, setConfirmedNoSerratedKnives] = useState(false);
  const [showKnifeConfirmationError, setShowKnifeConfirmationError] = useState(false);

  const cleanPostcode = normalizeDutchPostcode(postcode);
  const hasValidPostcode = isValidDutchPostcode(postcode);

  const totalKnives = counts.reduce((sum, c) => sum + c, 0);
  const hasExtraLarge = counts[3] > 0;

  // Sharpening calculation
  const standardSharpeningCents = knifeCategories.reduce((total, cat, idx) => {
    return total + counts[idx] * cat.basePrice;
  }, 0);

  // Student discount for small, normal and large knives
  const studentDiscountCents = isStudent
    ? knifeCategories.slice(0, 3).reduce((total, cat, idx) => {
        const discountPerKnife = Math.max(0, cat.basePrice - STUDENT_PRICE_CENTS);
        return total + counts[idx] * discountPerKnife;
      }, 0)
    : 0;

  const finalSharpeningCents = standardSharpeningCents - studentDiscountCents;

  // Delivery fee calculation
  const deliveryZone = hasValidPostcode ? getDeliveryZone(postcode) : 'outside';
  const isOutsideArea = !selfDropoff && hasValidPostcode && deliveryZone === 'outside';
  const deliveryFeeCents = selfDropoff
    ? 0
    : hasValidPostcode
      ? getDeliveryFeeCents(postcode, finalSharpeningCents, false)
      : null;
  const amountUntilFreeDeliveryCents = Math.max(0, FREE_DELIVERY_THRESHOLD_CENTS - finalSharpeningCents);

  // Format currency
  const updateCount = (idx: number, delta: number) => {
    funnel.select('knife_quantity');
    setCounts((prev) => {
      const next = [...prev];
      next[idx] = Math.max(0, Math.min(99, next[idx] + delta));
      return next;
    });
    setErrorField(null);
  };

  const handleOrderClick = (e: React.MouseEvent) => {
    if (!confirmedNoSerratedKnives || !acceptedTerms) {
      e.preventDefault();
      setErrorField(acceptedTerms ? null : 'terms');
      setShowKnifeConfirmationError(!confirmedNoSerratedKnives);
      if (!confirmedNoSerratedKnives) funnel.invalid('knives');
      document.getElementById(confirmedNoSerratedKnives ? 'calc-order-terms' : 'calc-no-serrated-knives')?.focus();
      return;
    }
    if (totalKnives < 1) {
      e.preventDefault();
      setErrorField('knives');
      funnel.invalid('knives');
      document.getElementById('calculator-knives-heading')?.focus();
      return;
    }
    if (!selfDropoff) {
      if (!hasValidPostcode) {
        e.preventDefault();
        setErrorField('postcode');
        funnel.invalid('postcode');
        document.getElementById('calc-postcode-input')?.focus();
        return;
      }
      if (!address.trim() || address.trim().length < 3) {
        e.preventDefault();
        setErrorField('address');
        funnel.invalid('address');
        document.getElementById('calc-address-input')?.focus();
        return;
      }
    }
    if (!name.trim()) {
      e.preventDefault();
      setErrorField('name');
      funnel.invalid('name');
      document.getElementById('calc-name-input')?.focus();
      return;
    }

    // Build the WhatsApp message
    let deliveryText = t('Postcode nodig', 'Postcode required');
    if (selfDropoff) {
      deliveryText = t('€0,00 (zelf brengen & ophalen)', '€0.00 (drop off and collect in person)');
    } else if (deliveryFeeCents === 0) {
      deliveryText = t('Gratis', 'Free');
    } else if (deliveryFeeCents !== null) {
      deliveryText = formatEuroCents(deliveryFeeCents);
    } else if (isOutsideArea) {
      deliveryText = t('Haal-/brengmogelijkheid en prijs op aanvraag (buiten vast bezorggebied)', 'Collection, delivery and pricing on request (outside the regular delivery area)');
    }

    let totalText = t('Op aanvraag', 'On request');
    if (!hasExtraLarge && deliveryFeeCents !== null && !isOutsideArea) {
      totalText = formatEuroCents(finalSharpeningCents + deliveryFeeCents);
    }

    const lines = [
      t('Hoi Slijpmaat!', 'Hi Slijpmaat!'),
      '',
      t('Ik wil graag een slijpbeurt plannen voor mijn messen:', 'I would like to book a sharpening for my knives:'),
      '',
      `${t('Naam', 'Name')}: ${name.trim()}`,
      `Service: ${selfDropoff ? t('Ik kom zelf langs op afspraak', 'I will drop off my knives by appointment') : t('Ophalen en bezorgen aan huis', 'Home collection and delivery')}`
    ];

    if (!selfDropoff) {
      lines.push(`${t('Adres', 'Address')}: ${address.trim()}`, `Postcode: ${cleanPostcode}`);
    } else {
      lines.push(`${t('Afspraaklocatie', 'Appointment address')}: ${SELF_DROPOFF_ADDRESS}`);
    }

    lines.push('', `${t('Aantal messen', 'Number of knives')}: ${totalKnives}`, `StudentenMaat: ${isStudent ? t('Ja', 'Yes') : t('Nee', 'No')}`);
    lines.push(`${t('Gratis leenmes', 'Free loan knife')}: ${wantsLoanKnife ? t('Ja, 1 leenmes', 'Yes, 1 loan knife') : t('Nee', 'No')}`);

    knifeCategories.forEach((cat, idx) => {
      if (counts[idx] > 0) {
        const itemPrice = idx === 3
          ? t('Op aanvraag', 'On request')
          : formatEuroCents(counts[idx] * cat.basePrice);
        lines.push(`${counts[idx]} × ${cat.name} (${cat.sizeDesc}): ${itemPrice}`);
      }
    });

    lines.push('', `${hasExtraLarge && standardSharpeningCents > 0 ? t('Bekend slijpwerk', 'Itemised sharpening') : t('Messen slijpen', 'Knife sharpening')}: ${hasExtraLarge && standardSharpeningCents === 0 ? t('Op aanvraag', 'On request') : formatEuroCents(standardSharpeningCents)}`);
    if (studentDiscountCents > 0) lines.push(`${t('StudentenMaat voordeel', 'Student discount')}: − ${formatEuroCents(studentDiscountCents)}`);
    if (hasExtraLarge) lines.push(t('Extra groot / ander slijpwerk: prijs op aanvraag, niet inbegrepen in bekend slijpwerk.', 'Extra-large knives or other sharpening work are quoted separately and are not included in the itemised sharpening.'));
    lines.push(
      `${selfDropoff ? t('Zelf brengen & ophalen', 'Drop off and collect in person') : t('Ophalen & bezorgen', 'Collection & delivery')}: ${deliveryText}`,
      `${t('Totaal geschat', 'Estimated total')}: ${totalText}`,
      t('(Eventuele reparaties of chips niet inbegrepen)', '(Any repairs or chip removal are excluded)')
    );

    if (notes.trim()) {
      lines.push('', `${t('Opmerking', 'Note')}: ${notes.trim()}`);
    }

    if (hasExtraLarge && specialRequest.trim()) {
      lines.push('', `${t('Extra groot / ander slijpwerk', 'Extra-large knives or other sharpening work')}: ${specialRequest.trim()}`);
    }

    lines.push(
      '',
      selfDropoff ? t('Wanneer kan ik mijn messen brengen?', 'When can I drop off my knives?') : t('Wanneer kan mijn Maat langskomen?', 'When can you come by?')
    );

    funnel.open('whatsapp');
    window.open(createWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="w-full" onFocusCapture={funnel.start} onClickCapture={funnel.start}>
      <div className="grid grid-cols-1 items-start gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="rounded-[1.75rem] border border-[#d9e1d7] bg-white p-4 shadow-xs sm:p-7 lg:col-span-7">
          <section aria-labelledby="calculator-knives-heading">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E8EFE8] font-heading text-xs font-bold text-[#3B7F4B]">1</span>
                <h3 id="calculator-knives-heading" tabIndex={-1} className="font-heading text-xl font-bold text-[#3B7F4B] sm:text-2xl">{t('Kies je messen', 'Choose your knives')}</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowMeasureHelp(!showMeasureHelp)}
                aria-expanded={showMeasureHelp}
                aria-controls="calculator-measure-help"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-2 text-xs font-bold text-[#3B7F4B] hover:bg-[#E8EFE8]"
              >
                <Info className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">{t('Hoe meet je?', 'How to measure?')}</span>
                <span className="sm:hidden">{t('Meten', 'Measuring')}</span>
              </button>
            </div>

            <div id="calculator-measure-help" className="mt-3" hidden={!showMeasureHelp}>
              <BladeMeasurement compact />
            </div>

            <ul role="list" aria-label={t('Slijptarieven per mes', 'Sharpening prices per knife')} className="mt-3">
              {knifeCategories.slice(0, 3).map((cat, idx) => {
                const count = counts[idx];
                const currentPrice = formatEuroCents(isStudent ? STUDENT_PRICE_CENTS : cat.basePrice);
                return (
                  <li key={cat.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2.5 border-b border-[#d9e1d7] py-3 first:border-t sm:gap-4 sm:py-4">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                        <span className="whitespace-nowrap font-heading text-[13px] font-bold text-[#203728] sm:text-base">{cat.name}</span>
                        {cat.badge && (
                          <span className="whitespace-nowrap rounded-full bg-[#F9E4DE] px-1.5 py-0.5 text-[8px] font-bold tracking-normal text-[#C95E3E]">{cat.badge}</span>
                        )}
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#657068] sm:text-xs">{cat.sizeDesc}</p>
                      <p className="mt-0.5 font-heading text-sm font-bold text-[#3B7F4B]">
                        {currentPrice} <span className="text-[11px] font-medium text-[#657068] sm:text-xs">{t('per mes', 'per knife')}</span>
                        {isStudent && <span className="ml-1 text-[10px] font-medium text-[#657068]">StudentenMaat</span>}
                      </p>
                    </div>

                    <div className="flex items-center overflow-hidden rounded-xl border border-[#d9e1d7] bg-[#FAFAF8]">
                      <button
                        type="button"
                        onClick={() => updateCount(idx, -1)}
                        disabled={count === 0}
                        aria-label={t(`Minder ${cat.name}`, `Remove one ${cat.name.toLowerCase()}`)}
                        className="flex h-10 w-10 items-center justify-center text-[#3B7F4B] hover:bg-[#E8EFE8] disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <output aria-live="polite" className="w-7 text-center font-heading text-sm font-bold text-[#203728]">{count}</output>
                      <button
                        type="button"
                        onClick={() => updateCount(idx, 1)}
                        aria-label={t(`Meer ${cat.name}`, `Add one ${cat.name.toLowerCase()}`)}
                        className="flex h-10 w-10 items-center justify-center text-[#3B7F4B] hover:bg-[#E8EFE8]"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                );
              })}

              <li className="mt-3 rounded-xl border border-[#d9e1d7] bg-[#FAFAF8]">
                <button
                  type="button"
                  onClick={() => setShowSpecialRequest(!showSpecialRequest)}
                  aria-expanded={showSpecialRequest}
                  aria-controls="calculator-special-request"
                  className="flex min-h-12 w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left"
                >
                  <span className="min-w-0">
                    <span className="block font-heading text-sm font-bold text-[#203728]">{t('Vanaf 25 cm of ander slijpwerk', 'Blades 25 cm and up or other sharpening')}</span>
                    <span className="block text-[11px] text-[#657068]">{t('Bijv. een bijl of extra groot mes', 'E.g. an axe or extra-large knife')}</span>
                    <span className="mt-0.5 block font-heading text-sm font-bold text-[#3B7F4B]">{t('Op aanvraag', 'On request')}</span>
                  </span>
                  <ChevronDown className={`h-4 w-4 shrink-0 text-[#3B7F4B] transition-transform ${showSpecialRequest ? 'rotate-180' : ''}`} />
                </button>
                {showSpecialRequest && (
                  <div id="calculator-special-request" className="border-t border-[#d9e1d7] p-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-[#203728]">{t('Aantal', 'Quantity')}</span>
                      <div className="flex items-center overflow-hidden rounded-xl border border-[#d9e1d7] bg-white">
                        <button type="button" onClick={() => updateCount(3, -1)} disabled={counts[3] === 0} aria-label={t('Minder extra groot of ander slijpwerk', 'Remove an extra-large knife or other item')} className="flex h-10 w-10 items-center justify-center text-[#3B7F4B] disabled:opacity-30"><Minus className="h-4 w-4" /></button>
                        <output aria-live="polite" className="w-7 text-center font-heading text-sm font-bold text-[#203728]">{counts[3]}</output>
                        <button type="button" onClick={() => updateCount(3, 1)} aria-label={t('Meer extra groot of ander slijpwerk', 'Add an extra-large knife or other item')} className="flex h-10 w-10 items-center justify-center text-[#3B7F4B]"><Plus className="h-4 w-4" /></button>
                      </div>
                    </div>
                    <label htmlFor="calculator-special-notes" className="mt-3 block text-xs font-semibold text-[#203728]">{t('Wat wil je laten slijpen?', 'What would you like sharpened?')}</label>
                    <textarea id="calculator-special-notes" value={specialRequest} onChange={(e) => setSpecialRequest(e.target.value)} maxLength={500} rows={2} placeholder={t('Beschrijf wat je wilt laten slijpen.', 'Describe what you would like sharpened.')} className="mt-1.5 w-full rounded-xl border border-[#b6c1b6] bg-white p-3 text-sm text-[#203728] placeholder-[#9ca3af] focus:border-[#3B7F4B] focus:outline-none focus:ring-1 focus:ring-[#3B7F4B]" />
                  </div>
                )}
              </li>
            </ul>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-[#d9e1d7] bg-[#FAFAF8] px-3.5 py-2.5 hover:border-[#3B7F4B]/40">
                <input type="checkbox" checked={isStudent} onChange={(e) => { setIsStudent(e.target.checked); funnel.select('student_rate'); }} className="h-5 w-5 shrink-0 rounded accent-[#3B7F4B]" />
                <span className="font-heading text-sm font-bold text-[#203728]">{t('Ik ben een StudentenMaat', 'Apply the StudentenMaat rate')}</span>
              </label>

              <div className="rounded-xl border border-[#d9e1d7] bg-[#FAFAF8]">
                <button type="button" onClick={() => setShowDamageHelp(!showDamageHelp)} aria-expanded={showDamageHelp} aria-controls="calculator-damage-details" className="flex min-h-12 w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-sm font-bold text-[#203728]">
                  <span className="flex items-center gap-2"><Wrench aria-hidden="true" className="h-4 w-4 shrink-0 text-[#3B7F4B]" /><span>{t('Schade of extra wensen?', 'Damage or special requests?')}</span></span>
                  <ChevronDown className={`h-4 w-4 shrink-0 text-[#3B7F4B] transition-transform ${showDamageHelp ? 'rotate-180' : ''}`} />
                </button>
                {showDamageHelp && (
                  <div id="calculator-damage-details" className="border-t border-[#d9e1d7] p-3">
                    <p className="text-xs leading-relaxed text-[#657068]">{t(`Kleine chip +${chipRepairPrice} · nieuw profiel +${reprofilingPrice}. Reparaties bespreken we vooraf.`, `Small chip repair +${chipRepairPrice} · reprofiling +${reprofilingPrice}. We agree repairs with you in advance.`)}</p>
                    <label htmlFor="calculator-damage-notes" className="mt-2.5 block text-xs font-semibold text-[#203728]">{t('Toelichting (optioneel)', 'Notes (optional)')}</label>
                    <textarea id="calculator-damage-notes" value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={500} rows={2} placeholder={t('Bijv. 1 koksmes heeft een chip.', 'E.g. one chef’s knife has a chip.')} className="mt-1.5 w-full rounded-xl border border-[#b6c1b6] bg-white p-3 text-sm text-[#203728] placeholder-[#9ca3af] focus:border-[#3B7F4B] focus:outline-none focus:ring-1 focus:ring-[#3B7F4B]" />
                  </div>
                )}
              </div>
            </div>

            <label className="mt-2 flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-[#d9e1d7] bg-[#FAFAF8] px-3.5 py-2.5 hover:border-[#3B7F4B]/40 has-checked:bg-[#E8EFE8]">
              <input type="checkbox" checked={wantsLoanKnife} onChange={event => setWantsLoanKnife(event.target.checked)} className="h-5 w-5 shrink-0 rounded accent-[#3B7F4B]" />
              <span>
                <span className="block font-heading text-sm font-bold text-[#203728]">{t('Ja, ik wil een gratis leenmes', 'Yes, I’d like a free loan knife')}</span>
                <span className="block text-xs text-[#657068]">{t('Maximaal 1 per bestelling.', 'Limit of 1 per order.')}</span>
              </span>
            </label>
            <p className="mt-3 text-xs font-semibold text-[#657068]">{t('We slijpen alleen gladde messen, dus geen kartelmessen.', 'We sharpen plain-edge knives only.')}</p>
          </section>

          <section aria-labelledby="calculator-delivery-heading" className="mt-5 border-t border-[#d9e1d7] pt-5 sm:mt-7 sm:pt-7">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E8EFE8] font-heading text-xs font-bold text-[#3B7F4B]">2</span>
              <h3 id="calculator-delivery-heading" className="font-heading text-xl font-bold text-[#3B7F4B] sm:text-2xl">{t('Ophalen of langskomen?', 'Collection or drop-off?')}</h3>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <button type="button" aria-pressed={!selfDropoff} onClick={() => { setSelfDropoff(false); setErrorField(null); funnel.select('service'); }} className={`min-h-[68px] rounded-2xl border-2 p-3 text-left ${!selfDropoff ? 'border-[#3B7F4B] bg-[#E8EFE8]/60' : 'border-[#d9e1d7] bg-white'}`}>
                <span className="flex items-start justify-between gap-1 font-heading text-sm font-bold text-[#203728]">{t('Ophalen & bezorgen', 'Collection & delivery')}{!selfDropoff && <Check className="h-4 w-4 shrink-0 text-[#3B7F4B]" />}</span>
                <span className="mt-1 block text-[10px] leading-snug text-[#657068] sm:text-xs">{t('Gratis vanaf €35', 'Free on orders of €35 or more')}</span>
              </button>
              <button type="button" aria-pressed={selfDropoff} onClick={() => { setSelfDropoff(true); setErrorField(null); funnel.select('service'); }} className={`min-h-[68px] rounded-2xl border-2 p-3 text-left ${selfDropoff ? 'border-[#3B7F4B] bg-[#E8EFE8]/60' : 'border-[#d9e1d7] bg-white'}`}>
                <span className="flex items-start justify-between gap-1 font-heading text-sm font-bold text-[#203728]">{t('Zelf langskomen', 'Drop off in person')}{selfDropoff && <Check className="h-4 w-4 shrink-0 text-[#3B7F4B]" />}</span>
                <span className="mt-1 block text-[10px] leading-snug text-[#657068] sm:text-xs">{t('Op afspraak · gratis', 'By appointment · free')}</span>
              </button>
            </div>

            {!selfDropoff ? (
              <div className="mt-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="calc-postcode-input" className="mb-1 block text-xs font-bold text-[#203728]">Postcode</label>
                    <input id="calc-postcode-input" type="text" value={postcode} onChange={(e) => { setPostcode(e.target.value); setErrorField(null); }} maxLength={7} autoComplete="postal-code" placeholder="3513 AB" className="w-full rounded-xl border border-[#b6c1b6] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#203728] placeholder-[#9ca3af] focus:border-[#3B7F4B] focus:outline-none focus:ring-1 focus:ring-[#3B7F4B]" />
                  </div>
                  <div>
                    <label htmlFor="calc-address-input" className="mb-1 block text-xs font-bold text-[#203728]">{t('Straat en huisnummer', 'Street and house number')}</label>
                    <input id="calc-address-input" type="text" value={address} onChange={(e) => setAddress(e.target.value)} maxLength={100} autoComplete="street-address" placeholder="Oudegracht 120" className="w-full rounded-xl border border-[#b6c1b6] bg-white px-3.5 py-2.5 text-sm text-[#203728] placeholder-[#9ca3af] focus:border-[#3B7F4B] focus:outline-none focus:ring-1 focus:ring-[#3B7F4B]" />
                  </div>
                </div>

                <div aria-live="polite" className="mt-2.5 rounded-xl bg-[#FAFAF8] px-3 py-2.5 text-xs leading-relaxed text-[#203728]">
                  {!cleanPostcode || cleanPostcode.length < 4 ? (
                    <span className="text-[#657068]">{t('Vul je postcode in voor het bezorgtarief.', 'Enter your postcode to see the delivery fee.')}</span>
                  ) : !hasValidPostcode ? (
                    <span className="font-medium text-[#C95E3E]">{t('Vul een geldige postcode in, bijvoorbeeld 3513 AB.', 'Enter a valid Dutch postcode, such as 3513 AB.')}</span>
                  ) : isOutsideArea ? (
                    <span className="font-medium text-[#C95E3E]">{t('Buiten het vaste bezorggebied: mogelijkheid en prijs op aanvraag.', 'Outside our regular delivery area. Ask us about options and pricing.')}</span>
                  ) : deliveryFeeCents === 0 ? (
                    <span className="flex items-center gap-1.5 font-bold text-[#3B7F4B]"><Check className="h-4 w-4" />{t('Ophalen en terugbrengen is gratis.', 'Collection and return delivery are free.')}</span>
                  ) : (
                    <span><strong>{formatEuroCents(deliveryFeeCents!)}</strong>{t(' voor ophalen en terugbrengen. ', ' for collection and return delivery. ')}<span className="font-semibold text-[#3B7F4B]">{t(`Nog ${formatEuroCents(amountUntilFreeDeliveryCents)} tot gratis bezorging.`, `Spend ${formatEuroCents(amountUntilFreeDeliveryCents)} more for free delivery.`)}</span></span>
                  )}
                </div>
              </div>
            ) : (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-[#E8EFE8]/60 px-3.5 py-3 text-sm text-[#203728]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#3B7F4B]" aria-hidden="true" />
                <span><strong>{t('Afspraaklocatie:', 'Appointment address:')}</strong><br />{SELF_DROPOFF_ADDRESS}</span>
              </div>
            )}

            <div className="mt-3">
              <label htmlFor="calc-name-input" className="mb-1 block text-xs font-bold text-[#203728]">{t('Voor- en achternaam', 'First and last name')}</label>
              <input id="calc-name-input" type="text" value={name} onChange={(e) => setName(e.target.value)} maxLength={80} autoComplete="name" placeholder="Sophie de Vries" className="w-full rounded-xl border border-[#b6c1b6] bg-white px-3.5 py-2.5 text-sm text-[#203728] placeholder-[#9ca3af] focus:border-[#3B7F4B] focus:outline-none focus:ring-1 focus:ring-[#3B7F4B]" />
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:col-span-5" aria-labelledby="calculator-summary-heading">
          <div className="overflow-hidden rounded-[1.75rem] border border-[#d9e1d7] bg-[#FAFAF8] p-4 shadow-sm sm:p-6 lg:p-7">
            <div className="flex items-center justify-between border-b border-[#d9e1d7] pb-3">
              <h3 id="calculator-summary-heading" className="font-heading text-xl font-bold text-[#3B7F4B]">{t('Jouw slijpbeurt', 'Your sharpening order')}</h3>
              <span className="rounded-full bg-[#E8EFE8] px-2.5 py-1 text-xs font-bold text-[#3B7F4B]">{totalKnives} {totalKnives === 1 ? t('mes', 'knife') : t('messen', 'knives')}</span>
            </div>

            <div className="space-y-2 border-b border-[#d9e1d7] py-4 text-sm">
              {totalKnives === 0 ? (
                <p className="text-xs italic text-[#9ca3af]">{t('Kies minimaal één mes om je prijs te zien.', 'Choose at least one knife to see your price.')}</p>
              ) : knifeCategories.map((cat, idx) => {
                if (counts[idx] === 0) return null;
                const itemPrice = idx === 3 ? t('Op aanvraag', 'On request') : formatEuroCents(counts[idx] * cat.basePrice);
                return (
                  <div key={cat.id} className="flex items-center justify-between gap-3 text-xs sm:text-sm">
                    <span className="font-medium text-[#203728]">{counts[idx]} × {cat.name}</span>
                    <span className="font-heading font-semibold text-[#3B7F4B]">{itemPrice}</span>
                  </div>
                );
              })}
            </div>

            <div className="space-y-2.5 py-4 text-xs sm:text-sm">
              <div className="flex items-center justify-between gap-3"><span className="text-[#657068]">{hasExtraLarge && standardSharpeningCents > 0 ? t('Bekend slijpwerk', 'Itemised sharpening') : t('Messen slijpen', 'Knife sharpening')}</span><span className="font-heading font-bold text-[#203728]">{hasExtraLarge && standardSharpeningCents === 0 ? t('Op aanvraag', 'On request') : formatEuroCents(standardSharpeningCents)}</span></div>
              {wantsLoanKnife && totalKnives > 0 && (
                <div className="flex items-center justify-between gap-3 text-[#3B7F4B]"><span>{t('1 × leenmes', '1 × loan knife')}</span><strong>{t('Gratis', 'Free')}</strong></div>
              )}
              {isStudent && studentDiscountCents > 0 && (
                <div className="flex items-center justify-between gap-3 text-[#C95E3E]"><span>{t('StudentenMaat voordeel', 'Student discount')}</span><span className="font-heading font-bold">− {formatEuroCents(studentDiscountCents)}</span></div>
              )}
              <div className="flex items-center justify-between gap-3"><span className="text-[#657068]">{selfDropoff ? t('Zelf langskomen', 'Drop off in person') : t('Ophalen & bezorgen', 'Collection & delivery')}</span><span className="font-heading font-bold text-[#203728]">{selfDropoff ? t('Gratis', 'Free') : deliveryFeeCents === null ? (isOutsideArea ? t('Op aanvraag', 'On request') : t('Postcode nodig', 'Postcode required')) : deliveryFeeCents === 0 ? t('Gratis', 'Free') : formatEuroCents(deliveryFeeCents)}</span></div>
            </div>

            <div className="rounded-2xl border border-[#d9e1d7] bg-white p-4">
              <span className="block text-xs font-semibold text-[#657068]">{hasExtraLarge || isOutsideArea ? t('Prijs op aanvraag', 'Price on request') : selfDropoff ? t('Totaal slijpbeurt', 'Sharpening total') : deliveryFeeCents === null ? t('Totaal excl. bezorging', 'Total excl. delivery') : t('Totaal incl. bezorging', 'Total incl. delivery')}</span>
              <strong className="font-heading text-3xl font-bold text-[#3B7F4B] sm:text-4xl">{hasExtraLarge || isOutsideArea ? t('Op aanvraag', 'On request') : formatEuroCents(finalSharpeningCents + (deliveryFeeCents || 0))}</strong>
              {hasExtraLarge ? <p className="mt-2 text-xs leading-relaxed text-[#657068]">{t('Afwijkend slijpwerk wordt apart geprijsd. Bekende regelprijzen blijven hierboven zichtbaar.', 'We quote special sharpening separately. Itemised prices are shown above.')}</p> : null}
              <p className="mt-2 text-xs leading-relaxed text-[#657068]">{t('Eventuele reparaties of chips niet inbegrepen. We bespreken de kosten vooraf.', 'Repairs and chip removal are priced separately. We agree the cost with you in advance.')}</p>
            </div>

            {errorField && errorField !== 'terms' && (
              <div role="alert" className="mt-3 flex items-center gap-2 rounded-xl bg-[#FFF3F1] p-3 text-xs font-semibold text-[#8B2921]"><AlertCircle className="h-4 w-4 shrink-0" /><span>{errors[errorField]}</span></div>
            )}

            <div className={`mt-4 rounded-xl border px-3 ${showKnifeConfirmationError ? 'border-red-600 bg-[#FFF3F1] text-[#8B2921]' : 'border-[#d9e1d7] bg-white text-[#203728]'}`}>
              <label htmlFor="calc-no-serrated-knives" className="flex min-h-11 cursor-pointer items-center gap-2.5 py-2 text-[0.625rem] leading-snug font-semibold">
                <input
                  id="calc-no-serrated-knives"
                  type="checkbox"
                  required
                  checked={confirmedNoSerratedKnives}
                  aria-invalid={showKnifeConfirmationError || undefined}
                  aria-describedby={showKnifeConfirmationError ? 'calc-no-serrated-knives-error' : undefined}
                  onChange={(event) => {
                    setConfirmedNoSerratedKnives(event.target.checked);
                    setShowKnifeConfirmationError(false);
                  }}
                  className="size-4 shrink-0 accent-[#3B7F4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                />
                {t('Ik heb gecontroleerd dat mijn bestelling geen kartelmessen bevat en mijn messen nagekeken op eventuele schade.', 'I’ve checked that my order contains no serrated knives and inspected my knives for any damage.')}
              </label>
              {showKnifeConfirmationError && (
                <p id="calc-no-serrated-knives-error" role="alert" className="pb-2 text-xs font-semibold">{t('Vink dit aan om verder te gaan.', 'Tick this box to continue.')}</p>
              )}
            </div>
            <OrderTermsCheckbox
              id="calc-order-terms"
              checked={acceptedTerms}
              invalid={errorField === 'terms'}
              onChange={(checked) => {
                setAcceptedTerms(checked);
                if (errorField === 'terms') setErrorField(null);
              }}
            />
            <button type="button" onClick={handleOrderClick} className="group mt-4 inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[#3B7F4B] px-4 py-3.5 font-heading text-sm font-bold text-white shadow-md outline-[#203728] transition hover:bg-[#315F3B] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-3 active:scale-[0.98] sm:text-base">
              <MessageCircle className="h-5 w-5 shrink-0 transition-transform group-hover:scale-110" />
              <span>{t('Bestellen via WhatsApp', 'Order via WhatsApp')}</span>
            </button>
            <p className="mt-2.5 text-center text-xs text-[#657068]">{t('Je verstuurt het bericht zelf via WhatsApp. We reageren binnen twee uur.', 'Send your message in WhatsApp. We reply within two hours.')}</p>
          </div>
        </aside>
      </div>
    </div>
  );
};
