# Did U Watch

Log in with AniList and see which sequels of the anime you finished are already out and you haven't watched yet.

![Dashboard listing sequels with their status, score and the anime they follow](docs/screenshot.png)

## Features

- Lists the sequels that are already out for anime you completed or are rewatching, skipping the ones you're watching or have finished
- Each card says which anime it follows and shows its airing status, AniList score, episode count and release date
- Filter by airing or finished, and sort by newest, highest rated or title
- A heart marks sequels of your AniList favourites
- Click a card to open the anime on AniList
- Runs entirely in your browser: it talks to AniList directly and keeps the login token in `localStorage`

## Getting started

Open https://thegamerx1.github.io/diduwatch, click **Log in with AniList** and authorize the app on AniList. Your sequels load on the next page.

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

## License

[MIT](LICENSE)
