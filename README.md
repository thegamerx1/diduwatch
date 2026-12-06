# Did U Watch

Easily find sequels of your favorite anime.

## Developing

You need Node 22.17+ and pnpm (the version is pinned in `package.json`, so `corepack enable` picks it up).

The production AniList client only redirects back to the GitHub Pages site, so local logins need your own client:

1. Create one at <https://anilist.co/settings/developer> with the redirect URL `http://localhost:3000/callback/`.
2. Put its ID in `.env.local` (ignored by git):

   ```bash
   VITE_CLIENT_ID=12345
   ```

Then install and start the dev server:

```bash
pnpm install
pnpm dev
```

## Building

```bash
pnpm build
```

You can preview the production build with `pnpm preview`. Pushing to `master` builds and deploys to GitHub Pages.
