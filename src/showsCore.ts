// Shared by the site build AND visitors' browsers: turning Mailbox / site.config shows into one
// list, and drawing them (ticket stubs, the homepage "Next show" card, the link page ticket).
// Plain strings on purpose, so the exact same markup is made in both places.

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
export interface ManualShow { date: string; time?: string; title: string; venue: string; city: string; address?: string; tickets?: string; free?: boolean; note?: string }

const weekdayOf = (d: string) => new Date(d + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'long' });
const to24 = (t: string) => { const m = String(t || '').match(/(\d{1,2}):(\d{2})\s*([AP]M)?/i); if (!m) return '99:99'; let h = +m[1] % 12; if (/p/i.test(m[3] || '')) h += 12; if (!m[3] && +m[1] === 12) h = 12; return `${String(h).padStart(2, '0')}:${m[2]}`; };
const sortKey = (s: Show) => `${s.date} ${to24(s.time)}`;
export const todayStr = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' }); // YYYY-MM-DD

export function fromConfig(s: ManualShow): Show {
  return {
    title: s.title, date: s.date, time: s.time || '', weekday: weekdayOf(s.date), venue: s.venue, city: s.city,
    address: s.address || '', addressAfterRsvp: false, lineup: [], links: { instagram: '', facebook: '', website: '' },
    tickets: s.tickets || '', free: !!s.free, rsvp: false, note: s.note || '',
  };
}
export function fromMailbox(e: any): Show {
  return {
    id: e.id, title: e.title, date: e.date, time: e.time, weekday: e.weekday, venue: e.venue || '', city: e.city || '',
    address: e.address || '', addressAfterRsvp: !!e.address_after_rsvp, lineup: e.lineup || [],
    links: { instagram: e.venue_links?.instagram || '', facebook: e.venue_links?.facebook || '', website: e.venue_links?.website || '' },
    tickets: e.tickets_url || '', free: !!e.is_free, rsvp: !!e.rsvp, note: '',
  };
}
/** Mailbox shows plus upcoming ones typed in site.config.ts (no duplicates), soonest first. */
export function mergeUpcoming(fromMb: Show[], manual: ManualShow[], today = todayStr()): Show[] {
  const typed = manual.filter((s) => s.date >= today).map(fromConfig)
    .filter((s) => !fromMb.some((m) => m.date === s.date && m.title.toLowerCase() === s.title.toLowerCase()));
  return [...fromMb.filter((s) => s.date >= today), ...typed].sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
}
export const pastOf = (manual: ManualShow[], today = todayStr()) =>
  manual.filter((s) => s.date < today).map(fromConfig).sort((a, b) => sortKey(b).localeCompare(sortKey(a)));

/** A fingerprint of a list, so the browser only redraws when something actually changed. */
export const sigOf = (shows: Show[]) => {
  const s = JSON.stringify(shows); let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return String(h >>> 0);
};

// ---------- Drawing ----------
const esc = (v: unknown) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const colors = ['var(--red)', 'var(--mustard)', 'var(--denim)'];
const fmt = (d: string) => { const dt = new Date(d + 'T12:00:00'); return { m: dt.toLocaleString('en-US', { month: 'short' }), d: dt.getDate(), y: dt.getFullYear(), long: dt.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }), short: dt.toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric' }), wd: dt.toLocaleString('en-US', { weekday: 'short' }) }; };
const mapUrl = (a: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a)}`;
const contactRsvp = (s: Show) => `/contact?subject=${encodeURIComponent(`RSVP: ${s.title} ${s.date}`)}`;
const where = (s: Show, sep = ' · ') => [s.venue, s.city].filter(Boolean).join(sep);
const ICONS: Record<string, string> = {
  instagram: 'M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 3.6a6.2 6.2 0 100 12.4 6.2 6.2 0 000-12.4zM12 16a4 4 0 110-8 4 4 0 010 8zm6.4-11.8a1.4 1.4 0 100 2.9 1.4 1.4 0 000-2.9z',
  facebook: 'M24 12a12 12 0 10-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0024 12z',
  website: 'M12 0a12 12 0 100 24 12 12 0 000-24zm7.9 7h-3.4a17 17 0 00-1.5-4.6A9.6 9.6 0 0119.9 7zM12 2.4c.9 1.3 1.7 2.9 2.1 4.6H9.9c.4-1.7 1.2-3.3 2.1-4.6zM2.6 14a9.8 9.8 0 010-4h3.9a20 20 0 000 4H2.6zm.9 2.4h3.4c.4 1.7.9 3.2 1.6 4.6a9.6 9.6 0 01-5-4.6zM6.9 7H3.5a9.6 9.6 0 015-4.6C7.9 3.8 7.3 5.3 6.9 7zM12 21.6c-.9-1.3-1.7-2.9-2.1-4.6h4.2c-.4 1.7-1.2 3.3-2.1 4.6zm2.5-7H9.5a17.6 17.6 0 010-4h5a17.6 17.6 0 010 4zm.4 6.4c.7-1.4 1.2-2.9 1.6-4.6h3.4a9.6 9.6 0 01-5 4.6zm2-7a20 20 0 000-4h3.9a9.8 9.8 0 010 4h-3.9z',
};
/** Attributes that open the RSVP form (see RsvpDialog.astro). */
const rsvpAttrs = (s: Show, f: ReturnType<typeof fmt>) =>
  `data-rsvp="${esc(s.id)}" data-title="${esc(s.title)}" data-when="${esc(f.long + (s.time ? ` · ${s.time}` : ''))}" data-where="${esc(where(s))}" data-home="${s.addressAfterRsvp ? '1' : ''}"`;

/** Ticket stubs. Hover the stub and it starts to tear off. */
export function ticketsHtml(shows: Show[], { past = false, canRsvp = false } = {}): string {
  return `<ul class="tickets">${shows.map((s, i) => {
    const f = fmt(s.date);
    const socials = (['instagram', 'facebook', 'website'] as const).filter((k) => s.links[k]);
    const button = past ? '' : s.tickets
      ? `<a class="btn paper" href="${esc(s.tickets)}" target="_blank" rel="noopener">Tickets</a>`
      : s.rsvp && canRsvp && s.id != null
        ? `<button type="button" class="btn paper" ${rsvpAttrs(s, f)}>RSVP</button>`
        : `<a class="btn paper" href="${esc(contactRsvp(s))}">RSVP</a>`;
    return `<li class="ticket stop ${i % 2 ? 'tilt-r2' : 'tilt-l2'}${past ? ' past' : ''}" style="--c:${colors[i % 3]};--d:${(i * 0.08).toFixed(2)}s">
      <div class="t-main">
        <div class="t-date"><span class="label">${esc(f.m)}</span><span class="title">${f.d}</span><span class="label t-y">${f.y}</span></div>
        <div class="t-info">
          <span class="label t-no">Admit One · No. ${String(1000 + i * 37 + f.d).padStart(5, '0')}${!past && s.free ? '<span class="t-free">Free</span>' : ''}</span>
          <span class="title t-title">${esc(s.title)}</span>
          <span class="t-meta t-when">${esc(s.weekday)}${s.time ? ` · ${esc(s.time)}` : ''}</span>
          <span class="t-meta">${esc(s.venue)}${s.venue && (s.address || s.city) ? ' · ' : ''}${s.address
            ? `<a class="t-addr" href="${esc(mapUrl(s.address))}" target="_blank" rel="noopener">${esc(s.address)}</a>` : esc(s.city)}</span>
          ${!past && s.addressAfterRsvp ? '<span class="t-meta t-home">House show: the address comes by email when you RSVP</span>' : ''}
          ${s.lineup.length ? `<span class="t-meta t-lineup">${esc(s.lineup.join(' · '))}</span>` : ''}
          ${s.note ? `<span class="t-meta">${esc(s.note)}</span>` : ''}
          ${socials.length ? `<span class="t-soc">${socials.map((k) => `<a href="${esc(s.links[k])}" target="_blank" rel="noopener" aria-label="${esc(`${s.venue} on ${k === 'website' ? 'the web' : k}`)}" title="${esc(`${s.venue}: ${k}`)}"><svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="${ICONS[k]}"/></svg></a>`).join('')}</span>` : ''}
        </div>
        ${past ? '<span class="t-stamp">Played!</span>' : ''}
      </div>
      <div class="t-stub"><span class="t-admit">${s.free ? 'Free' : 'Admit One'}</span>${button}</div>
    </li>`;
  }).join('')}</ul>`;
}

/** Homepage hero: the "Next show" card. Returns the card's link and its inside. */
export function nextCardHtml(next: Show | undefined): { href: string; inner: string } {
  if (!next) return {
    href: '/contact?subject=Host%20a%20house%20show',
    inner: '<span class="label">Next Show</span><span class="title hcard-t">To be<br/>announced</span><span class="hcard-m">Want one at<br />your place?</span><span class="stripes center"><span></span><span></span><span></span></span>',
  };
  const f = fmt(next.date);
  return {
    href: '/shows',
    inner: `<span class="label">Next Show</span><span class="title hcard-t">${esc(next.title)}</span>
      <span class="hcard-m">${esc(f.short)}${next.time ? `<br />${esc(next.time)}` : ''}</span>
      <span class="hcard-m">${esc(where(next))}${next.free ? '<br /><b class="hcard-free">Free</b>' : ''}</span>
      <span class="stripes center"><span></span><span></span><span></span></span>`,
  };
}

/** Link page: the next show as a tappable ticket. Empty string when there's no show. */
export function linksTicketHtml(next: Show | undefined, canRsvp = false): string {
  if (!next) return '';
  const f = fmt(next.date);
  const inner = `<span class="tix-main">
      <span class="tix-date"><span class="label">${esc(f.m)}</span><span class="title">${f.d}</span></span>
      <span class="tix-info">
        <span class="label tix-k">Next show · ${next.free ? 'Free' : 'Admit one'}</span>
        <span class="title tix-t">${esc(next.title)}</span>
        <span class="tix-m">${esc(f.wd)}${next.time ? ` · ${esc(next.time)}` : ''} · ${esc(where(next, ', '))}</span>
      </span>
    </span>
    <span class="tix-stub"><span>${next.tickets ? 'Tickets' : 'RSVP'}</span></span>`;
  if (next.tickets) return `<a class="tix stop" style="--d:.15s" href="${esc(next.tickets)}" target="_blank" rel="noopener">${inner}</a>`;
  if (next.rsvp && canRsvp && next.id != null) return `<button type="button" class="tix stop" style="--d:.15s" ${rsvpAttrs(next, f)}>${inner}</button>`;
  return `<a class="tix stop" style="--d:.15s" href="${esc(contactRsvp(next))}">${inner}</a>`;
}
