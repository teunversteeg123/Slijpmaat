import { createContext, useContext, type ReactNode } from 'react';
import { getPagePaths } from '../seo';
import type { Language, PageId } from '../types';

type Translation = {
  language: Language;
  paths: Record<PageId, string>;
  t: (dutch: string, english: string) => string;
};

const translations: Record<Language, Translation> = {
  nl: { language: 'nl', paths: getPagePaths('nl'), t: (dutch) => dutch },
  en: { language: 'en', paths: getPagePaths('en'), t: (_dutch, english) => english },
};

const LanguageContext = createContext(translations.nl);

export function LanguageProvider({ language, children }: { language: Language; children: ReactNode }) {
  return <LanguageContext.Provider value={translations[language]}>{children}</LanguageContext.Provider>;
}

export const useTranslation = () => useContext(LanguageContext);
