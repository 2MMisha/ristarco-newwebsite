import uiJson from './i18n/ui.json';
import servicesJson from './data/services.json';
import guidesJson from './data/guides.json';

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
export interface Event { id: string; organizer?: string; date: string; date_end?: string; google_form_url?: string; registration_deadline?: string; categories?: string[]; translations: Partial<Record<Lang, EventT>> }
export interface Placing { rank: number | null; place: string; no: number | string; name: string; club: string; recalled?: boolean; note?: string }
export interface ResultCategory { slug: string; name: string; rounds: { name: string; placings: Placing[]; detail: string }[] }
export interface Results { competition: string; updated: string; categories: ResultCategory[] }

export interface ServiceT { name: string; short: string; title: string; description: string; intro: string; items: string[]; faq: [string, string][] }
export type Service = { slug: string } & Record<Lang, ServiceT>;
export const SERVICES = servicesJson as Service[];
export const whatsapp = (lang: Lang) => `https://wa.me/${ORG.phone.replace('+', '')}?text=${encodeURIComponent(ui[lang].wa_text)}`;

export const DOWNLOADS_URL = 'https://github.com/2MMisha/rising-star-manager-releases/releases/latest';

export const EVENTS: Event[] = Object.values(import.meta.glob<Event>('./data/events/*.json', { eager: true, import: 'default' }))
  .sort((a, b) => a.date.localeCompare(b.date));

export const RESULTS: Record<string, Results> = Object.fromEntries(Object.entries(import.meta.glob<Results>('./data/results/*.json', { eager: true, import: 'default' }))
  .map(([file, data]) => [file.split('/').pop()!.replace(/\.json$/, ''), data]));
export const resultCategories = (id: string) => (RESULTS[id] ? RESULTS[id].categories.filter((c) => c.rounds.length) : []);

export const TABS = ['overview', 'registration', 'schedule', 'results'] as const;
export type Tab = (typeof TABS)[number];
// Only tabs with real content get a page: no "registration closed" or "schedule soon" pages after the event.
export const isPast = (e: Event) => (e.date_end || e.date) < new Date().toISOString().slice(0, 10);
export const tabsFor = (e: Event): Tab[] => TABS.filter((tab) =>
  tab === 'overview' || tab === 'results' ||
  (tab === 'registration' && !isPast(e)) ||
  (tab === 'schedule' && (!isPast(e) || Object.values(e.translations).some((x) => x?.schedule))));

export const url = (path: string) => new URL(path, SITE).href;
export const langPath = (lang: Lang, rest = '') => `/${lang}/${rest}`;

export const homes = Object.fromEntries(LANGS.map((l) => [l, `/${l}/`])) as Record<Lang, string>;

export function pagesFor(lang: Lang) {
  const all = (rest: string) => ({ path: `/${lang}/${rest}`, alternates: Object.fromEntries(LANGS.map((l) => [l, `/${l}/${rest}`])), xDefault: rest ? `/${DEFAULT_LANG}/${rest}` : '/' });
  const pages = ['', 'pricing/', 'guides/how-to-choose/', ...guidesJson.map((g) => `guides/${g.slug}/`), 'software/', 'about/', 'contact/', 'events/', ...SERVICES.map((x) => `services/${x.slug}/`)].map(all);
  for (const e of EVENTS.filter((x) => x.translations[lang])) {
    const has = LANGS.filter((l) => e.translations[l]);
    const add = (rest: string) => pages.push({ path: `/${lang}/${rest}`, alternates: Object.fromEntries(has.map((l) => [l, `/${l}/${rest}`])), xDefault: `/${has.includes(DEFAULT_LANG) ? DEFAULT_LANG : has[0]}/${rest}` });
    tabsFor(e).forEach((tab) => add(`events/${e.id}/${tab === 'overview' ? '' : `${tab}/`}`));
    resultCategories(e.id).forEach((c) => add(`events/${e.id}/results/${c.slug}/`));
  }
  return pages;
}
