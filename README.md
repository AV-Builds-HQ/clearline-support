# Clearline website

The home page, help, privacy policy and terms for Clearline: Arrow Puzzle. React, built with
Vite. There are no `.html` files to edit: React writes each page into `dist/` at build time, so search engines and link
previews see the full text.

```sh
pnpm install
pnpm dev       # http://localhost:4180
pnpm test      # every board on the home page can be cleared
pnpm build     # into dist/
```

| Where | What |
|---|---|
| `src/pages/` | One component for each page |
| `src/faq.js` | The questions and answers on the help page |
| `src/site.js` | The site's address, store links, page titles and descriptions |
| `src/App.jsx` | The top bar, the footer and which page to show |
| `src/Document.jsx` | The `<head>`: icons, search and link preview tags |
| `src/rules.js`, `src/Game.jsx` | The game's rules and the playable board |
| `src/levels.js` | Real levels from the game, written by its `LevelData.Serialize()` |
| `src/style.css` | Colours copied from the game's `Theme.cs` |

**Store links:** fill in `STORES` in `src/site.js` and the buttons appear on the home page.

**Another domain:** change `SITE` in `src/site.js`. Links, preview pictures and the sitemap follow it.

**The preview picture** for the home page is a screenshot of `src/pages/Picture.jsx`. With `pnpm dev` running:

```sh
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --hide-scrollbars --virtual-time-budget=4000 \
  --window-size=1200,630 --screenshot=public/og-home.png http://localhost:4180/og-home
```

## Publishing

The site is the Vercel project `clearline-website`, at https://clearline.gumflow.com. To publish what is in this folder:

```sh
vercel deploy --prod
```

`main` still holds the old pages, which GitHub Pages serves at av-builds-hq.github.io/clearline-support. Turn Pages off
before merging this there, or GitHub serves files that are not built.
