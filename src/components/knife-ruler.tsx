import { useState, type CSSProperties } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from '../context/language';
import { getPrices } from '../data/site-data-en';
import { formatEuro } from '../utils/format';

// The bolster is at zero on the scale. Only the steel changes with the slider.
const origin = 330;
const unit = 25;
const min = 5;
const max = 30;
const width = origin + max * unit;
const position = (cm: number) => `${100 * (origin + cm * unit) / width}%`;
const marks = Array.from({ length: max + 1 }, (_, index) => index);
const samples = [12, 18, 21, 27];

function ChefsKnife({ length }: { length: number }) {
  const tip = origin + unit * length;
  const belly = Math.max(96, Math.min(163, 63 + length * 4.5));
  const edge = (inset: number) => `C${tip - length * 5} ${belly - inset * 1.35} ${origin + length * 11} ${belly - inset} ${origin} ${belly - inset}`;
  const blade = `M330 30 Q${origin + length * 18} 28 ${tip} 73 ${edge(0)}Z`;

  return (
    <svg className="kr-knife" viewBox={`0 0 ${width} 193`} aria-hidden="true">
      <defs>
        <linearGradient id="kr-steel" x1="0" x2="1" y1=".15" y2=".45">
          <stop stopColor="#82908e" /><stop offset=".09" stopColor="#cbd3d0" />
          <stop offset=".28" stopColor="#f8faf8" /><stop offset=".47" stopColor="#c7cecb" />
          <stop offset=".65" stopColor="#a0aeac" /><stop offset=".89" stopColor="#f6f7f1" />
          <stop offset="1" stopColor="#a9b5b2" />
        </linearGradient>
        <linearGradient id="kr-metal" x2="0" y2="1">
          <stop stopColor="#66706d" /><stop offset=".05" stopColor="white" />
          <stop offset=".33" stopColor="#bfc6c3" /><stop offset=".69" stopColor="#687472" />
          <stop offset=".88" stopColor="#d7dddb" /><stop offset="1" stopColor="#929e99" />
        </linearGradient>
        <linearGradient id="kr-walnut" x2=".05" y2="1">
          <stop stopColor="#4c2418" /><stop offset=".12" stopColor="#955734" />
          <stop offset=".22" stopColor="#bb7a49" /><stop offset=".46" stopColor="#804121" />
          <stop offset=".85" stopColor="#492016" /><stop offset="1" stopColor="#2c1a17" />
        </linearGradient>
        <pattern id="kr-brush" width="72" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 1H72M12 3H44" stroke="#fff" strokeWidth=".6" opacity=".32" />
          <path d="M0 2H50" stroke="#354d44" strokeWidth=".45" opacity=".18" />
        </pattern>
        <path id="kr-grip" d="M8 49Q8 38 20 38L264 30L269 99Q246 100 213 94Q128 80 38 114Q16 122 13 106Z" />
        <clipPath id="kr-grain"><use href="#kr-grip" /></clipPath>
      </defs>
      <path d={blade} fill="url(#kr-steel)" stroke="#81908b" strokeWidth="1.5" />
      <path d={blade} fill="url(#kr-brush)" />
      <path d={`M${tip} 73 ${edge(0)}L330 ${belly - 19}C${origin + length * 11} ${belly - 19} ${tip - length * 5} ${belly - 26} ${tip} 73`} fill="#576c6a" opacity=".25" />
      <path d={`M${tip} 73 ${edge(3)}`} fill="none" stroke="#fff" strokeWidth="3" />
      <path d={`M331 32 Q${origin + length * 18} 30 ${tip} 73`} fill="none" stroke="white" strokeWidth="2" />
      <text x="355" y="61" fill="#435450" opacity=".75" fontWeight="700" fontSize="16" letterSpacing="-.7">Slijpmaat</text>
      <path d="M254 31L330 30V93Q311 82 294 93L270 101L254 98Z" fill="url(#kr-metal)" stroke="#66736c" />
      <path d="M276 31L279 98M281 31L284 96" stroke="#58402c" strokeWidth="3" />
      <use href="#kr-grip" fill="url(#kr-walnut)" stroke="#342015" strokeWidth="2" />
      <g clipPath="url(#kr-grain)" fill="none">
        <path d="M4 51Q36 43 268 39M9 112Q115 72 269 95" stroke="#fdd296" strokeWidth="2" opacity=".52" />
        <path d="M4 84C64 85 61 47 128 53S218 69 271 53M3 94C101 81 59 51 149 64S215 75 277 59M139 53Q221 62 266 47M58 93C132 56 154 100 266 76M1 74Q57 69 86 55M66 51Q130 37 189 47" stroke="#35170a" strokeWidth="2" opacity=".35" />
        <path d="M3 98C59 85 84 60 126 67S222 82 275 66M10 60C100 65 56 36 220 50M3 105Q111 71 187 84" stroke="#ffe0a6" strokeWidth="1.5" opacity=".28" />
      </g>
      {[50, 142, 233].map((cx, i) => (
        <circle key={cx} cx={cx} cy={i === 0 ? 70 : 63} r="8" fill="url(#kr-metal)" stroke="#3b241b" strokeWidth="1.6" />
      ))}
    </svg>
  );
}

export function KnifeRuler({ horeca = false }: { horeca?: boolean }) {
  const { t, paths, language } = useTranslation();
  const [length, setLength] = useState(horeca ? 24 : 18);
  const prices = getPrices(language);
  const rates = [prices.small, prices.normal, prices.large, prices.extraLarge];
  const active = length < 15 ? 0 : length < 20 ? 1 : length < 25 ? 2 : 3;
  const price = (i: number) => 'custom' in rates[i] ? t('Op aanvraag', 'On request') : formatEuro(rates[i].price, language);
  return (
    <section id={horeca ? 'horeca-prijzen' : 'home-prijzen'} className="kr home-block scroll-mt-24" aria-labelledby="kr-title">
      <div className="home-width">
        <h2 id="kr-title">{t('Wat kost jouw slijpbeurt?', 'How much does sharpening cost?')}</h2>

        <div className="kr-bench">
          <div className="kr-tool" style={{ '--tip': position(length), '--min': position(min) } as CSSProperties}>
            <div className="kr-drawing" aria-hidden="true">
              <ChefsKnife length={length} />
              <div className="kr-cursor">
                <span><ChevronLeft size={17} />{length} cm<ChevronRight size={17} /></span>
              </div>
            </div>
            <div className="kr-rule" aria-hidden="true">
              <span className="kr-unit">cm</span>
              <svg className="kr-scale" width="100%" height="16" focusable="false">
                {marks.map(cm => (
                  <line key={cm} x1={position(cm)} x2={position(cm)} y1="0"
                    y2={cm % 5 === 0 ? 16 : 9} stroke="#244a30" strokeWidth={cm % 5 === 0 ? 2 : 1} />
                ))}
              </svg>
              {marks.filter(cm => cm % 5 === 0).map(cm => (
                <span key={cm} className="kr-number" style={{ left: position(cm) }}>{cm}</span>
              ))}
            </div>
            <input type="range" min={min} max={max} step="1" value={length}
              onChange={event => setLength(event.currentTarget.valueAsNumber)}
              aria-label={t('Lengte van het lemmet', 'Blade length')}
              aria-valuetext={`${length} cm, ${rates[active].name}, ${price(active)}`} />
          </div>
        </div>
        <div className="kr-rates" role="group" aria-label={t('Slijptarieven per mes', 'Sharpening prices per knife')}>
          {rates.map((rate, i) => (
            <button type="button" key={rate.name} aria-pressed={i === active} onClick={() => setLength(samples[i])}>
              <span>{rate.name}<Check size={17} aria-hidden="true" /></span>
              <small>{rate.size}</small>
              <strong>{price(i)}</strong>
            </button>
          ))}
        </div>
        {horeca ? (
          <>
            <p className="mx-auto mt-5 max-w-2xl text-balance text-sm leading-relaxed text-[#43594b] sm:text-base">
              {t('Meet alleen het lemmet, van het handvat tot de punt. De basistarieven zijn per mes, inclusief btw. Voor jullie hele set maken we een offerte op maat.',
                'Measure just the blade, from the handle to the tip. Base rates are per knife and include VAT. We’ll quote for your full set.')}
            </p>
            <div className="kr-actions">
              <a className="home-button" href="#zakelijk-formulier">
                {t('Vraag een horecaofferte aan', 'Request a restaurant quote')}<ArrowRight size={19} aria-hidden="true" />
              </a>
            </div>
          </>
        ) : (
          <div className="kr-actions">
            <a className="home-button" href={`${paths.particulieren}#calculator`}>
              {t('Bereken mijn totaal', 'Calculate my total')}<ArrowRight size={19} aria-hidden="true" />
            </a>
            <a className="home-link" href={`${paths.horeca}#zakelijk-formulier`}>
              {t('Horeca of grotere aantallen?', 'Restaurants or larger orders?')}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
