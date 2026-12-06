# Preview deployment

Goal: get a public `*.pages.dev` URL without touching the domain, DNS, GitHub, or the CMS. Once the preview looks right, connect GitHub and the custom domain.

## Option A: one command (after Cloudflare login)

```bash
npx wrangler login
npm run deploy:preview
```

`deploy:preview` builds the site and uploads it to the `cited-preview` Pages project. The live URL is:

```
https://cited-preview.pages.dev
```

Every later deploy is the same command. If the project name is taken, pick another, for example `cited-online-preview`.

## Option B: dashboard upload

1. Sign in at https://dash.cloudflare.com
2. Workers & Pages, then Create, then Pages, then Upload assets.
3. Project name: `cited-preview`.
4. Upload the contents of `dist/`, or the prepared `cited-preview.zip`.
5. Deploy. Cloudflare returns a `*.pages.dev` URL.

## What to check in the preview

- Home: hero, topic cards, featured and recent posts.
- `/topics/` and both cluster pages.
- An article: table of contents, FAQ block, share links, previous and next.
- `/about/`.
- `/search/` and type a keyword.
- `/status/`: queue counts and build health. Do not share this URL publicly.
- Mobile width: navigation menu, cards, tables, and article body.

## What is intentionally not ready

- The canonical URL still points to `https://cited.online`. That is correct for now. Do not submit the `pages.dev` URL to Search Console.
- The preview is public to anyone with the link. There is no password yet.
- The CMS needs a GitHub repository, so it is not connected in this mode.
- Every content change requires a rebuild and redeploy until Git is connected.

## When the preview is approved

1. Push the repo to GitHub.
2. Connect the repository to Cloudflare Pages (build `npm run build`, output `dist`, `NODE_VERSION=24`).
3. Connect Pages CMS to the same repository.
4. Add the domain in Cloudflare Pages and update DNS.
5. Put `/status/` behind Cloudflare Access.
