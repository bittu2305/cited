# Cited

A static, Git-based publication about AI search visibility and content strategy. Built to publish without a server, a database, or a hosting bill, and to keep a human in the loop before anything goes live.

- **Live site:** https://cited-4do.pages.dev (Cloudflare Pages, build on every push to `main`)
- **Canonical domain:** https://cited.online (not connected yet)
- **Editor:** https://app.pagescms.org/github/bittu2305/cited/main
- **Engine:** Astro 7 + Astro Paper (MIT)
- **Hosting:** Cloudflare Pages, free tier
- **Content:** Markdown in Git, editable through Pages CMS
- **Automation:** GitHub Actions for build, Lighthouse, link checks, screenshots
- **Cost:** domain only (about ₹108/year). Hosting, CI, and CMS are free.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # type check, build, index search
npm run preview    # serve the production build
```

Requires Node 24 or newer.

Two identity items are still temporary:

- `site.author` is **Cited Editorial**. Replace it with the real name, bio, and links once decided.
- The contact address in `site.profile` is a placeholder.

`features.editPost.url` already points at `https://github.com/bittu2305/cited`.

The canonical URL is `https://cited.online/`. If the domain changes, update `site.url` and redeploy.

---

## Project layout

```
src/
  content/
    posts/            Markdown articles (one file per article)
    pages/about.md    About page
  data/
    clusters.json     Topic clusters and their pillar article
    content-queue.json  Keyword queue shown on /status/
  pages/
    index.astro       Home: lead story, latest, topics rail
    topics/           Cluster index and per-cluster pages
    status.astro      Private editorial dashboard
  custom/
    PostEnd.astro     FAQ block and FAQ schema
  styles/             Tokens, prose, and utilities
  components/         Header, footer, cards, byline, inline art
public/
  media/              Images uploaded through Pages CMS
.github/workflows/
  quality.yml         Build, Lighthouse, links, screenshots
DESIGN.md             Type, colour, layout, and UI sources
```

### Frontmatter contract

```yaml
title: "Article title"
description: "Meta description, 140 to 160 characters"
pubDatetime: 2026-12-05T09:00:00+05:30
modDatetime: 2026-12-05T09:00:00+05:30 # optional, set on material updates
featured: true # optional, shows in Featured
draft: false
tags: ["AI search", "AEO"]
cluster: "ai-search" # ai-search | content-strategy
pillar: true # one pillar per cluster
keyword: "ai overviews"
dek: "One sentence under the headline."
faq:
  - q: "Question?"
    a: "Direct answer."
```

`cluster`, `pillar`, `keyword`, `dek`, and `faq` are custom fields added for this site. The FAQ renders at the end of the article and emits `FAQPage` JSON-LD. Cluster pages are generated from `src/data/clusters.json`.

---

## Publishing

### Option A: Pages CMS (recommended for daily editing)

1. Open https://app.pagescms.org/github/bittu2305/cited/main.
2. Pick **Articles** to edit a post, **Pages** for About, **Content queue** for the keyword backlog.
3. Press **Save**. Pages CMS commits to `main`.
4. Cloudflare Pages rebuilds and deploys in about two minutes.

The project is already connected to the Pages CMS GitHub App, so no setup is left. No OAuth worker, no database, no local Git needed. Media uploads go to `public/media/`.

### Option B: Markdown directly

Create `src/content/posts/my-slug.md` with the frontmatter above, commit, push. Same result.

### Editorial rules

- One article answers one query. The query is the `keyword` field.
- Answer in the first 40 to 60 words of each section. Then prove it.
- No em dashes, en dashes, ellipses, or smart quotes in body copy.
- Every number needs a source, a test, or an explicit "illustrative" label.
- Update `modDatetime` when the article changes materially.
- Keep `content-queue.json` in sync: status moves `queued` → `drafted` → `review` → `published`.

---

## Automation

`.github/workflows/quality.yml` runs on every push and pull request:

| Job            | What it does                                       | Fails the build |
| -------------- | -------------------------------------------------- | --------------- |
| Build          | `astro check`, production build, Pagefind index    | Yes             |
| Lighthouse     | Performance, accessibility, SEO thresholds         | Yes             |
| Internal links | Lychee in offline mode, including anchors          | Yes             |
| External links | Weekly crawl of the live site                      | No              |
| Screenshots    | Desktop and mobile captures, uploaded as artifacts | No              |

Thresholds live in `lighthouserc.json`. Link rules live in `lychee.toml`. Screenshot targets live in `scripts/screenshots.mjs`.

The `/status/` page is built from the queue and post collection, so a queue mismatch (published item with no file, or file missing from the queue) shows up as a warning on the page.

---

## Deploy to Cloudflare Pages

Already deployed. The project is `cited` in the Cloudflare account `beuniques23@gmail.com`, connected to `bittu2305/cited` on `main`.

- Live URL: https://cited-4do.pages.dev
- Build command: `npm run build`
- Build output directory: `dist`
- Environment: `NODE_VERSION=24`
- Production branch: `main`

Every push to `main` deploys. Pull requests get preview URLs on request.

If the project ever needs rebuilding from scratch: Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git, then reuse the settings above.

Remaining launch step: add the custom domain `cited.online` in the Pages project, then point DNS at Cloudflare.

### Protect the status page

Create a Cloudflare Access application for `cited.online/status*` with an email allowlist. The page is already excluded from `robots.txt`, the sitemap, and the Pagefind index, but Access is the real lock.

### Search Console

Add the property, then set `PUBLIC_GOOGLE_SITE_VERIFICATION` in Cloudflare Pages environment variables (or `.env` locally) to the token from the HTML tag method. The layout injects the meta tag.

---

## Topic clusters

`src/data/clusters.json` currently defines two:

1. **AI search visibility** (`ai-search`), pillar: _How to Get Cited by ChatGPT and Google AI Overviews_
2. **Content strategy** (`content-strategy`), pillar: _Why Your B2B Blog Gets Traffic but No Pipeline_

To add a cluster, add an entry to `clusters.json`, add the id to the `cluster` select in `.pages.yml`, and publish a pillar article with `pillar: true`. The home page, `/topics/`, and the status page pick it up automatically.

---

## Design notes

- Editorial, news-style layout: serif headlines and body (Newsreader), sans interface (Inter), mono for code (Google Sans Code). All self-hosted at build time.
- Warm paper background, ink text, one cobalt accent. Dark mode uses deep ink and a softer blue.
- Hairline rules instead of cards and shadows. Article column is 46rem, centred, with the table of contents in the right margin on wide screens.
- Inline SVG cover art per article, deterministically generated. No stock photos and no layout shift.
- Dynamic OG images are generated at build time by Satori, using the site title and post title.
- Search is static Pagefind. No server, no API key.

Full type scale, tokens, components, and reference sources: `DESIGN.md`.

---

## Credits

Built on [Astro Paper](https://github.com/satnaing/astro-paper) by Sat Naing, MIT licensed. See `LICENSE`.

UI patterns adapted from [HyperUI](https://github.com/markmead/hyperui) by Mark Mead, MIT licensed. Structural inspiration from Stratechery, MIT Technology Review, and The Verge. No runtime dependency is bundled from those sources.
