# ristar.co

Trilingual (English, Hebrew, Russian) Astro site for Rising Star Manager,
deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to
`main` and once a day (so events move from Upcoming to Past by themselves).

## Run it locally

```bash
npm install
npm run dev
```

`npm run build` writes the site to `dist/`; `npm run preview` serves that build.

## Add a competition

One JSON file in `src/data/events/`, named after its `id`:

```json
{
  "id": "spring-cup-2027",
  "date": "2027-03-01",
  "date_end": "2027-03-02",
  "google_form_url": "https://forms.gle/...",
  "translations": {
    "en": { "name": "...", "location": "...", "description": "...", "sponsors": ["..."], "regulations": "...", "schedule": "<ul><li>...</li></ul>" },
    "he": { ... },
    "ru": { ... }
  }
}
```

Every language present in `translations` gets its own pages:
`/<lang>/events/<id>/`, `registration/`, `schedule/`, `results/`. A language
left out gets no pages and no hreflang link, instead of a copy in another
language.

## Results

Rising Star Manager publishes results itself: Exports → Publish to ristar.co
commits the results website to `public/results/<event id>/`. By hand: put the
exported folder there and push.

## SEO

- Each language is its own set of URLs (`/en/`, `/he/`, `/ru/`) with
  `lang`/`dir`, a canonical link, hreflang links to the other languages and
  `x-default`.
- `/sitemap.xml` is an index of `sitemap-en.xml`, `sitemap-he.xml`,
  `sitemap-ru.xml` (each URL with its hreflang alternates) and
  `sitemap-results.xml`. Submit `https://ristar.co/sitemap.xml` once in
  Google Search Console and Yandex Webmaster.
- Event pages carry schema.org `Event` and `BreadcrumbList` data; the home
  pages carry `Organization` and `WebSite`.
- `/` is the language chooser (x-default). It sends visitors to their saved or
  browser language; crawlers without JavaScript see links to all three.

## Text

- Interface strings: `src/i18n/ui.json`.
- About and Contact: `src/content/<lang>/about.md`, `contact.md`.
- Contact details: `ORG` in `src/site.ts`.
