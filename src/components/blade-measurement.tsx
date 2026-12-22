import { useTranslation } from '../context/language';

export function BladeMeasurement({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation();

  return (
    <figure className={`flex flex-col items-center justify-center rounded-2xl bg-[#E8EFE8] text-center text-[#244A30] ${compact
      ? 'gap-2 px-3 py-3'
      : 'mt-6 gap-3 p-4 md:flex-row md:gap-10 md:text-left'}`}>
      <svg viewBox="0 0 360 94" className={`w-full shrink-0 ${compact ? 'max-w-72' : 'max-w-80'}`} aria-hidden="true">
        <g fill="none" stroke="#3B7F4B" strokeLinecap="round" strokeWidth="2">
          <path d="M124 15V37M352 15V53" strokeDasharray="3 4" />
          <path d="M124 15H189M287 15H352M131 10L124 15L131 20M345 10L352 15L345 20" />
        </g>
        <text x="238" y="21" textAnchor="middle" fill="#244A30" fontSize="19" fontWeight="700" className="font-heading">
          {t('Lemmet', 'Blade')}
        </text>
        <g strokeWidth="2" strokeLinejoin="round">
          <path d="M124 43H14Q7 43 7 50V67Q7 73 14 71Q44 62 105 65L124 68Z" fill="#c1ccc4" stroke="#788c7e" />
          <path d="M110 43V66" stroke="#788c7e" />
          <g fill="white" stroke="#788c7e"><circle cx="27" cy="55" r="3" /><circle cx="89" cy="55" r="3" /></g>
          <path d="M124 43Q280 43 352 60Q312 89 124 86Z" fill="#acd1a6" stroke="#244A30" />
          <path d="M125 78Q290 83 348 61Q299 88 125 85Z" fill="#fff" />
          <path d="M156 48H169L149 72H136ZM176 48H182L162 72H156Z" fill="#d9ebd5" />
        </g>
      </svg>
      <figcaption className="max-w-sm text-sm leading-snug">
        <strong className="mb-1 block font-heading text-base font-bold">{t('Meet alleen het lemmet', 'Measure only the blade')}</strong>
        {t('Meet in een rechte lijn van het einde van het handvat tot de punt. Het handvat telt niet mee.', 'Measure in a straight line from the end of the handle to the tip. Leave out the handle.')}
      </figcaption>
    </figure>
  );
}
