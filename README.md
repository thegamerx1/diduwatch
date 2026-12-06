# Did U Watch

Log in with AniList and see which sequels of the anime you finished are already out and you haven't watched yet.

![Dashboard listing sequels with their status, score and the anime they follow](docs/screenshot.png)

## Features

- Lists the sequels of anime you completed or are rewatching that aren't on your Watching, Completed or Rewatching lists
- Only shows sequels that are airing or finished, so nothing you'd have to wait for
- Each card shows the cover, airing status, episode count and release date
- Click a card to open the anime on AniList
- Runs entirely in your browser: it talks to AniList directly and keeps the login token in `localStorage`

## Getting started

Open https://thegamerx1.github.io/diduwatch, click **Login** and authorize the app on AniList. Your sequels load on the next page.

## Running locally

Requirements: Node 22.17+ and pnpm (pinned in `package.json`, so `corepack enable` picks it up).

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000 and log in.

`pnpm dev` uses a separate AniList client (set in `.env.development`) that redirects to `http://localhost:3000/callback`, so keep the dev server on port 3000. To use your own client, put its ID in `.env.local`, which overrides it and is ignored by git.

`pnpm build` builds the static site into `build/`, and `pnpm preview` serves it. Pushing to `master` builds and deploys to GitHub Pages.

## Why

It's easy to lose track of new seasons coming out for anime you've already watched. I made this so I could log in once and see every season I'd missed.

<!-- TODO: license (there is no LICENSE file yet) -->
