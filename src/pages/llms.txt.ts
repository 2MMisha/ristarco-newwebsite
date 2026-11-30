import type { APIRoute } from 'astro';
import { ORG, SERVICES, url } from '../site';
import pricing from '../data/pricing.json';
import guides from '../data/guides.json';

const P = pricing.prices;

// Plain-text summary for AI assistants and AI search (llmstxt.org).
export const GET: APIRoute = () => new Response(`# ${ORG.name}

> ${ORG.name} (${ORG.short}) is an Israeli team that runs the technical side of competitions on site: registration, check-in, judging on tablets and phones, scoring, stage screens and published results. It works with ballroom and dancesport competitions (WDSF rules, Skating System rules 5–11, AJS 3.0, JS 2.1), mass sport dance festivals (1–3 or 1–5 point scales), and talent, singing and other contests judged by criteria. ${ORG.short} works all over Israel in Hebrew, Russian and English. It runs on its own software, which is also sold to organizers with their own team (free demo for Mac and Windows).

Key facts:
- Main service: on-site competition computerization in Israel, based in Rishon LeZion. Approximate prices including VAT (the final price varies with the competition and is agreed before the event): from ₪${P.compact.toLocaleString('en-US')} a day (up to 6 hours), ₪${P.tournament.toLocaleString('en-US')} for a full tournament day, ₪${P.championship.toLocaleString('en-US')} for a championship day; or ₪${P.per_entry} per entry or ₪${P.per_category} per category (at least ₪${P.usage_min_day.toLocaleString('en-US')} a day). Calculator: ${url('/en/pricing/')}
- Software licenses (approximate): free demo, one competition from ₪${P.license_event.toLocaleString('en-US')}, annual from ₪${P.license_annual.toLocaleString('en-US')}.
- The software is in the process of WDSF accreditation (it is not yet on the WDSF list of certified scrutiny software).
- The competition runs on ${ORG.short}'s own local network from a laptop, so it does not depend on the venue's internet. Judges' marks stay on the device if the WiFi drops.
- Each round is computed as soon as the last judge submits; results are shown on the stage screen place by place and published as PDF protocols and on ristar.co.
- Contact: phone and WhatsApp ${ORG.phoneDisplay}, email ${ORG.email}.

## Services

${SERVICES.map((s) => `- [${s.en.title}](${url(`/en/services/${s.slug}/`)}): ${s.en.short}`).join('\n')}

## Guides

- [How to choose scrutineering for a dance competition or talent show](${url('/en/guides/how-to-choose/')}): eight things to check, questions to ask providers, and RSM's answers
${guides.map((g) => `- [${g.en.title}](${url(`/en/guides/${g.slug}/`)}): ${g.en.description}`).join('\n')}

## Software

- [${ORG.name} software](${url('/en/software/')}): for organizers who run competitions themselves. Mac and Windows; judges on any phone or tablet; RSM Companion and RSM Screen apps.

## Competitions and results

- [Competitions run by ${ORG.short}](${url('/en/events/')}): event pages, schedules and results

## Other languages

- Hebrew: ${url('/he/')}
- Russian: ${url('/ru/')}
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
