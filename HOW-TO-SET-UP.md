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

Upcoming shows come from **Mailbox**, which also brings in your **House Band** gigs. Make or edit a gig in either app and the website updates about two minutes later.

1. In Mailbox: **Settings → Website → Connect my website**. Enter `https://carlosrising.com` and click **Save**.
2. In Netlify: **Project configuration → Environment variables → Add a variable**. Add the two lines Mailbox shows you: `MAILBOX_URL` and `MAILBOX_KEY`.
3. In Netlify: **Project configuration → Build & deploy → Build hooks → Add build hook** (name it "Mailbox"). Copy its address into Mailbox's **Build hook** box and click **Save**.
4. Click **Update site now** in Mailbox once to check it works.

In each gig (House Band) or event (Mailbox), the **On your website** box sets:
- **Ticket link**: shows a Tickets button. Leave it blank and people **RSVP** on your site instead.
- **Free show**: adds a "Free" tag.
- **It's someone's home**: shows only the city. The address is emailed to people after they RSVP.
- **Private**: keeps it off the website (weddings, corporate gigs).

Everyone who RSVPs is saved on the event (Mailbox shows their names), joins your **Website** mailing list, and gets a confirmation email.

The venue's Instagram, Facebook and website (which Mailbox finds for you) show as little icons on each show.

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

## 3. Put it online (free, about 15 minutes)

I recommend **Netlify**. It's free, it handles the contact form with no extra setup, and HTTPS is automatic.

1. Make a free account at **github.com** and create a new repository (e.g. `carlos-rising-site`). Upload this folder to it. I can push it for you if you connect the repo to this session.
2. Make a free account at **netlify.com**, click **Add new site → Import from Git**, and pick that repository. The build settings are already in `netlify.toml`. Click **Deploy**.
3. You'll get a temporary address like `carlos-rising.netlify.app`. Check everything there first.
4. **Contact form:** in Netlify, go to **Forms** and turn on email notifications to your inbox.

After that, any change you save to GitHub goes live in about a minute.

## 4. Move carlosrising.com over (when you're ready)

1. In Netlify, go to **Domain management → Add a domain** and enter `carlosrising.com`.
2. **If your domain was bought through Squarespace:** in Squarespace, go to **Domains → carlosrising.com → DNS settings**. Delete the Squarespace records and add the records Netlify shows you (usually an `A` record pointing to `75.2.60.5` and a `CNAME` for `www` pointing to your `.netlify.app` address).
   **If it's at GoDaddy, Namecheap, etc.:** make the same change there.
3. Wait up to 24 hours. Netlify adds HTTPS on its own.
4. Only **cancel the Squarespace website plan after the new site is live**. Keep the domain registration itself (or transfer it out first).

Old Squarespace links (`/epk`, `/blog/...`) keep working because the paths are the same. If your old site had other pages, add redirects in `netlify.toml`.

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
- **Contact**: form (works on Netlify) and emails
- Brand: Cream / Mustard / Denim / Sign-red / Ink, Fraunces Black + Inter, racing stripes, vector logo
- SEO: page titles, social share images, sitemap, mobile layout
