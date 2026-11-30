// Price of one competition under each way to pay. Shared by the pricing page and its test.
// P: prices from src/data/pricing.json. All amounts in ₪ including VAT.
export function quote(P, { days, long, entries, categories, screens, video, zone }) {
  const travel = P.travel[zone] * days;
  const extras = (Math.max(0, screens - 1) * P.extra_screen + (video ? P.video_panel : 0)) * days;
  const min = (long ? P.usage_min_day_long : P.usage_min_day) * days;
  const pkg = video || screens >= 2 || entries / days > P.championship_entries_per_day ? 'championship' : long ? 'tournament' : 'compact';
  const round = (x) => Math.round(x / 10) * 10;
  return [
    // The championship package already has 2 screens and the video panel.
    { id: 'fixed', pkg, total: round(P[pkg] * (1 + (days - 1) * (1 - P.next_day_discount)) + travel) },
    { id: 'entry', total: round(Math.max(min, entries * P.per_entry) + extras + travel) },
    { id: 'category', total: round(Math.max(min, categories * P.per_category) + extras + travel) },
  ].sort((a, b) => a.total - b.total);
}
