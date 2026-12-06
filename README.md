# Did U Watch

Easily find sequels of your favorite anime.

## Developing

You need Node 22.17+ and pnpm (the version is pinned in `package.json`, so `corepack enable` picks it up).

`pnpm dev` uses a separate AniList client (set in `.env.development`) that redirects to `http://localhost:3000/callback`, so keep the dev server on port 3000. To use your own client, put its ID in `.env.local`, which overrides it and is ignored by git.

Install and start the dev server:

```bash
pnpm install
pnpm dev
```

## Building

```bash
pnpm build
```

You can preview the production build with `pnpm preview`. Pushing to `master` builds and deploys to GitHub Pages.
