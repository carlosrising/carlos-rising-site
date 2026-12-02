# Carlos Rising website: how to set it up

This site is built with **Astro**, a modern framework for fast, design-focused sites. It turns into plain HTML files, so it loads quickly, has nothing that can get hacked, and costs $0 to host.

---

## 1. Your content

Your bio, links, music, videos, press and photos were brought over from your Squarespace site. Almost everything lives in **one file: `src/site.config.ts`**.

| What | Where in `site.config.ts` |
|---|---|
| Tagline, genre, location | `site` |
| Booking and contact emails | `site.bookingEmail`, `site.generalEmail` |
| Instagram, TikTok, YouTube, Spotify… | `socials` (leave `''` to hide one) |
| Spotify player | `spotifyEmbed`: in Spotify, click Share, then Copy link, and paste the part after `open.spotify.com/` (e.g. `artist/4abc…`) |
| YouTube videos | `videos`: the ID after `watch?v=` |
| Releases | `releases` |
| Show dates | `shows` (past dates move to "Past shows" on their own) |
| Bio (one-line, short, full) | `bio` |
| EPK numbers and press quotes | `stats`, `press` |
| Tech rider / stage plot | Put the PDFs in `public/press/`, then link them in `epkExtras` |

**Photos:** put new photos in `public/images/` and press photos in `public/press/`.

## 1b. Your link-in-bio page: carlosrising.com/links

Put **carlosrising.com/links** in your Instagram, TikTok and YouTube bios. It's built for phones and loads fast.

- **Buttons:** edit `links.buttons` in `src/site.config.ts`. Add, remove or reorder them, and pick a color for each (`red` for the featured one, `mustard`, `denim` or `paper`).
- **Updates itself:** the next show (with an RSVP or tickets button), your latest release, newest blog post and the tour tee are pulled in automatically from the rest of the site. Switch any of them off with the `show…` settings.
- It has no menu or intro, just your links, so nobody gets lost.

## 1c. Shows update themselves (Mailbox + House Band)

Upcoming shows come from **Mailbox**, which also brings in your **House Band** gigs. The website asks Mailbox for the latest shows every time someone opens a page, so a gig you add or change shows up within a minute or two. Nothing needs rebuilding.

**Connect it once:** in Mailbox, go to **Settings → Website → Connect my website**. Copy the two values it shows into `mailboxConnection` in `src/site.config.ts` (or send them to Claude to do it):

```ts
export const mailboxConnection = {
  url: 'https://mailbox-mu-ten.vercel.app',
  key: 'paste-the-MAILBOX_KEY-value-here',
};
```

These aren't passwords; they're part of your public site. In the same Mailbox window, set **Contact form messages go to** to the inbox you want website messages in.

In each gig (House Band) or event (Mailbox), the **On your website** box sets:
- **Ticket link**: shows a Tickets button. Leave it blank and people **RSVP** on your site instead.
- **Free show**: adds a "Free" tag.
- **It's someone's home**: shows only the city. The address is emailed to people after they RSVP.
- **Private**: keeps it off the website (weddings, corporate gigs).

Everyone who RSVPs is saved on the event (Mailbox shows their names), joins your **Website** mailing list, and gets a confirmation email. The **contact form** also goes through Mailbox: messages are emailed to you, and hitting Reply answers the sender.

## 2. Move your blog posts over from Squarespace

Each post is a text file in `src/content/blog/`. The file name becomes the URL (`my-post.md` becomes `/blog/my-post`).

```markdown
---
title: "Post title"
date: 2026-11-02
excerpt: "One sentence that shows on the blog page."
cover: /images/some-photo.jpg
---

Write the post here. **Bold**, *italic*, [links](https://…), ## headings and images all work.
```

To bring old posts over in bulk: in Squarespace go to **Settings → Advanced → Import / Export → Export** (WordPress format). Send me the `.xml` file and I'll convert every post.

Delete the two sample posts (`house-show-tour.md`, `new-merch.md`) once your real ones are in.

## 3. Put it online: Cloudflare Pages (free)

Cloudflare Pages is free with room to spare: 500 updates a month, unlimited visitors, and HTTPS on your own domain.

1. Make a free account at **dash.cloudflare.com**.
2. Go to **Workers & Pages → Create → Pages → Connect to Git**, pick GitHub, and allow access to **carlos-rising-site**.
3. Build settings: framework preset **Astro**. The build command `npm run build` and output folder `dist` fill in for you. Click **Save and Deploy**.
4. About a minute later you get an address like `carlos-rising-site.pages.dev`. Check it on your phone.

After that, every change saved to GitHub goes live in about a minute.

## 4. Move carlosrising.com over (when you're ready)

Cloudflare's easiest, fully free way is to let Cloudflare run your domain's settings (DNS). The domain stays registered where it is now (Squarespace); you're only changing who answers for it.

1. In Cloudflare: **Add a domain** → `carlosrising.com` → **Free** plan. Cloudflare copies your current records (keep the **MX** records: they run your email).
2. Cloudflare shows two **nameservers**. In Squarespace: **Domains → carlosrising.com → DNS → Nameservers → Use custom nameservers**, and enter those two.
3. Once Cloudflare says the domain is active (minutes to a few hours): **Workers & Pages → carlos-rising-site → Custom domains → Set up a domain**. Add `carlosrising.com`, then `www.carlosrising.com`.
4. In Mailbox → Settings → Website, change **Your website** to `https://carlosrising.com`.
5. Only once carlosrising.com shows the new site, cancel the **Squarespace website plan**. Keep the domain registration.

Old Squarespace links (`/epk`, `/blog/...`) keep working, and the few that changed are redirected (`public/_redirects`).

## Netlify

The site no longer needs Netlify. You can delete the Netlify project once Cloudflare is live: in Netlify, **Project configuration → General → Delete project**. Also delete the access token you made for Claude (**User settings → Applications**).

## Working on it on your own computer (optional)

Install Node.js (nodejs.org), then in this folder:

```bash
npm install
npm run dev      # preview at http://localhost:4321
npm run build    # makes the final site in /dist
```

## The design: "The House Show Picture Show"

Retro, symmetrical and handmade, with your brand colors, fonts, logo and stripes throughout.

- **Opening title card** on the homepage tears in half (once per visit). Turn it off with `design.showIntro` in `src/site.config.ts`.
- **Stop-motion movement**: things pop into place a few frames at a time, as if placed by hand. Titles drop in letter by letter like cut paper, and the logo "boils" like hand-drawn animation.
- **Torn-paper edges** between sections, plus film grain and paper texture.
- **Props**: a postage-stamp hero photo with a postmark, ticket stubs for shows (hover and the stub starts to tear), record sleeves (hover and the vinyl slides out), taped postcards for the blog, newspaper clippings for press quotes, a manila folder for the bio, and a telegram for booking.
- Every section opens with a "Chapter" title card, and the footer is a "Fin." credits roll.
- Anyone whose device is set to reduce motion gets a calm, static version automatically.

## What's included

- **Home**: hero with the "Next show" announcement card (from the brand guide), music, about, shows, host-a-show, merch, latest posts
- **Music**: Spotify player, releases, videos
- **Shows**: upcoming and past dates (sorted automatically), RSVP and tickets buttons
- **Blog**: post list, individual posts, RSS feed at `/rss.xml`
- **EPK** (`/epk`): bio in 3 lengths with copy buttons, stats, music, press quotes, downloadable hi-res photos, logos in all 3 brand colorways, color swatches, live setup, and a **Save as PDF** button
- **Contact**: form (sends through Mailbox) and emails
- Brand: Cream / Mustard / Denim / Sign-red / Ink, Fraunces Black + Inter, racing stripes, vector logo
- SEO: page titles, social share images, sitemap, mobile layout
