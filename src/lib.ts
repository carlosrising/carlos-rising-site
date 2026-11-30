import { shows } from './site.config';
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const asDate = (s: string) => new Date(s + 'T23:59:59');
export const upcomingShows = () => shows.filter((s) => asDate(s.date) >= today()).sort((a, b) => a.date.localeCompare(b.date));
export const pastShows = () => shows.filter((s) => asDate(s.date) < today()).sort((a, b) => b.date.localeCompare(a.date));
export const fmtDate = (d: Date) => d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
