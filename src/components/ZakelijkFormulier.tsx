import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from '../context/language';
import { AlertCircle, Check, ChevronDown, Mail, MapPin, MessageCircle, ReceiptText } from 'lucide-react';
import { getDeliveryZone, isValidDutchPostcode, normalizeDutchPostcode } from '../data/delivery';
import { SLIJPMAAT_INFO } from '../data/siteData';
import { isLocalHorecaSlug, localHorecaPath, type LocalHorecaSlug } from '../data/local-horeca';
import { createWhatsAppUrl } from '../utils/contact';
import { isValidContactPhone } from '../utils/validation';
import { useOrderFunnel } from '../hooks/useOrderFunnel';
import { OrderTermsCheckbox } from './order-terms-checkbox';

type ServiceType = 'bezorging' | 'langskomen';

const MAX_LOAN_KNIVES = 10;
const ESTIMATE_OPTIONS = [
  { value: '0 tot 10 messen', english: '0 to 10 knives', recommended: false },
  { value: '10 tot 20 messen', english: '10 to 20 knives', recommended: true },
  { value: '20 tot 40 messen', english: '20 to 40 knives', recommended: false },
  { value: '40+ messen', english: '40+ knives', recommended: false },
];
const FIELD_IDS = {
  company: 'zakelijk-restaurant',
  contact: 'zakelijk-contact',
  phone: 'zakelijk-phone',
  estimate: 'zakelijk-estimate',
  postcode: 'zakelijk-postcode',
  address: 'zakelijk-address',
} as const;
type RequestField = keyof typeof FIELD_IDS;
const SELF_DROPOFF_ADDRESS = SLIJPMAAT_INFO.fullAddress;

const getLandingSource = () => {
  const source = new URLSearchParams(window.location.search).get('herkomst');
  return source && isLocalHorecaSlug(source) ? source : null;
};

export const ZakelijkFormulier: React.FC<{ sourceSlug?: LocalHorecaSlug }> = ({ sourceSlug }) => {
  const { language, t } = useTranslation();
  const estimateMenuRef = useRef<HTMLDivElement>(null);
  const estimateButtonRef = useRef<HTMLButtonElement>(null);
  const [estimateOpen, setEstimateOpen] = useState(false);
  const [activeEstimate, setActiveEstimate] = useState(0);
  const funnel = useOrderFunnel('business');
  const [restaurantName, setRestaurantName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedEstimate, setSelectedEstimate] = useState('');
  const estimateOption = ESTIMATE_OPTIONS.find((option) => option.value === selectedEstimate);
  const estimateLabel = estimateOption ? t(estimateOption.value, estimateOption.english) : '';
  const [notes, setNotes] = useState('');
  const [loanRequest, setLoanRequest] = useState<{ chefs: number; knives: number } | null>(null);
  const chefLabel = t('Aantal koks', 'Number of chefs');
  const loanLabel = t('Leenmessen aangevraagd', 'Loan knives requested');
  const [serviceType, setServiceType] = useState<ServiceType>(sourceSlug ? 'langskomen' : 'bezorging');
  const [postcode, setPostcode] = useState('');
  const [address, setAddress] = useState('');
  const [errorField, setErrorField] = useState<RequestField | 'terms' | null>(null);
  const errors = {
    company: t('Vul de naam van jullie restaurant of zaak in.', 'Enter the name of your restaurant or business.'),
    contact: t('Vul de naam van de contactpersoon in.', 'Enter the contact person’s name.'),
    phone: t('Vul een geldig telefoonnummer in, bijvoorbeeld 06 12 34 56 78 of +31 6 12 34 56 78.', 'Enter a valid phone number, such as 06 12 34 56 78 or +31 6 12 34 56 78.'),
    estimate: t('Selecteer een schatting van het aantal messen.', 'Select the estimated number of knives.'),
    postcode: t('Vul een geldige postcode in, bijvoorbeeld 3513 AB.', 'Enter a valid Dutch postcode, such as 3513 AB.'),
    address: t('Vul de straat en het huisnummer van jullie zaak in.', 'Enter the street and number of your business.'),
  };
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [confirmedNoSerratedKnives, setConfirmedNoSerratedKnives] = useState(false);
  const [showKnifeConfirmationError, setShowKnifeConfirmationError] = useState(false);

  const cleanPostcode = normalizeDutchPostcode(postcode);
  const hasValidPostcode = isValidDutchPostcode(postcode);
  const deliveryZone = hasValidPostcode ? getDeliveryZone(postcode) : 'outside';
  const isOutsideArea = hasValidPostcode && deliveryZone === 'outside';

  useEffect(() => {
    // Keep supporting previously shared links to /horeca/?herkomst=… .
    if (!sourceSlug && getLandingSource()) setServiceType('langskomen');
  }, [sourceSlug]);

  useEffect(() => {
    if (!estimateOpen) return;
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !estimateMenuRef.current?.contains(event.target)) setEstimateOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [estimateOpen]);

  const chooseEstimate = (index: number) => {
    setSelectedEstimate(ESTIMATE_OPTIONS[index].value);
    setActiveEstimate(index);
    setErrorField(null);
    setEstimateOpen(false);
    estimateButtonRef.current?.focus();
    funnel.select('estimate_band');
  };

  const handleEstimateKey = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'Escape' || event.key === 'Tab') {
      setEstimateOpen(false);
      if (event.key === 'Escape') event.preventDefault();
      return;
    }
    if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
      event.preventDefault();
      const selectedIndex = Math.max(0, ESTIMATE_OPTIONS.findIndex((option) => option.value === selectedEstimate));
      const currentIndex = estimateOpen ? activeEstimate : selectedIndex;
      let nextIndex = selectedIndex;
      if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = ESTIMATE_OPTIONS.length - 1;
      else if (estimateOpen) nextIndex = Math.max(0, Math.min(ESTIMATE_OPTIONS.length - 1, currentIndex + (event.key === 'ArrowDown' ? 1 : -1)));
      setActiveEstimate(nextIndex);
      setEstimateOpen(true);
    } else if ((event.key === 'Enter' || event.key === ' ') && estimateOpen) {
      event.preventDefault();
      chooseEstimate(activeEstimate);
    } else if (/^[124]$/.test(event.key)) {
      event.preventDefault();
      setActiveEstimate(event.key === '1' ? 1 : event.key === '2' ? 2 : 3);
      setEstimateOpen(true);
    } else if (event.key === '0') {
      event.preventDefault();
      setActiveEstimate(0);
      setEstimateOpen(true);
    }
  };

  const focusWithError = (field: RequestField) => {
    setErrorField(field);
    funnel.invalid(field);
    document.getElementById(FIELD_IDS[field])?.focus();
    return null;
  };

  const buildMessageLines = (): string[] | null => {
    if (!restaurantName.trim()) return focusWithError('company');
    if (!contactPerson.trim()) return focusWithError('contact');
    if (!isValidContactPhone(phone)) return focusWithError('phone');
    if (!selectedEstimate) return focusWithError('estimate');
    if (serviceType === 'bezorging' && !hasValidPostcode) return focusWithError('postcode');
    if (serviceType === 'bezorging' && !address.trim()) return focusWithError('address');

    const messageLines = [
      t('Hoi Teun en Mike (Slijpmaat),', 'Hi Teun and Mike at Slijpmaat,'),
      '',
      t('Wij willen graag een offerte voor het slijpen van onze horecamessen:', 'We would like a quote for sharpening our kitchen knives:'),
      '',
      `• ${t('Restaurant / zaak', 'Restaurant / business')}: ${restaurantName.trim()}`,
      `• ${t('Contactpersoon', 'Contact person')}: ${contactPerson.trim()}`,
      `• ${t('Telefoonnummer', 'Phone number')}: ${phone.trim()}`,
      `• ${t('Aantal messen (schatting)', 'Estimated number of knives')}: ${estimateLabel}`,
      `• ${t('Gewenste service', 'Preferred service')}: ${serviceType === 'bezorging' ? t('Ophalen en bezorgen in Utrecht', 'Collection and delivery in Utrecht') : t('Zelf langsbrengen op afspraak', 'Drop off in person by appointment')}`,
    ];

    if (serviceType === 'bezorging') messageLines.push(`• ${t('Adres', 'Address')}: ${address.trim()}, ${cleanPostcode}`);
    else messageLines.push(`• ${t('Afspraaklocatie', 'Appointment address')}: ${SELF_DROPOFF_ADDRESS}`);
    if (loanRequest) {
      messageLines.push(`• ${chefLabel}: ${loanRequest.chefs}`, `• ${loanLabel}: ${loanRequest.knives}`);
    }
    if (notes.trim()) messageLines.push('', `${t('Opmerkingen / planning', 'Notes / timing')}: ${notes.trim()}`);
    messageLines.push('', t('Kunnen jullie ons een voorstel inclusief btw en een planning sturen?', 'Could you send a quote including VAT and let us know your availability?'), t('Alvast bedankt!', 'Thanks in advance!'));
    return messageLines;
  };

  const openRequest = (contactMethod: 'whatsapp' | 'email') => {
    if (!confirmedNoSerratedKnives) {
      setErrorField(null);
      setShowKnifeConfirmationError(true);
      document.getElementById('zakelijk-no-serrated-knives')?.focus();
      return;
    }
    if (!acceptedTerms) {
      setErrorField('terms');
      document.getElementById('zakelijk-order-terms')?.focus();
      return;
    }
    const messageLines = buildMessageLines();
    if (!messageLines) return;
    setErrorField(null);
    const source = sourceSlug ?? getLandingSource();
    const landingPath = source ? localHorecaPath(source, language) : undefined;
    if (landingPath) messageLines.push('', `${t('Herkomstpagina', 'Landing page')}: ${landingPath}`);
    funnel.open(contactMethod, landingPath);

    if (contactMethod === 'whatsapp') {
      window.open(createWhatsAppUrl(messageLines.join('\n')), '_blank', 'noopener,noreferrer');
      return;
    }
    const subject = encodeURIComponent(`${t('Horecaofferte Slijpmaat', 'Slijpmaat restaurant quote')} - ${restaurantName.trim()}`);
    const body = encodeURIComponent(messageLines.join('\n'));
    window.location.href = `mailto:${SLIJPMAAT_INFO.email}?subject=${subject}&body=${body}`;
  };

  const inputClass = 'w-full rounded-xl border border-[#b6c1b6] bg-white px-3.5 py-2.5 text-sm text-[#203728] placeholder-[#9ca3af] focus:border-[#3B7F4B] focus:outline-none focus:ring-1 focus:ring-[#3B7F4B]';

  return (
    <div className="w-full" data-landing-path={sourceSlug && localHorecaPath(sourceSlug, language)} onFocusCapture={funnel.start} onClickCapture={funnel.start}>
      <div className="grid grid-cols-1 items-start gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="rounded-[1.75rem] border border-[#d9e1d7] bg-white p-4 shadow-xs sm:p-7 lg:col-span-7">
          <section aria-labelledby="business-contact-heading">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E8EFE8] font-heading text-xs font-bold text-[#3B7F4B]">1</span>
              <h3 id="business-contact-heading" className="font-heading text-xl font-bold text-[#3B7F4B] sm:text-2xl">{t('Jouw zaak & contact', 'Business & contact details')}</h3>
            </div>
            <div className="mt-4 space-y-3">
              <div>
                <label htmlFor="zakelijk-restaurant" className="mb-1 block text-xs font-bold text-[#203728]">{t('Restaurant / zaak', 'Restaurant / business')}</label>
                <input id="zakelijk-restaurant" type="text" required autoComplete="organization" value={restaurantName} onChange={(event) => { setRestaurantName(event.target.value); setErrorField(null); }} placeholder="Bistro De Gracht" className={inputClass} />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="zakelijk-contact" className="mb-1 block text-xs font-bold text-[#203728]">{t('Contactpersoon', 'Contact person')}</label>
                  <input id="zakelijk-contact" type="text" required autoComplete="name" value={contactPerson} onChange={(event) => { setContactPerson(event.target.value); setErrorField(null); }} placeholder="Dennis de Vries" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="zakelijk-phone" className="mb-1 block text-xs font-bold text-[#203728]">{t('Telefoonnummer', 'Phone number')}</label>
                  <input id="zakelijk-phone" type="tel" required autoComplete="tel" value={phone} onChange={(event) => { setPhone(event.target.value); setErrorField(null); }} placeholder="06 12 34 56 78" className={inputClass} />
                </div>
              </div>
            </div>
          </section>

          <section aria-labelledby="business-estimate-heading" className="mt-5 border-t border-[#d9e1d7] pt-5 sm:mt-7 sm:pt-7">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E8EFE8] font-heading text-xs font-bold text-[#3B7F4B]">2</span>
              <h3 id="business-estimate-heading" className="font-heading text-xl font-bold text-[#3B7F4B] sm:text-2xl">{t('Aantal messen & planning', 'Knife quantity & timing')}</h3>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <label id="zakelijk-estimate-label" htmlFor="zakelijk-estimate" className="mb-1 block text-xs font-bold text-[#203728]">{t('Geschat aantal messen', 'Estimated number of knives')}</label>
                <div ref={estimateMenuRef} className="relative" onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setEstimateOpen(false); }}>
                  <button
                    ref={estimateButtonRef}
                    type="button"
                    role="combobox"
                    id="zakelijk-estimate"
                    aria-labelledby="zakelijk-estimate-label zakelijk-estimate-value"
                    aria-haspopup="listbox"
                    aria-expanded={estimateOpen}
                    aria-controls={estimateOpen ? 'zakelijk-estimate-options' : undefined}
                    aria-activedescendant={estimateOpen ? `zakelijk-option-${activeEstimate}` : undefined}
                    onKeyDown={handleEstimateKey}
                    onClick={() => { setActiveEstimate(Math.max(0, ESTIMATE_OPTIONS.findIndex((option) => option.value === selectedEstimate))); setEstimateOpen(!estimateOpen); }}
                    className={`${inputClass} flex min-h-11 cursor-pointer items-center justify-between gap-3 text-left font-semibold`}
                  >
                    <span id="zakelijk-estimate-value">{estimateLabel || t('Selecteer aantal messen', 'Select number of knives')}</span>
                    <ChevronDown className={`h-4 w-4 shrink-0 text-[#3B7F4B] transition-transform ${estimateOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>
                  {estimateOpen ? <div id="zakelijk-estimate-options" role="listbox" aria-labelledby="zakelijk-estimate-label" className="absolute z-20 mt-1 w-full overflow-hidden rounded-xl border border-[#b6c1b6] bg-white p-1 shadow-lg">
                    {ESTIMATE_OPTIONS.map((option, index) => (
                      <div
                        key={option.value}
                        id={`zakelijk-option-${index}`}
                        role="option"
                        aria-selected={selectedEstimate === option.value}
                        onPointerMove={() => setActiveEstimate(index)}
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={() => chooseEstimate(index)}
                        className={`flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition ${activeEstimate === index ? 'bg-[#E8EFE8]' : ''} ${selectedEstimate === option.value ? 'font-bold text-[#3B7F4B]' : 'font-medium text-[#203728]'}`}
                      >
                        <span>{t(option.value, option.english)}</span>
                        <span className="flex shrink-0 items-center gap-1.5">
                          {option.recommended ? <span className="rounded-full bg-[#E87B5B] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">{t('Meest gekozen', 'Most popular')}</span> : null}
                          {selectedEstimate === option.value ? <Check className="h-4 w-4 text-[#3B7F4B]" aria-hidden="true" /> : null}
                        </span>
                      </div>
                    ))}
                  </div> : null}
                </div>
              </div>
              <div>
                <label htmlFor="zakelijk-notes" className="mb-1 block text-xs font-bold text-[#203728]">{t('Opmerking voor planning', 'Scheduling notes')}</label>
                <textarea id="zakelijk-notes" rows={1} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder={t('Gewenste dag of bijzonderheden', 'Preferred day or special requests')} className={`${inputClass} block min-h-11 resize-y`} />
              </div>
            </div>
            <div className="mt-3 rounded-xl border border-[#d9e1d7] bg-[#FAFAF8] px-3.5">
              <label className="flex min-h-12 cursor-pointer items-center gap-2.5 py-2 font-heading text-sm font-bold text-[#203728]">
                <input type="checkbox" className="h-5 w-5 shrink-0 accent-[#3B7F4B]" checked={!!loanRequest}
                  onChange={(event) => setLoanRequest(event.target.checked ? { chefs: 1, knives: 1 } : null)} />
                {t('Ik wil leenmessen', 'I’d like to borrow knives')}
                <span className="rounded-full bg-[#E8EFE8] px-2 py-1 text-xs text-[#3B7F4B]">{t('Gratis', 'Free')}</span>
              </label>
              {loanRequest && (
                <div className="grid gap-3 pb-3.5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="zakelijk-chefs" className="mb-1 block text-xs font-bold text-[#203728]">{chefLabel}</label>
                    <select id="zakelijk-chefs" className={inputClass} value={loanRequest.chefs} onChange={(event) => {
                      const chefs = Number(event.target.value);
                      setLoanRequest({ chefs, knives: Math.min(chefs, loanRequest.knives) });
                    }}>
                      {Array.from({ length: 10 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="zakelijk-loan-knives" className="mb-1 block text-xs font-bold text-[#203728]">{t('Gewenst aantal leenmessen', 'How many knives would you like to borrow?')}</label>
                    <select id="zakelijk-loan-knives" className={inputClass} value={loanRequest.knives}
                      onChange={(event) => setLoanRequest({ ...loanRequest, knives: Number(event.target.value) })}>
                      {Array.from({ length: Math.min(loanRequest.chefs, MAX_LOAN_KNIVES) }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
                    </select>
                  </div>
                  <p className="text-xs leading-relaxed text-[#657068] sm:col-span-2">
                    {t(`Je kunt één leenmes per kok aanvragen, tot ${MAX_LOAN_KNIVES} per bestelling. We stemmen het aantal af op je slijpbeurt en bevestigen het in de offerte.`,
                      `Request one knife per chef, up to ${MAX_LOAN_KNIVES} per order. We’ll confirm how many we can lend you in your quote based on your order size.`)}
                  </p>
                </div>
              )}
            </div>
          </section>

          <section aria-labelledby="business-delivery-heading" className="mt-5 border-t border-[#d9e1d7] pt-5 sm:mt-7 sm:pt-7">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E8EFE8] font-heading text-xs font-bold text-[#3B7F4B]">3</span>
              <h3 id="business-delivery-heading" className="font-heading text-xl font-bold text-[#3B7F4B] sm:text-2xl">{t('Ophalen of langskomen?', 'Collection or drop-off?')}</h3>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <button type="button" aria-pressed={serviceType === 'bezorging'} onClick={() => { setServiceType('bezorging'); setErrorField(null); funnel.select('service'); }} className={`min-h-[68px] rounded-2xl border-2 p-3 text-left ${serviceType === 'bezorging' ? 'border-[#3B7F4B] bg-[#E8EFE8]/60' : 'border-[#d9e1d7] bg-white'}`}>
                <span className="flex items-start justify-between gap-1 font-heading text-sm font-bold text-[#203728]">{t('Ophalen & bezorgen', 'Collection & delivery')}{serviceType === 'bezorging' ? <Check className="h-4 w-4 shrink-0 text-[#3B7F4B]" aria-hidden="true" /> : null}</span>
                <span className="mt-1 block text-[10px] leading-snug text-[#657068] sm:text-xs">{t('Bezorgservice Utrecht', 'Collection and delivery in Utrecht')}</span>
              </button>
              <button type="button" aria-pressed={serviceType === 'langskomen'} onClick={() => { setServiceType('langskomen'); setErrorField(null); funnel.select('service'); }} className={`min-h-[68px] rounded-2xl border-2 p-3 text-left ${serviceType === 'langskomen' ? 'border-[#3B7F4B] bg-[#E8EFE8]/60' : 'border-[#d9e1d7] bg-white'}`}>
                <span className="flex items-start justify-between gap-1 font-heading text-sm font-bold text-[#203728]">{t('Zelf langskomen', 'Drop off in Utrecht')}{serviceType === 'langskomen' ? <Check className="h-4 w-4 shrink-0 text-[#3B7F4B]" aria-hidden="true" /> : null}</span>
                <span className="mt-1 block text-[10px] leading-snug text-[#657068] sm:text-xs">{t('Op afspraak · gratis', 'By appointment · free')}</span>
              </button>
            </div>

            {serviceType === 'bezorging' ? (
              <div className="mt-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="zakelijk-postcode" className="mb-1 block text-xs font-bold text-[#203728]">Postcode</label>
                    <input id="zakelijk-postcode" type="text" required maxLength={7} autoComplete="postal-code" value={postcode} onChange={(event) => { setPostcode(event.target.value); setErrorField(null); }} placeholder="3513 AB" className={`${inputClass} font-semibold`} />
                  </div>
                  <div>
                    <label htmlFor="zakelijk-address" className="mb-1 block text-xs font-bold text-[#203728]">{t('Straat en huisnummer', 'Street and house number')}</label>
                    <input id="zakelijk-address" type="text" required maxLength={100} autoComplete="street-address" value={address} onChange={(event) => { setAddress(event.target.value); setErrorField(null); }} placeholder="Oudegracht 120" className={inputClass} />
                  </div>
                </div>
                <div aria-live="polite" className="mt-2.5 rounded-xl bg-[#FAFAF8] px-3 py-2.5 text-xs leading-relaxed text-[#203728]">
                  {!cleanPostcode || cleanPostcode.length < 4 ? <span className="text-[#657068]">{t('Vul de postcode van jullie zaak in voor de bezorgmogelijkheid.', 'Enter your business postcode to check availability.')}</span> : !hasValidPostcode ? <span className="font-medium text-[#C95E3E]">{t('Vul een geldige postcode in, bijvoorbeeld 3513 AB.', 'Enter a valid Dutch postcode, such as 3513 AB.')}</span> : isOutsideArea ? <span className="font-medium text-[#C95E3E]">{t('Buiten het vaste bezorggebied: mogelijkheid en prijs op aanvraag.', 'Outside our regular delivery area. Ask us about options and pricing.')}</span> : <span className="flex items-center gap-1.5 font-bold text-[#3B7F4B]"><Check className="h-4 w-4" aria-hidden="true" />{t('Ophalen en bezorgen is mogelijk in jullie gebied.', 'Collection and return delivery are available in your area.')}</span>}
                </div>
              </div>
            ) : (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-[#E8EFE8]/60 px-3.5 py-3 text-sm text-[#203728]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#3B7F4B]" aria-hidden="true" />
                <span><strong>{t('Afspraaklocatie:', 'Appointment address:')}</strong><br />{SELF_DROPOFF_ADDRESS}</span>
              </div>
            )}
          </section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:col-span-5" aria-labelledby="business-summary-heading">
          <div className="overflow-hidden rounded-[1.75rem] border border-[#d9e1d7] bg-[#FAFAF8] p-4 shadow-sm sm:p-6 lg:p-7">
            <div className="flex items-center justify-between gap-3 border-b border-[#d9e1d7] pb-3">
              <h3 id="business-summary-heading" className="font-heading text-xl font-bold text-[#3B7F4B]">{t('Jullie horeca-aanvraag', 'Your sharpening request')}</h3>
              <span className="shrink-0 rounded-full bg-[#E8EFE8] px-2.5 py-1 text-xs font-bold text-[#3B7F4B]">{estimateLabel || t('Aantal kiezen', 'Select quantity')}</span>
            </div>
            <div className="space-y-2 border-b border-[#d9e1d7] py-4 text-xs sm:text-sm">
              <SummaryRow label={t('Zaak', 'Business')} value={restaurantName.trim() || t('Nog in te vullen', 'Not yet entered')} />
              <SummaryRow label={t('Contactpersoon', 'Contact person')} value={contactPerson.trim() || t('Nog in te vullen', 'Not yet entered')} />
              <SummaryRow label={t('Telefoon', 'Phone')} value={phone.trim() || t('Nog in te vullen', 'Not yet entered')} />
              <SummaryRow label={t('Aantal', 'Quantity')} value={estimateLabel || t('Nog te kiezen', 'Not yet selected')} />
              {loanRequest && <>
                <SummaryRow label={chefLabel} value={String(loanRequest.chefs)} />
                <SummaryRow label={loanLabel} value={String(loanRequest.knives)} />
              </>}
              <SummaryRow label="Service" value={serviceType === 'bezorging' ? t('Ophalen & bezorgen', 'Collection & delivery') : t('Zelf langskomen', 'Drop off in Utrecht')} accent />
            </div>
            <div className="mt-4 rounded-2xl border border-[#d9e1d7] bg-white p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[#657068]">{t('Horecaofferte', 'Restaurant quote')}</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E8EFE8] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#3B7F4B]"><ReceiptText className="h-3.5 w-3.5" aria-hidden="true" />{t('incl. btw', 'incl. VAT')}</span>
              </div>
              <strong className="mt-1 block font-heading text-3xl font-bold text-[#3B7F4B]">{t('Prijs op maat', 'Tailored quote')}</strong>
              <p className="mt-1 text-xs text-[#657068]">{t('We starten pas nadat jullie akkoord zijn met het voorstel.', 'We get started once you approve the quote.')}</p>
            </div>
            {errorField && errorField !== 'terms' ? <div role="alert" className="mt-3 flex items-center gap-2 rounded-xl bg-[#FFF3F1] p-3 text-xs font-semibold text-[#8B2921]"><AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" /><span>{errors[errorField]}</span></div> : null}
            <div className={`mt-4 rounded-xl border px-3 ${showKnifeConfirmationError ? 'border-red-600 bg-[#FFF3F1] text-[#8B2921]' : 'border-[#d9e1d7] bg-white text-[#203728]'}`}>
              <label htmlFor="zakelijk-no-serrated-knives" className="flex min-h-11 cursor-pointer items-center gap-2.5 py-2 text-[0.625rem] leading-snug font-semibold">
                <input
                  id="zakelijk-no-serrated-knives"
                  type="checkbox"
                  required
                  checked={confirmedNoSerratedKnives}
                  aria-invalid={showKnifeConfirmationError || undefined}
                  aria-describedby={showKnifeConfirmationError ? 'zakelijk-no-serrated-knives-error' : undefined}
                  onChange={(event) => {
                    setConfirmedNoSerratedKnives(event.target.checked);
                    setShowKnifeConfirmationError(false);
                  }}
                  className="size-4 shrink-0 accent-[#3B7F4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                />
                {t('Ik heb gecontroleerd dat onze aanvraag geen kartelmes bevat.', 'I confirm that our request contains no serrated knives.')}
              </label>
              {showKnifeConfirmationError && (
                <p id="zakelijk-no-serrated-knives-error" role="alert" className="pb-2 text-xs font-semibold">{t('Vink dit aan om verder te gaan.', 'Tick this box to continue.')}</p>
              )}
            </div>
            <OrderTermsCheckbox
              id="zakelijk-order-terms"
              checked={acceptedTerms}
              invalid={errorField === 'terms'}
              onChange={(checked) => {
                setAcceptedTerms(checked);
                if (errorField === 'terms') setErrorField(null);
              }}
            />
            <button type="button" onClick={() => openRequest('whatsapp')} className="group mt-4 inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[#3B7F4B] px-4 py-3.5 font-heading text-sm font-bold text-white shadow-md outline-[#203728] transition hover:bg-[#315F3B] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-3 active:scale-[0.98] sm:text-base"><MessageCircle className="h-5 w-5 shrink-0 transition-transform group-hover:scale-110" aria-hidden="true" /><span>{t('Open aanvraag in WhatsApp', 'Open request in WhatsApp')}</span></button>
            <button type="button" onClick={() => openRequest('email')} className="group mt-2.5 inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full border border-[#3B7F4B] bg-white px-4 py-3 font-heading text-sm font-bold text-[#3B7F4B] transition hover:bg-[#E8EFE8] active:scale-[0.98] sm:text-base"><Mail className="h-5 w-5 shrink-0" aria-hidden="true" /><span>{t('Open aanvraag in e-mail', 'Open request in email')}</span></button>
            <p className="mt-2.5 text-center text-xs text-[#657068]">{t('Je controleert en verstuurt het bericht zelf. We reageren binnen twee uur.', 'Review and send the message in WhatsApp or by email. We reply within two hours.')}</p>
          </div>
        </aside>
      </div>
    </div>
  );
};

const SummaryRow: React.FC<{ label: string; value: string; accent?: boolean }> = ({ label, value, accent = false }) => (
  <div className="flex items-start justify-between gap-3">
    <span className="text-[#657068]">{label}</span>
    <span className={`min-w-0 max-w-[60%] [overflow-wrap:anywhere] text-right font-semibold ${accent ? 'text-[#3B7F4B]' : 'text-[#203728]'}`}>{value}</span>
  </div>
);
