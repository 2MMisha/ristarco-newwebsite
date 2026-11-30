import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { quote } from '../public/assets/js/pricing-calc.mjs';

const P = JSON.parse(readFileSync(new URL('../src/data/pricing.json', import.meta.url))).prices;
const q = (o) => Object.fromEntries(quote(P, { days: 1, long: false, entries: 100, categories: 20, screens: 1, video: false, zone: 0, ...o }).map((x) => [x.id, x.total]));

// Small talent show: usage minimum beats the compact package.
assert.deepEqual(q({}), { fixed: 2300, entry: 2000, category: 2000 });
// Full day, 300 entries: fixed tournament price wins over 300 × ₪12.
assert.deepEqual(q({ long: true, entries: 300, categories: 40 }), { fixed: 2900, entry: 3600, category: 3000 });
// Two days: second day 15% off on the fixed price; travel per day.
assert.deepEqual(q({ days: 2, long: true, entries: 500, categories: 60, zone: 1 }), { fixed: 5970, entry: 6600, category: 5400 });
// Video panel switches the fixed price to the championship package; usage pays for extras.
assert.deepEqual(q({ long: true, entries: 300, categories: 50, screens: 2, video: true }), { fixed: 3400, entry: 4300, category: 4450 });
// Cheapest first.
assert.equal(quote(P, { days: 1, long: true, entries: 300, categories: 40, screens: 1, video: false, zone: 0 })[0].id, 'fixed');
console.log('pricing-calc: ok');
