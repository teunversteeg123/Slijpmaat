import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQS } from '../data/siteData';
import { EN_FAQS } from '../data/site-data-en';
import { useTranslation } from '../context/language';

interface SlijpmaatFaqSectionProps {
  className?: string;
  defaultOpenIndex?: number;
}

export const SlijpmaatFaqSection: React.FC<SlijpmaatFaqSectionProps> = ({
  className = '',
  defaultOpenIndex = 0,
}) => {
  const { t, language } = useTranslation();
  const faqs = language === 'en' ? EN_FAQS : FAQS;
  const [openIndices, setOpenIndices] = useState<number[]>([defaultOpenIndex]);

  const toggleItem = (index: number) => {
    setOpenIndices((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index]);
  };

  return (
    <section className={`faq-list ${className}`} aria-label={t('Veelgestelde vragen', 'Frequently asked questions')}>
      {faqs.map((faq, index) => {
        const isOpen = openIndices.includes(index);
        const hasList = Boolean(faq.items?.length);
        const advice = faq.a.split('\n\n').slice(1).join('\n\n');

        return (
          <article key={faq.q} className="faq-item">
            <h2>
              <button
                type="button"
                onClick={() => toggleItem(index)}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${index}`}
                id={`faq-question-${index}`}
              >
                <span>{faq.q}</span>
                <Plus size={21} aria-hidden="true" />
              </button>
            </h2>

            <div
              id={`faq-answer-${index}`}
              role="region"
              aria-labelledby={`faq-question-${index}`}
              hidden={!isOpen}
              className="faq-body"
            >
              {hasList ? (
                <>
                  <p>{faq.a.split('\n•')[0]}</p>
                  <ul role="list">
                    {faq.items?.map((item) => {
                      const split = item.indexOf(': ');
                      return (
                        <li key={item}>
                          {split < 0 ? item : (
                            <>
                              <strong>{item.slice(0, split + 1)}</strong>{' '}
                              <span>{item.slice(split + 2)}</span>
                            </>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                  {advice && <p>{advice}</p>}
                </>
              ) : <p>{faq.a}</p>}
            </div>
          </article>
        );
      })}
    </section>
  );
};
