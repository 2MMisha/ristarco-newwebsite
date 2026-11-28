import type { APIRoute } from 'astro';
import fs from 'node:fs';
import path from 'node:path';
import { url } from '../site';

const walk = (dir: string): string[] => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)]);

export const GET: APIRoute = () => {
  const root = path.resolve('public');
  const pages = walk(path.join(root, 'results')).filter((f) => f.endsWith('.html'))
    .map((f) => '/' + path.relative(root, f).split(path.sep).join('/').replace(/index\.html$/, '')).sort();
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${url(p)}</loc></url>`).join('\n')}
</urlset>
`, { headers: { 'Content-Type': 'application/xml' } });
};
