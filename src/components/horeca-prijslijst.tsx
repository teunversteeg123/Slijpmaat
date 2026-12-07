import { useTranslation } from '../context/language';
import { getPrices } from '../data/site-data-en';
import { formatEuro } from '../utils/format';

export function HorecaPrijslijst({ heading: Heading = 'h3' }: { heading?: 'h2' | 'h3' }) {
  const { t, language } = useTranslation();
  const prices = getPrices(language);
  const businessBasePrices = [prices.small, prices.normal, prices.large, prices.extraLarge];

  return (
  <section aria-labelledby="zakelijke-prijslijst" className="mt-10 sm:mt-12 rounded-[2rem] border border-[#d9e1d7] bg-white p-6 shadow-xs sm:p-8">
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 border-b border-[#d9e1d7]/80 pb-5">
      <div>
        <Heading id="zakelijke-prijslijst" className="mt-1.5 font-heading text-2xl font-bold text-[#3B7F4B] sm:text-3xl">
          {t('Prijslijst voor horeca', 'Restaurant price list')}
        </Heading>
      </div>
      <p className="text-xs font-semibold text-[#657068]">
        {t('Basistarieven per mes · Alle prijzen incl. btw', 'Base rates per knife · All prices include VAT')}
      </p>
    </div>

    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {businessBasePrices.map((item) => (
        <div
          key={item.name}
          className="flex flex-col justify-between rounded-xl border border-[#d9e1d7] bg-[#FAFAF8] p-4 transition-all duration-200 hover:border-[#3B7F4B]/40 hover:bg-white"
        >
          <div>
            <span className="font-heading text-base font-bold text-[#244A30]">{item.name}</span>
            <p className="mt-0.5 text-xs text-[#657068]">{item.size}</p>
            {'desc' in item && item.desc && (
              <p className="mt-2 text-[11px] leading-4 text-[#657068]/80 line-clamp-2">{item.desc}</p>
            )}
          </div>
          <div className="mt-4 pt-2 border-t border-[#d9e1d7]/60 flex items-baseline justify-between">
            <span className="font-heading text-lg font-bold text-[#3B7F4B]">
              {'custom' in item && item.custom ? t('Op aanvraag', 'Price on request') : formatEuro(item.price, language)}
            </span>
            {!('custom' in item && item.custom) && (
              <span className="text-[11px] font-semibold text-[#657068]">{t('incl. btw', 'incl. VAT')}</span>
            )}
          </div>
        </div>
      ))}
    </div>

    <div className="mt-6 rounded-xl border border-[#3B7F4B]/20 bg-[#E8EFE8]/60 p-4 text-xs leading-relaxed text-[#244A30] sm:text-sm">
      <p>
        <strong>{t('Extra reparaties (incl. btw):', 'Additional repairs (including VAT):')}</strong>
        {t(' Kleine chip herstellen: ', ' Small chip repair: ')}
        <strong className="text-[#3B7F4B]">+{formatEuro(prices.chipRepair.price, language)}</strong>
        {t(' per mes (in combinatie met een slijpbeurt). Nieuw profiel aanbrengen: ', ' per knife when booked with sharpening. Reprofiling: ')}
        <strong className="text-[#3B7F4B]">+{formatEuro(prices.profileRepair.price, language)}</strong>
        {t(' per mes (altijd vooraf besproken).', ' per knife, always discussed in advance.')}
      </p>
      <p className="mt-1.5 text-[#657068]">
        {t(
          'Grote aantallen of terugkerend onderhoud? Vermeld het aantal messen en gewenste planning in het formulier. Je ontvangt eerst een duidelijke offerte; we starten pas na akkoord.',
          'For larger orders or regular sharpening, tell us how many knives you have and when you’ll need them back. We’ll send you a clear quote and start once you approve it.',
        )}
      </p>
    </div>
  </section>
  );
}
