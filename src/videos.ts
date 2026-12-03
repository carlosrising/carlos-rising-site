// Videos for the retro TV: the channel's long-form uploads (YouTube's "UULF" list, which leaves out
// Shorts), read from YouTube's public feed when the site is built, newest first. Videos typed into
// `videos` in site.config.ts are added after them (older favourites the feed no longer includes).
import { videos as extra, youtubeChannelId } from './site.config';

export interface Video { id: string; title: string; date?: string }

const decode = (s: string) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
// "Carlos Rising - Peace of Mind // Live at Ted's" → "Peace of Mind // Live at Ted's"
const tidy = (t: string) => decode(t).replace(/^\s*carlos rising\s*[-–—:]\s*/i, '').replace(/\s+/g, ' ').trim();

/** The long-form playlist id for a channel (UC… → UULF…). Also used to "play everything". */
export const longformList = youtubeChannelId ? 'UULF' + youtubeChannelId.replace(/^UC/, '') : '';

let loaded: Promise<Video[]> | null = null;
async function loadFeed(): Promise<Video[]> {
  if (!longformList) return [];
  try {
    const r = await fetch(`https://www.youtube.com/feeds/videos.xml?playlist_id=${longformList}`, { signal: AbortSignal.timeout(15000) });
    if (!r.ok) throw new Error(`answered ${r.status}`);
    const xml = await r.text();
    return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => ({
      id: (e.match(/<yt:videoId>([^<]+)</) || [])[1] || '',
      title: tidy((e.match(/<title>([^<]*)</) || [])[1] || ''),
      date: ((e.match(/<published>([^<]+)</) || [])[1] || '').slice(0, 10),
      short: /youtube\.com\/shorts\//.test(e),
    })).filter((v) => v.id && !v.short).map(({ short, ...v }) => v);
  } catch (e: any) {
    console.warn(`[videos] Couldn't read the YouTube feed (${e.message}). Using the videos in site.config.ts.`);
    return [];
  }
}

/** All videos for the TV: feed first, then extras from site.config.ts (no duplicates). */
export function getVideos(): Promise<Video[]> {
  loaded ??= loadFeed().then((feed) => [...feed, ...extra.filter((v) => !feed.some((f) => f.id === v.id)).map((v) => ({ ...v, title: tidy(v.title) }))]);
  return loaded;
}
