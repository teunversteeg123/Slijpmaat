import type { LocalHorecaPageId } from './data/local-horeca';

export type Language = 'nl' | 'en';

export type PageId =
  | 'home'
  | 'particulieren'
  | 'horeca'
  | 'werkwijze'
  | 'ophalen-bezorgen'
  | 'blogs'
  | 'blog-hoe-slijp-je-een-mes'
  | 'blog-japanse-messen'
  | 'blog-mes-scherpte-testen'
  | 'over-ons'
  | 'faq'
  | 'algemene-voorwaarden'
  | 'privacy'
  | LocalHorecaPageId;
