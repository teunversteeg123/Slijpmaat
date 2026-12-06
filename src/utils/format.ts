import type { Language } from '../types';

export const formatEuro = (euros: number, language: Language = 'nl') => {
  const amount = euros.toFixed(2);
  return `€${language === 'en' ? amount : amount.replace('.', ',')}`;
};

export const formatEuroCents = (cents: number, language: Language = 'nl') =>
  formatEuro(cents / 100, language);
