// ─────────────────────────────────────────────────────────────
//  CARLOS RISING — SITE CONTENT
//  This is the one file to edit for bio, links, shows, press, etc.
//  Anything marked  // REPLACE  is placeholder text — swap in the
//  real copy from your Squarespace site.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Carlos Rising',
  url: 'https://carlosrising.com',
  handle: '@carlosrising',
  tagline: 'Songs for living rooms, back porches and anywhere people gather.', // REPLACE
  description:
    'Carlos Rising — singer-songwriter. Music, shows, blog and electronic press kit.', // REPLACE
  bookingEmail: 'booking@carlosrising.com', // REPLACE
  generalEmail: 'hello@carlosrising.com', // REPLACE
  location: 'Hometown, USA', // REPLACE
  genre: 'Folk · Americana · Singer-songwriter', // REPLACE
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
  headline: 'Hey, I’m Carlos.', // REPLACE if you like
  note: 'Songs for living rooms. Here’s everything in one place.', // REPLACE
  // Turn the automatic sections on/off (they pull from the rest of this file)
  showNextShow: true, // first upcoming date from `shows`
  showLatestRelease: true, // first item in `releases`
  showLatestPost: true, // newest blog post
  showMerch: true,
  buttons: [
    // REPLACE urls — these show as big tappable buttons, in this order
    { label: 'Listen to “House Show”', sub: 'Out now everywhere', url: '/music', style: 'red' },
    { label: 'Host a house show', sub: 'Bring the tour to your living room', url: '/contact?subject=Host a house show', style: 'mustard' },
    { label: 'Upcoming shows & RSVP', sub: 'Most are in living rooms', url: '/shows', style: 'denim' },
    { label: 'Watch on YouTube', sub: 'Live sessions & videos', url: 'https://youtube.com/@carlosrising', style: 'paper' },
    { label: 'Read the blog', sub: 'Dispatches from the road', url: '/blog', style: 'paper' },
    { label: 'Press kit (EPK)', sub: 'Bio, photos, booking', url: '/epk', style: 'paper' },
  ],
};

export const nav = [
  { label: 'Music', href: '/music' },
  { label: 'Shows', href: '/shows' },
  { label: 'Blog', href: '/blog' },
  { label: 'EPK', href: '/epk' },
  { label: 'Contact', href: '/contact' },
];

// Leave a URL as '' to hide that icon everywhere.
export const socials = {
  instagram: 'https://instagram.com/carlosrising',
  tiktok: 'https://tiktok.com/@carlosrising',
  youtube: 'https://youtube.com/@carlosrising',
  facebook: '',
  spotify: '', // REPLACE with your Spotify artist URL
  appleMusic: '', // REPLACE
  bandcamp: '', // REPLACE
};

// Spotify embed: open your artist / album / track in Spotify → Share → Copy link.
// Paste just the part after open.spotify.com/ e.g. 'artist/0abc123...'
export const spotifyEmbed = ''; // REPLACE e.g. 'artist/XXXXXXXX'

// YouTube video IDs (the part after watch?v=). First one is featured.
export const videos: { id: string; title: string }[] = [
  // { id: 'dQw4w9WgXcQ', title: 'Live at the House Show' },  // REPLACE
];

export const releases = [
  // REPLACE — your real releases. cover is a path in /public/images
  {
    title: 'House Show',
    type: 'Single',
    year: '2026',
    cover: '/images/carlos-portrait.jpg',
    link: '#',
  },
  {
    title: 'Back Porch Sessions',
    type: 'EP',
    year: '2025',
    cover: '/images/carlos-wall.jpg',
    link: '#',
  },
];

export const shows = [
  // REPLACE — dates in YYYY-MM-DD. Past dates move to "Past shows" automatically.
  {
    date: '2026-12-14',
    time: '4:00 PM',
    title: 'House Show',
    venue: 'Your Place',
    city: 'Hometown, USA',
    tickets: '',
    note: 'Address sent with RSVP',
  },
  {
    date: '2027-01-18',
    time: '8:00 PM',
    title: 'Listening Room Set',
    venue: 'The Venue',
    city: 'Somewhere, USA',
    tickets: '#',
    note: '',
  },
  {
    date: '2026-11-14',
    time: '4:00 PM',
    title: 'House Show',
    venue: 'Your Place',
    city: 'Hometown, USA',
    tickets: '',
    note: '',
  },
];

export const bio = {
  // REPLACE all three with your real bio
  oneLine:
    'Carlos Rising is a singer-songwriter who plays the kind of shows where the audience sits on the floor.',
  short:
    'Carlos Rising writes warm, plainspoken songs built on acoustic guitar and a voice that carries to the back of the room — even when the room is someone’s living room. Known for the House Show Tour, he brings music to the places people actually live.',
  long: [
    'Carlos Rising writes warm, plainspoken songs built on acoustic guitar and a voice that carries to the back of the room — even when the room is someone’s living room.',
    'What started as playing for friends turned into the House Show Tour: a run of intimate shows in homes, backyards and small rooms, where the line between performer and audience disappears.',
    'His songs are about home — leaving it, finding it, building it with other people. Live, they’re quiet enough to hear a pin drop and loud enough to get everyone singing the last chorus.',
  ],
};

export const stats = [
  // REPLACE with real numbers (or delete any you don't want)
  { value: '40+', label: 'House shows played' },
  { value: '12', label: 'States toured' },
  { value: '250K', label: 'Streams' },
];

export const press = [
  // REPLACE with real quotes
  { quote: 'Every song feels like it was written for the room it’s played in.', source: 'Local Music Blog' },
  { quote: 'A rare performer who makes fifty strangers feel like old friends.', source: 'Hometown Weekly' },
];

export const epkExtras = {
  // Optional downloads. Put files in /public/press and link them here.
  techRider: '', // e.g. '/press/carlos-rising-tech-rider.pdf'
  stagePlot: '',
  setup: 'Solo acoustic: 1 vocal mic, 1 DI for guitar. Plays fully unplugged for house shows.', // REPLACE
};
