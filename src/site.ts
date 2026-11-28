import uiJson from './i18n/ui.json';

export const SITE = 'https://ristar.co';
export const LANGS = ['en', 'he', 'ru'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';
export const LANG_NAMES: Record<Lang, string> = { en: 'English', he: 'עברית', ru: 'Русский' };
export const DIR: Record<Lang, 'ltr' | 'rtl'> = { en: 'ltr', he: 'rtl', ru: 'ltr' };
export const OG_LOCALE: Record<Lang, string> = { en: 'en_US', he: 'he_IL', ru: 'ru_RU' };
export const ui = uiJson as Record<Lang, Record<string, string>>;

export const ORG = {
  name: 'Rising Star Manager',
  short: 'RSM',
  email: '2mmedia.il@gmail.com',
  registrationEmail: 'reg.ristar.co@gmail.com',
  phone: '+972547798676',
  phoneDisplay: '+972 54 779 8676',
  instagram: '2mmedia.il',
  logo: '/assets/img/icon-blue.svg',
};

export interface EventT { name: string; location: string; description?: string; sponsors?: string[]; regulations?: string; schedule?: string }
export interface Event { id: string; date: string; date_end?: string; google_form_url?: string; translations: Partial<Record<Lang, EventT>> }

export const PURCHASE_URL = 'https://2mmedia.gumroad.com/l/rsm-200-license';
export const DOWNLOADS_URL = 'https://github.com/2MMisha/rising-star-manager-releases/releases/latest';

export const EVENTS: Event[] = Object.values(import.meta.glob<Event>('./data/events/*.json', { eager: true, import: 'default' }))
  .sort((a, b) => a.date.localeCompare(b.date));

export const TABS = ['overview', 'registration', 'schedule', 'results'] as const;
export type Tab = (typeof TABS)[number];

export const url = (path: string) => new URL(path, SITE).href;
export const langPath = (lang: Lang, rest = '') => `/${lang}/${rest}`;

export const homes = Object.fromEntries(LANGS.map((l) => [l, `/${l}/`])) as Record<Lang, string>;

export function pagesFor(lang: Lang) {
  const all = (rest: string) => ({ path: `/${lang}/${rest}`, alternates: Object.fromEntries(LANGS.map((l) => [l, `/${l}/${rest}`])), xDefault: rest ? `/${DEFAULT_LANG}/${rest}` : '/' });
  const pages = ['', 'software/', 'about/', 'contact/', 'events/'].map(all);
  for (const e of EVENTS.filter((x) => x.translations[lang])) {
    const has = LANGS.filter((l) => e.translations[l]);
    for (const tab of TABS) {
      const rest = `events/${e.id}/${tab === 'overview' ? '' : `${tab}/`}`;
      pages.push({ path: `/${lang}/${rest}`, alternates: Object.fromEntries(has.map((l) => [l, `/${l}/${rest}`])), xDefault: `/${has.includes(DEFAULT_LANG) ? DEFAULT_LANG : has[0]}/${rest}` });
    }
  }
  return pages;
}
