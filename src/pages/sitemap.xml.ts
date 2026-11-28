import type { APIRoute } from 'astro';
import { LANGS, url } from '../site';

export const GET: APIRoute = () => new Response(`<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...LANGS.map((l) => `sitemap-${l}.xml`), 'sitemap-results.xml'].map((f) => `  <sitemap><loc>${url(`/${f}`)}</loc></sitemap>`).join('\n')}
</sitemapindex>
`, { headers: { 'Content-Type': 'application/xml' } });
