// Tells Bing, Yandex and other IndexNow engines (Bing feeds ChatGPT and Copilot search)
// that every URL in the live sitemaps changed. Run after a deploy.
const SITE = 'https://ristar.co';
const KEY = 'a85c443b4fa0ba5ce613c8a887fc5617'; // public by design: served at /<key>.txt

const locs = async (u) => [...(await (await fetch(u)).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const urlList = (await Promise.all((await locs(`${SITE}/sitemap.xml`)).map(locs))).flat();

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: 'ristar.co', key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${urlList.length} URLs, HTTP ${res.status}`);
if (!res.ok && res.status !== 202) process.exit(1);
