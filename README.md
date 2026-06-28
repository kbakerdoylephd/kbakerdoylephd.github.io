# Kira J. Baker-Doyle — Website

A multi-page site modeled on lynnettemawhinney.com, built from your CV.

## Pages
- `index.html` — Home
- `pages/about.html` — Full bio
- `pages/consulting.html` — Full consulting service menu
- `pages/research.html` — Papers as podcasts + plain-language summaries (the signature feature)
- `pages/publications.html` — Filterable full publication list (books / articles / chapters / reports)
- `pages/news.html` — Recent news & speaking history
- `pages/contact.html` — Contact form

## Your headshot
Already in place at `images/headshot.jpg`, used on the homepage and About page. To swap it
for a different photo later, just replace that file (keep the same filename) or update the
`src` attribute in `index.html` and `pages/about.html`.

## To add real podcast audio
On `pages/research.html` (and the two preview cards on `index.html`), each episode is an
`.audio-player` div with `data-src="placeholder"`. Once you have an MP3 hosted somewhere
(e.g. in an `audio/` folder, or a podcast host URL), change `data-src="placeholder"` to
`data-src="audio/episode-name.mp3"`. The player will automatically switch from "Episode
coming soon" to a working play button with a scrubber.

## To add more research cards
Copy one `.research-card` block in `pages/research.html` and edit the text, takeaways,
and `data-src`.

## Hosting
This is a fully static site (HTML/CSS/JS, no build step). You can host it for free on
GitHub Pages, Netlify, or Vercel, or upload it to any standard web host — just upload the
whole folder and point your domain at `index.html`.

## Editing the design
All shared styling lives in `css/style.css` — colors are defined as CSS variables at the
top of the file under `:root` if you want to adjust the palette.
