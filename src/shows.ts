// Shows for the website.
// Upcoming shows come from Mailbox (which also brings in House Band gigs). They're drawn when the
// site is built AND refreshed in each visitor's browser (src/scripts/live-shows.ts), so a gig added in
// House Band shows up within a minute or two without rebuilding the site.
// Shows typed into `shows` in site.config.ts are added too (handy for past shows, or without Mailbox).
import { shows as manual, mailboxConnection } from './site.config';
import { fromMailbox, mergeUpcoming, pastOf, type Show } from './showsCore';
export type { Show } from './showsCore';

// The Mailbox address and website code: from site.config.ts, or MAILBOX_URL / MAILBOX_KEY if set
// in the host's settings. Values pasted with their label ("MAILBOX_KEY=…") are fine too.
const env = import.meta.env;
const clean = (v: unknown, name: string) => String(v || '').trim().replace(new RegExp(`^${name}\\s*=\\s*`, 'i'), '').replace(/^["']|["']$/g, '').trim();
const base = (clean(env.MAILBOX_URL, 'MAILBOX_URL') || clean(mailboxConnection.url, 'MAILBOX_URL')).replace(/\/$/, '');
const key = clean(env.MAILBOX_KEY, 'MAILBOX_KEY') || clean(mailboxConnection.key, 'MAILBOX_KEY');
export const mailbox = base && key ? { feed: `${base}/public/${key}/shows`, rsvp: `${base}/public/${key}/rsvp`, message: `${base}/public/${key}/message` } : null;

let loaded: Promise<Show[]> | null = null;
async function loadMailbox(): Promise<Show[]> {
  if (!mailbox) return [];
  try {
    const r = await fetch(mailbox.feed, { signal: AbortSignal.timeout(15000) });
    if (!r.ok) throw new Error(`answered ${r.status}`);
    return ((await r.json()).shows || []).map(fromMailbox);
  } catch (e: any) {
    // Don't fail the build if Mailbox is briefly down; visitors' browsers load the shows anyway.
    console.warn(`[shows] Couldn't load shows from Mailbox (${e.message}). Visitors' browsers will load them live.`);
    return [];
  }
}

/** Upcoming shows, soonest first (fetched once per build). */
export function getUpcoming(): Promise<Show[]> {
  loaded ??= loadMailbox().then((fromMb) => mergeUpcoming(fromMb, manual));
  return loaded;
}
/** Past shows typed into site.config.ts, most recent first. */
export const getPast = (): Show[] => pastOf(manual);
