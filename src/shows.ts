// Shows for the website.
// Upcoming shows come from Mailbox (which also brings in House Band gigs) when MAILBOX_URL and
// MAILBOX_KEY are set in Netlify. Mailbox pings Netlify to rebuild whenever a show changes.
// Shows typed into `shows` in site.config.ts are added too (handy for past shows, or without Mailbox).
import { shows as manual } from './site.config';

export interface Show {
  id?: number;            // Mailbox event id (RSVPs go to it)
  title: string;
  date: string;           // YYYY-MM-DD, local to the show
  time: string;           // "7:30 PM"
  weekday: string;
  venue: string;
  city: string;
  address: string;        // empty when it's only shared after RSVP
  addressAfterRsvp: boolean;
  lineup: string[];
  links: { instagram: string; facebook: string; website: string };
  tickets: string;
  free: boolean;
  rsvp: boolean;          // RSVP on the site (no ticket link, and Mailbox is connected)
  note: string;
}

const env = import.meta.env;
// Accept the values with or without their label, since Mailbox shows them as "MAILBOX_URL=…" lines.
const clean = (v: unknown, name: string) => String(v || '').trim().replace(new RegExp(`^${name}\\s*=\\s*`, 'i'), '').replace(/^["']|["']$/g, '').trim();
const base = clean(env.MAILBOX_URL, 'MAILBOX_URL').replace(/\/$/, '');
const key = clean(env.MAILBOX_KEY, 'MAILBOX_KEY');
export const mailbox = base && key ? { feed: `${base}/public/${key}/shows`, rsvp: `${base}/public/${key}/rsvp` } : null;

const weekdayOf = (d: string) => new Date(d + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'long' });
const to24 = (t: string) => { const m = String(t || '').match(/(\d{1,2}):(\d{2})\s*([AP]M)?/i); if (!m) return '99:99'; let h = +m[1] % 12; if (/p/i.test(m[3] || '')) h += 12; if (!m[3] && +m[1] === 12) h = 12; return `${String(h).padStart(2, '0')}:${m[2]}`; };
const sortKey = (s: Show) => `${s.date} ${to24(s.time)}`;

function fromConfig(s: (typeof manual)[number]): Show {
  const any = s as any;
  return {
    title: s.title, date: s.date, time: s.time || '', weekday: weekdayOf(s.date), venue: s.venue, city: s.city,
    address: any.address || '', addressAfterRsvp: false, lineup: [], links: { instagram: '', facebook: '', website: any.venueUrl || '' },
    tickets: s.tickets || '', free: !!any.free, rsvp: false, note: s.note || '',
  };
}
function fromMailbox(e: any): Show {
  return {
    id: e.id, title: e.title, date: e.date, time: e.time, weekday: e.weekday, venue: e.venue || '', city: e.city || '',
    address: e.address || '', addressAfterRsvp: !!e.address_after_rsvp, lineup: e.lineup || [],
    links: { instagram: e.venue_links?.instagram || '', facebook: e.venue_links?.facebook || '', website: e.venue_links?.website || '' },
    tickets: e.tickets_url || '', free: !!e.is_free, rsvp: !!e.rsvp, note: '',
  };
}

const todayStr = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' }); // YYYY-MM-DD

let loaded: Promise<Show[]> | null = null;
async function loadMailbox(): Promise<Show[]> {
  if (!mailbox) return [];
  try {
    const r = await fetch(mailbox.feed, { signal: AbortSignal.timeout(15000) });
    if (!r.ok) throw new Error(`answered ${r.status}`);
    const j = await r.json();
    return (j.shows || []).map(fromMailbox);
  } catch (e: any) {
    // Don't fail the whole site build if Mailbox is briefly down; shows come back on the next build.
    console.warn(`[shows] Couldn't load shows from Mailbox (${e.message}). Building with the shows in site.config.ts.`);
    return [];
  }
}

/** Upcoming shows, soonest first (built once per site build). */
export function getUpcoming(): Promise<Show[]> {
  loaded ??= loadMailbox().then((fromMb) => {
    const today = todayStr();
    const typed = manual.filter((s) => s.date >= today).map(fromConfig)
      .filter((s) => !fromMb.some((m) => m.date === s.date && m.title.toLowerCase() === s.title.toLowerCase()));
    return [...fromMb, ...typed].sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
  });
  return loaded;
}

/** Past shows typed into site.config.ts, most recent first. */
export function getPast(): Show[] {
  const today = todayStr();
  return manual.filter((s) => s.date < today).map(fromConfig).sort((a, b) => sortKey(b).localeCompare(sortKey(a)));
}
