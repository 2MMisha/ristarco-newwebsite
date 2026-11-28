import type { APIRoute } from 'astro';
import { LANGS, pagesFor, url, type Lang } from '../site';

export const getStaticPaths = () => LANGS.map((lang) => ({ params: { lang } }));

export const GET: APIRoute = ({ params }) => {
  const rows = pagesFor(params.lang as Lang).map((p) => `  <url>
    <loc>${url(p.path)}</loc>
${Object.entries(p.alternates).map(([l, a]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${url(a)}"/>`).join('\n')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${url(p.xDefault)}"/>
  </url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${rows.join('\n')}
</urlset>
`, { headers: { 'Content-Type': 'application/xml' } });
};
