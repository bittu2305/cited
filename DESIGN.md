# Design system

The site is built to read like a compact, independent field guide, not a template blog. The visual language borrows from text-first tech publications and news section fronts: a serif headline voice, a sans interface voice, hairline rules, generous margins, and one blue accent used sparingly.

## References

- **HyperUI** (MIT, 12k+ stars): structural patterns for the masthead, article cards, and footer columns. HyperUI is copy-paste Tailwind, so the patterns were adapted into local Astro components. No runtime dependency is bundled.
- **Stratechery**, **MIT Technology Review**, **The Verge**, **Daring Fireball**: hierarchy, section labels, byline rhythm, and article measure.

Other libraries were reviewed and not shipped:

- **daisyUI**: strong component library, but it would add unused CSS and a second theme system on top of the tokens below.
- **Flowbite / Preline**: heavier component bundles and, for Preline, an unclear licence.
- **AstroWind / Fuwari / Astro Sphere / Cactus**: useful themes, but replacing the engine would lose the CMS, queue, and status tooling already wired here.

## Type

| Role | Family | Use |
|---|---|---|
| Headline and body | Newsreader | H1 to H4, article prose, pull quotes |
| Interface | Inter | Navigation, labels, metadata, buttons, tables |
| Code | Google Sans Code | Code blocks and inline code |

Fonts are downloaded at build time by Astro's font API and self-hosted. Newsreader 400 and 600 and Inter 400 are preloaded.

## Tokens

Defined in `src/styles/theme.css`:

| Token | Light | Dark |
|---|---|---|
| `--background` | `#fcfbf8` | `#0b0d11` |
| `--surface` | `#f4f2ec` | `#12161d` |
| `--foreground` | `#14161b` | `#eceef2` |
| `--muted-foreground` | `#5f6673` | `#98a1af` |
| `--border` | `#e2dfd6` | `#242a35` |
| `--accent` | `#1f3fd0` | `#93aaff` |

## Layout

- `shell`: 76rem maximum, 1.25rem to 2rem gutters. Used by the masthead, section fronts, and footer.
- `measure`: 68ch. Used for prose that is not an article.
- Article column: 46rem, centred. The table of contents sits in the right margin from 80rem up.
- Rules: 1px hairlines replace cards and shadows wherever possible.

## Components

- `Header.astro`: sticky masthead, section nav, search, theme toggle, mobile sheet.
- `Card.astro`: three editorial variants, `lead`, `feature`, and `list`.
- `PostArt.astro`: deterministic inline SVG art per article. Four pattern families, no image requests, no layout shift.
- `Byline.astro` / `PostMeta.astro`: author, date, reading time.
- `Footer.astro`: four-column footer with sections, site links, and RSS.
- `Main.astro`: section-front header used by archive, topics, search, about, and status.

## SEO constraints the design respects

- One `h1` per page. Home uses the value proposition, section fronts use the section name, articles use the headline.
- Article headlines are real text, never baked into images.
- Semantic `article`, `time`, `nav`, and breadcrumb markup.
- `BlogPosting` and `FAQPage` JSON-LD, canonical URLs, and descriptive meta.
- Internal links from every article to its cluster, related pieces, and adjacent posts.
- Inline SVG art and self-hosted fonts keep CLS and LCP low.
- `/status/` is excluded from robots, sitemap, and the Pagefind index.

## Copy rules

Zero em dashes, en dashes, ellipses, or smart quotes. Numbers need a source, a test, or an explicit "illustrative" label.
