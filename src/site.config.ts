// ─────────────────────────────────────────────────────────────
//  CARLOS RISING — SITE CONTENT
//  This is the one file to edit for bio, links, shows, press, etc.
//  Content below was brought over from carlosrising.com (Squarespace).
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Carlos Rising',
  url: 'https://carlosrising.com',
  handle: '@carlosrising',
  tagline: 'Music is best heard up close.',
  description:
    'Carlos Rising is a singer-songwriter from Wilmington, NC, who believes music is best heard up close. Music, shows, blog and press kit.',
  bookingEmail: 'booking@carlosrising.com',
  generalEmail: '', // optional second address; leave '' to hide it
  location: 'Wilmington, NC',
  genre: 'Singer-songwriter',
};

// Design switches
export const design = {
  showIntro: true, // the "tear here" title card on the homepage (shows once per visit)
};

// ─────────────────────────────────────────────────────────────
//  LINK IN BIO  →  carlosrising.com/links
//  Put this URL in your Instagram / TikTok bio. Edit the list below
//  any time: add, remove or reorder links. `style` sets the colour:
//  'red' (featured), 'mustard', 'denim' or 'paper'.
// ─────────────────────────────────────────────────────────────
export const links = {
  note: 'Music is best heard up close. Here’s everything in one place.',
  // Turn the automatic sections on/off (they pull from the rest of this file)
  showNextShow: true, // first upcoming date from `shows` (hidden when there are none)
  showLatestRelease: true, // first item in `releases`
  showLatestPost: true, // newest blog post
  showMerch: true,
  showHostCard: true, // the big “Host a house show” card at the top → /house-shows
  buttons: [
    { label: 'Stream “Amsterdam”', sub: 'The debut album, out now', url: 'https://open.spotify.com/track/6dmaJr0ZJhHuhxT8SuavjK', style: 'red' },
    { label: 'The story behind “Amsterdam”', sub: 'On the blog', url: '/blog/amsterdam', style: 'mustard' },
    { label: 'Spotify', sub: 'Follow along', url: 'https://open.spotify.com/artist/0BeAuKNzkpVr6w0nLi5tro', style: 'denim' },
    { label: 'Apple Music', url: 'https://music.apple.com/us/artist/carlos-rising/1457933838', style: 'paper' },
    { label: 'YouTube', sub: 'Live sessions & videos', url: 'https://www.youtube.com/@carlosrisingmusic', style: 'paper' },
    { label: 'CampSnap Camera', sub: 'The camera I shoot with', url: 'https://www.campsnapphoto.com/CARLOSRISING', style: 'paper' },
    { label: 'Press kit (EPK)', sub: 'Bio, photos, booking', url: '/epk', style: 'paper' },
  ],
};

export const nav = [
  { label: 'Music', href: '/music' },
  { label: 'Shows', href: '/shows' },
  { label: 'Host a Show', href: '/house-shows', hl: true },
  { label: 'Blog', href: '/blog' },
  { label: 'EPK', href: '/epk' },
  { label: 'Contact', href: '/contact' },
];

// Leave a URL as '' to hide that icon everywhere.
export const socials = {
  instagram: 'https://instagram.com/carlosrising',
  tiktok: 'https://www.tiktok.com/@carlosrising',
  youtube: 'https://www.youtube.com/@carlosrisingmusic',
  facebook: 'https://facebook.com/carlosrisingmusic',
  spotify: 'https://open.spotify.com/artist/0BeAuKNzkpVr6w0nLi5tro',
  appleMusic: 'https://music.apple.com/us/artist/carlos-rising/1457933838',
  bandcamp: '',
};

// "Amsterdam" on every platform (used on the Music page and EPK)
export const albumLinks = [
  { name: 'Spotify', url: 'https://open.spotify.com/track/6dmaJr0ZJhHuhxT8SuavjK' },
  { name: 'Apple Music', url: 'https://music.apple.com/us/song/amsterdam/1869531485' },
  { name: 'Tidal', url: 'https://tidal.com/album/490058293/u' },
  { name: 'Amazon Music', url: 'https://music.amazon.com/albums/B0GH4XZ953' },
  { name: 'YouTube', url: 'https://youtu.be/ax5U2IczE9s' },
];

// Mailbox connection: shows (from Mailbox and House Band) and RSVPs.
// Copy these two from Mailbox → Settings → Website. They aren't passwords: they're part of your public site.
export const mailboxConnection = {
  url: 'https://mailbox-mu-ten.vercel.app',
  key: 'deec39478ffe04dc80', // the MAILBOX_KEY value from Mailbox → Settings → Website
};

// Spotify player: the part after open.spotify.com/
export const spotifyEmbed = 'artist/0BeAuKNzkpVr6w0nLi5tro';

// YouTube: the Videos TV lists your channel's long-form videos automatically (newest first, no Shorts),
// fetched when the site is built. Videos listed below are added after those (older favourites).
export const youtubeChannelId = 'UCtjy9BsyOWktupvWC_SS8ww';
// YouTube video IDs (the part after watch?v=).
export const videos: { id: string; title: string }[] = [
  { id: 'ax5U2IczE9s', title: 'Amsterdam' },
  { id: 'dn1xYRjAqio', title: 'Change the World — Live on The Voice' },
  { id: '4m1CeObxGkM', title: 'Glory — Live at School House Studio' },
  { id: 'WZy2dKRLXCY', title: 'Blame — Live at UNCW Digital Drip' },
  { id: 'VaTUS4EmLEw', title: 'Hard to Please — Live at Bourgie Nights' },
];

// Full discography, newest first. `link` opens it on Spotify; `cover` is in /public/images/covers.
// `credit` is for releases by other artists you're featured on.
// The first one is "Now playing" on the homepage and link page.
const spotifySearch = (q: string) => `https://open.spotify.com/search/${encodeURIComponent(q)}`;
export const releases: { title: string; type: string; year: string; cover: string; link: string; credit?: string; tracks?: string[] }[] = [
  { title: 'Amsterdam', type: 'Album', year: '2026', cover: '/images/covers/amsterdam.jpg', link: 'https://open.spotify.com/track/6dmaJr0ZJhHuhxT8SuavjK',
    tracks: ['Hard to Please', 'For the Fire', 'Runaway Train', 'Amsterdam', 'Peace of Mind', 'Bad For My Health', 'Life', 'Montana', 'So Close... So Far', 'Glory'] },
  { title: 'For the Fire', type: 'Single', year: '2026', cover: '/images/covers/for-the-fire.jpg', link: 'https://open.spotify.com/track/7zQfGNk4DwN8kQIl33AHqr' },
  { title: 'Hard to Please', type: 'Single', year: '2026', cover: '/images/covers/hard-to-please.jpg', link: 'https://open.spotify.com/track/1e8N0nNxFdWpoHjezH5Icg' },
  { title: 'If I Only Had a Day', type: 'Single', year: '2024', cover: '/images/covers/if-i-only-had-a-day.jpg', link: spotifySearch('If I Only Had a Day Carlos Rising') },
  { title: 'Drifting', type: 'Single', year: '2024', cover: '/images/covers/drifting.jpg', link: 'https://open.spotify.com/track/3aMqcYQinFdmGqt8DjpiOU' },
  { title: 'It’s Just a Phase', type: 'EP', year: '2024', cover: '/images/covers/its-just-a-phase.jpg', link: spotifySearch("It's Just a Phase Carlos Rising"),
    tracks: ['Blame', 'Simply in Love', 'Counter', 'Say That You Love Me Again', 'Money', 'Blue For You'] },
  { title: 'Say That You Love Me Again', type: 'Single', year: '2023', cover: '/images/covers/say-that-you-love-me-again.jpg', link: spotifySearch('Say That You Love Me Again Carlos Rising') },
  { title: 'Money', type: 'Single', year: '2023', cover: '/images/covers/money.jpg', link: spotifySearch('Money Carlos Rising') },
  { title: 'Simply in Love', type: 'Single', year: '2023', cover: '/images/covers/simply-in-love.jpg', link: 'https://open.spotify.com/track/2l3vDZiOi6c8NLoMv3LmP1' },
  { title: 'Haven of Rest', type: 'Single', year: '2021', cover: '/images/covers/haven-of-rest.jpg', link: spotifySearch('Haven of Rest Kalee Carlos Rising'), credit: 'Kalee feat. Carlos Rising' },
  { title: 'Peacemaker', type: 'Single', year: '2020', cover: '/images/covers/peacemaker.jpg', link: 'https://open.spotify.com/track/2PcFlzPo3zzXOpGVs8jJUU' },
  { title: 'Re.Created', type: 'EP', year: '2019', cover: '/images/covers/re-created.jpg', link: spotifySearch('Re.Created Caroline Ward Carlos Rising'), credit: 'Caroline Ward, Re.Created & Carlos Rising' },
];

// Shows. Once Mailbox is connected (MAILBOX_URL + MAILBOX_KEY in Netlify), upcoming shows come from
// Mailbox and House Band automatically, so you don't need to type them here. Use this list for past
// shows (they appear under "Past shows"), or for shows you'd rather add by hand.
export const shows: { date: string; time?: string; title: string; venue: string; city: string; address?: string; tickets?: string; free?: boolean; note?: string }[] = [
  // Dates in YYYY-MM-DD. Past dates move to "Past shows" automatically.
  // { date: '2027-01-18', time: '7:00 PM', title: 'House Show', venue: 'A Living Room', city: 'Wilmington, NC', tickets: '', note: 'Address sent with RSVP' },
];

export const bio = {
  oneLine: 'Carlos Rising is a singer-songwriter from Wilmington, NC, who believes music is best heard up close.',
  short:
    "Carlos Rising is a singer-songwriter from Wilmington, NC, who believes music is best heard up close. After turning chairs on Season 23 of NBC's The Voice and crowdfunding his debut album, Amsterdam, without a record label, he has gone all in on house shows and intimate gatherings, building a community of music lovers who would rather share a song in a living room than keep scrolling for music alone.",
  long: [
    'Carlos Rising thinks listening to music has gotten a little lonely. The industry keeps handing people artists who feel built for an algorithm more than a room, and it asks them to listen alone, one subscription and one pair of headphones at a time, while they keep scrolling for music they never really sit with. Carlos says that without bitterness. He simply believes something has been lost, and he has made it his work to help find it again.',
    "His own story with music started early. A pastor's kid who grew up on Christian music, he picked up the guitar at 11 and wrote his first songs at 14. He went on to earn a degree in Music Business from Lee University in 2017, then spent a few years working toward a more conventional path until the pandemic cost him his job in Seattle in 2020. After nine months back home in Tennessee, he decided to commit fully to music, and in 2021 he moved to Wilmington, North Carolina, where he formed the band Holy Heat with his cousin and longtime collaborator, Christian Black.",
    'In 2023, Carlos stepped onto the stage of NBC\'s The Voice for Season 23, singing Eric Clapton\'s "Change the World" in a blind audition that turned the chairs of both Blake Shelton and Kelly Clarkson. He chose Team Blake during Shelton\'s final season on the show. His releases include "Peacemaker," his most streamed song, the six-song EP It\'s Just a Phase, and two singles in 2024, "Drifting" and "If I Only Had a Day," both tied to the arrival of his daughter, Luna.',
    'His debut album, Amsterdam, came together the way he hopes all of his music will, with people gathered around it. In January 2025, friends, family and fans helped him raise $15,000 in 30 days to make the record without a label. Produced by Christian and Demetri Forakis and recorded at School House Studio in Wilmington and Libby Lane Studios near Nashville, Amsterdam was released on March 27, 2026, with a public commitment to 100% human, no-AI production. Its cover was shot in Amsterdam by his brother-in-law, Joel.',
    "These days, Carlos keeps thinking about Los Angeles in the 1970s, when songwriters gathered in each other's living rooms in places like Laurel Canyon and played new songs for whoever was there. Nobody was performing for a camera, and the songs traveled from one room to the next because someone loved them enough to share. That is the atmosphere he is working to build today through house shows and intimate gatherings, where the music is the reason everyone came and the rooms are small enough for people to actually talk to each other when the last song ends.",
    'Between being a husband, a dad, and holding down a full-time job, Carlos has learned to protect the time music needs, and he invites anyone who cares about that kind of night to come along on the journey.',
  ],
};

export const stats = [
  { value: '2', label: 'Chairs turned on NBC’s The Voice' },
  { value: '$15K', label: 'Raised by fans in 30 days for Amsterdam' },
  { value: '100%', label: 'Human-made, no-AI production' },
];

// Quotes (shown as newspaper clippings in the EPK)
export const press = [
  { quote: '… Carlos is incredibly talented', source: 'Blake Shelton' },
  { quote: '… [he] can sing anything… [he is] that guy', source: 'Kelly Clarkson' },
  { quote: '… has this Jamiroquai tone to [his] voice', source: 'Chance the Rapper' },
  { quote: '… beautiful tone, husky vocals, [his] voice reminds me of James Morrison', source: 'Niall Horan' },
];

// Press coverage (linked list in the EPK)
export const articles = [
  { title: 'Rock & Roamer: Summer 2023', outlet: 'Rock & Roamer', url: 'https://issuu.com/rockandroamer/docs/summer2023' },
  { title: 'Appearing on The Voice transformed the way musician Carlos Rising saw his "weaknesses"', outlet: 'WHQR · CoastLine', url: 'https://www.whqr.org/show/coastline/2024-02-12/coastline-appearing-on-the-voice-transformed-the-way-musician-carlos-rising-saw-his-weaknesses' },
  { title: "A year after shining on 'The Voice,' Wilmington singer looks to enter a new 'Phase'", outlet: 'StarNews', url: 'https://www.starnewsonline.com/story/entertainment/music/2024/01/30/a-year-after-the-voice-wilmington-singer-carlos-rising-has-ep-tour-its-just-a-phase/72189288007/' },
  { title: 'Why Carlos Rising’s Blind Audition Sparked Blake and Kelly’s 1st Fight of the Season', outlet: 'NBC Insider', url: 'https://www.nbc.com/nbc-insider/carlos-rising-change-the-world-the-voice-season-23-blind-audition' },
  { title: 'Carlos Rising Releases New Lo-Fi Single Titled ‘Simply in Love’', outlet: 'Ritz Herald', url: 'https://ritzherald.com/carlos-rising-releases-new-lo-fi-single-titled-simply-in-love/' },
  { title: 'Wilmington Singer Wows Panel on Season Premiere of NBC Show ‘The Voice’', outlet: 'Yahoo Entertainment', url: 'https://www.yahoo.com/entertainment/wilmington-singer-wows-panel-season-142844093.html' },
  { title: 'Wilmington-Based Musician Earns Spot on TV Show ‘The Voice’', outlet: 'WECT', url: 'https://www.wect.com/2023/03/08/wilmington-based-musician-earns-spot-tv-show-voice/' },
];

// Press photos: hi-res file in /public/press, smaller preview in /public/images/press
export const pressPhotos = [
  { name: 'brick-wall', label: 'Brick Wall' },
  { name: 'ivy', label: 'Ivy' },
  { name: 'white-wall-seated', label: 'White Wall · Seated' },
  { name: 'white-wall-portrait', label: 'White Wall · Portrait' },
  { name: 'cafe-chair', label: 'Café Chair' },
  { name: 'doorway', label: 'Doorway' },
  { name: 'red-wall', label: 'Red Wall' },
  { name: 'city-market', label: 'City Market' },
  { name: 'amsterdam-bike', label: 'Amsterdam' },
];

export const epkExtras = {
  setup: 'Available solo acoustic, as a trio, or with a full band. Stage plots for each are below.',
  stagePlots: [
    { label: 'Stage plot: acoustic', file: '/press/carlos-rising-stage-plot-acoustic.pdf' },
    { label: 'Stage plot: trio', file: '/press/carlos-rising-stage-plot-trio.pdf' },
    { label: 'Stage plot: full band', file: '/press/carlos-rising-stage-plot-full-band.pdf' },
  ],
};
