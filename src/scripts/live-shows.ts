// Live shows: after the page loads, ask Mailbox for the latest shows and redraw the show spots
// (ticket lists, the homepage "Next show" card, the link page ticket) if anything changed.
// The page already has the shows from when it was built, so if Mailbox can't be reached nothing breaks.
import { fromMailbox, mergeUpcoming, sigOf, ticketsHtml, nextCardHtml, linksTicketHtml, type ManualShow } from '../showsCore';

const feed = document.body.dataset.feed;
const spots = document.querySelectorAll<HTMLElement>('[data-live]');
if (feed && spots.length) {
  let manual: ManualShow[] = [];
  try { manual = JSON.parse(document.getElementById('manual-shows')?.textContent || '[]'); } catch {}
  fetch(feed, { cache: 'no-cache' })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((j) => {
      const up = mergeUpcoming((j.shows || []).map(fromMailbox), manual);
      let changed = false;
      spots.forEach((el) => {
        const kind = el.dataset.live;
        if (kind === 'tickets') {
          const limit = Number(el.dataset.limit) || 0;
          const list = limit ? up.slice(0, limit) : up;
          const sig = sigOf(list);
          if (sig === el.dataset.sig) return;
          el.dataset.sig = sig;
          el.innerHTML = list.length ? ticketsHtml(list, { canRsvp: true }) + (el.dataset.more || '') : el.dataset.empty || '';
          changed = true;
        } else if (kind === 'next-card') {
          const sig = sigOf(up.slice(0, 1));
          if (sig === el.dataset.sig) return;
          el.dataset.sig = sig;
          const c = nextCardHtml(up[0]);
          el.setAttribute('href', c.href); el.innerHTML = c.inner;
        } else if (kind === 'links-ticket' && el.dataset.on) {
          const sig = sigOf(up.slice(0, 1));
          if (sig === el.dataset.sig) return;
          el.dataset.sig = sig;
          el.innerHTML = linksTicketHtml(up[0], true);
          changed = true;
        }
      });
      // New ticket stubs: let the page give them their stop-motion entrance
      if (changed) window.dispatchEvent(new Event('live:shows'));
    })
    .catch((e) => console.warn('Live shows: kept the built-in list', e));
}
