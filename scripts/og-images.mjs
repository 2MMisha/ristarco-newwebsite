// Draws the link preview images (public/assets/img/og-<lang>.png, 1200×630) with headless Chrome.
// Run after changing the hero text: node scripts/og-images.mjs
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ui = JSON.parse(readFileSync('src/i18n/ui.json', 'utf8'));
const logo = readFileSync('public/assets/img/logo-LTR.svg', 'utf8');
const logoRtl = readFileSync('public/assets/img/logo-RTL.svg', 'utf8');
const sheet = [[23, [1, 1, 2, 1, 1], 1], [41, [2, 2, 1, 2, 3], 2], [17, [3, 3, 3, 4, 2], 3], [8, [4, 5, 4, 3, 4], 4], [35, [5, 4, 6, 5, 5], 5]];
const tmp = mkdtempSync(join(tmpdir(), 'og-'));

for (const lang of ['en', 'he', 'ru']) {
  const t = ui[lang], rtl = lang === 'he';
  const font = rtl ? 'IBM+Plex+Sans+Hebrew:wght@400;600;700&family=IBM+Plex+Sans:wght@400;600;700' : 'IBM+Plex+Sans:wght@400;600;700';
  const html = `<!doctype html><html lang="${lang}" dir="${rtl ? 'rtl' : 'ltr'}"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=${font}&display=block" rel="stylesheet">
<style>
*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;font-family:${rtl ? '"IBM Plex Sans Hebrew",' : ''}"IBM Plex Sans",sans-serif;color:#13233d;background:#fff;overflow:hidden}
.bar{height:96px;background:#0c57ab;display:flex;align-items:center;padding:0 64px}.bar svg{height:46px;width:auto}
.main{display:grid;grid-template-columns:1fr 400px;gap:56px;padding:0 64px;height:534px;align-items:center}
h1{font-size:${lang === 'ru' ? 52 : 58}px;line-height:1.08;letter-spacing:-.02em;margin:0 0 24px;font-weight:700}
p{font-size:26px;color:#4a5a72;margin:0;line-height:1.35}
.url{margin-top:28px;font-weight:600;color:#0c57ab;font-size:26px}
.sheet{direction:ltr;border:1px solid #d6dee8;border-radius:16px;overflow:hidden;box-shadow:0 24px 48px -28px rgba(19,35,61,.45)}
.sheet div{background:#13233d;color:#fff;font-weight:600;font-size:20px;padding:14px 18px}
table{width:100%;border-collapse:collapse;font-size:21px;font-variant-numeric:tabular-nums}
td{text-align:center;padding:9px 4px;border-bottom:1px solid #f1f4f8}td:first-child{font-weight:700}
.pl{display:inline-grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#f1f4f8;font-weight:700}
tr:first-child .pl{background:#f5b800;color:#2b2000}
</style></head><body>
<div class="bar">${rtl ? logoRtl : logo}</div>
<div class="main"><div><h1>${t.hero_title}</h1><p>${t.footer_tagline}</p><div class="url">ristar.co</div></div>
<div class="sheet"><div dir="${rtl ? 'rtl' : 'ltr'}">${t.sheet_title}</div><table>${sheet.map(([n, m, p]) => `<tr><td>${n}</td>${m.map((x) => `<td>${x}</td>`).join('')}<td><span class="pl">${p}</span></td></tr>`).join('')}</table></div></div>
</body></html>`;
  const file = join(tmp, `og-${lang}.html`);
  writeFileSync(file, html);
  const out = resolve(`public/assets/img/og-${lang}.png`);
  execFileSync(CHROME, ['--headless', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=1200,630', '--virtual-time-budget=4000', `--screenshot=${out}`, `file://${file}`], { stdio: 'ignore' });
  console.log(out);
}
