import { shows } from './site.config';
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const asDate = (s: string) => new Date(s + 'T23:59:59');
export const upcomingShows = () => shows.filter((s) => asDate(s.date) >= today()).sort((a, b) => a.date.localeCompare(b.date));
export const pastShows = () => shows.filter((s) => asDate(s.date) < today()).sort((a, b) => b.date.localeCompare(a.date));
export const fmtDate = (d: Date) => d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

// Seeded random so torn edges look hand-torn but stay the same on every build.
export function rng(seed: number) {
  return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/** Ragged horizontal edge, as an SVG path in a 1200 x H box. */
export function tornPath(seed: number, H = 40, offset = 0) {
  const r = rng(seed); let x = 0; const pts: string[] = [];
  while (x < 1200) {
    const bite = r() < 0.12 ? r() * 14 : 0; // occasional deeper tear
    pts.push(`${x.toFixed(1)} ${(Math.min(H - 2, 8 + r() * 14 + bite) + offset).toFixed(1)}`);
    x += 6 + r() * 16;
  }
  pts.push(`1200 ${(10 + r() * 12 + offset).toFixed(1)}`);
  return `M0 ${H} L${pts.join(' L')} L1200 ${H} Z`;
}

/** Ragged vertical line (percent units) for the tear-in-half intro. */
export function tearLine(seed: number) {
  const r = rng(seed); const pts: [number, number][] = [];
  for (let y = 0; y <= 100; y += 2.5) pts.push([50 + (r() - 0.5) * 5 + (r() < .15 ? (r() - .5) * 6 : 0), y]);
  return pts;
}

export const numberWords = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
export const roman = (n: number) => ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][n] ?? String(n);
