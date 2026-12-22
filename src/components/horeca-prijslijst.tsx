import { Wrench } from 'lucide-react';
import { useTranslation } from '../context/language';
import { getPrices } from '../data/site-data-en';
import { formatEuro } from '../utils/format';
import { BladeMeasurement } from './blade-measurement';

const knifeProfiles = [
  { start: 28, blade: 'M73 33 L153 34 Q128 53 73 51Z', edge: 'M74 47 Q121 50 153 34' },
  { start: 17, blade: 'M73 33 H139 Q163 33 172 54 Q140 62 73 60Z', edge: 'M74 55 Q136 58 172 54' },
  { start: 8, blade: 'M73 33 Q145 33 192 44 Q154 69 73 66Z', edge: 'M74 61 Q151 65 192 44' },
  { start: 0, blade: 'M73 33 H195 Q213 33 215 41 Q210 55 73 54Z', edge: 'M74 50 Q207 52 215 41' },
];

function KnifeDrawing({ index }: { index: number }) {
  const { start, blade, edge } = knifeProfiles[index];
  return (
    <svg aria-hidden="true" className="rate-knife" viewBox="0 0 220 100" fill="none">
      <path fill="currentColor" d="M24 72 35 58 28 57 43 47 39 44Q94 14 185 19L178 25 201 27 188 38 196 40 177 50 186 52Q134 85 43 82L50 76Z" />
      <g transform={`translate(${start} 4) rotate(-13 110 43)`} stroke="#244A30" strokeWidth="2" strokeLinejoin="round">
        <path d={blade} fill="#fffef9" />
        <path d={edge} stroke="#8da697" strokeWidth="1.3" />
        <path d="M86 36H93L84 45H77Z M97 36H101L91 46H87Z" fill="#d6e5de" stroke="none" />
        <path d="M8 33Q4 33 5 38L6 48Q7 53 13 51Q29 45 63 48L64 33Z" fill="#244A30" />
        <path d="M63 33H73V49L63 48Z" fill="#e1ebe4" />
        <path d="M10 36H59" stroke="#71917a" strokeWidth="1.4" />
        <g fill="#f7ead0" stroke="none"><circle cx="18" cy="41" r="2"/><circle cx="49" cy="41" r="2"/></g>
        {index === 1 && [102, 113, 124, 135, 146].map(x => (
          <ellipse key={x} cx={x} cy="48" rx="2.8" ry="5" fill="#dae6df" stroke="none" />
        ))}
      </g>
    </svg>
  );
}

export function HorecaPrijslijst({ heading: Heading = 'h3', illustrated = false }: { heading?: 'h2' | 'h3'; illustrated?: boolean }) {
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

    <BladeMeasurement />

    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {businessBasePrices.map((item, index) => (
        <div
          key={item.name}
          className="flex flex-col justify-between rounded-xl border border-[#d9e1d7] bg-[#FAFAF8] p-4 transition-all duration-200 hover:border-[#3B7F4B]/40 hover:bg-white"
        >
          <div>
            {illustrated && <KnifeDrawing index={index} />}
            <span className="font-heading text-base font-bold text-[#244A30]">{item.name}</span>
            <p className="rate-length mt-0.5 text-xs text-[#657068]">{item.size}</p>
            {'desc' in item && item.desc && (
              <p className="mt-2 text-[11px] leading-4 text-[#657068]/80 line-clamp-2">{item.desc}</p>
            )}
          </div>
          <div className="rate-amount mt-4 pt-2 border-t border-[#d9e1d7]/60 flex items-baseline justify-between">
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

    <div className="rate-extras mt-6 rounded-xl border border-[#3B7F4B]/20 bg-[#E8EFE8]/60 p-4 text-xs leading-relaxed text-[#244A30] sm:text-sm">
      <p className="rate-repairs">
        <strong>{illustrated && <Wrench size={22} aria-hidden="true" />}{t('Extra reparaties (incl. btw):', 'Additional repairs (including VAT):')}</strong>
        <span>
          {t(' Kleine chip herstellen: ', ' Small chip repair: ')}
          <strong className="text-[#3B7F4B]">+{formatEuro(prices.chipRepair.price, language)}</strong>
          <span>{t(' per mes (in combinatie met een slijpbeurt).', ' per knife when booked with sharpening.')}</span>
        </span>
        <span>
          {t(' Nieuw profiel aanbrengen: ', ' Reprofiling: ')}
          <strong className="text-[#3B7F4B]">+{formatEuro(prices.profileRepair.price, language)}</strong>
          <span>{t(' per mes (altijd vooraf besproken).', ' per knife, always discussed in advance.')}</span>
        </span>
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
