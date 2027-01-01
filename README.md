# Stockpile

Group stocks into "stockpiles", see how each group did over the day and week, and browse other users' picks.

![Stockpile home screen with sample data](docs/screenshot.png)

**All data in this demo is sample data.** Prices are generated, users are made up, and nothing calls a stock API. Log in with any username and password. Changes are saved in your browser only (clear the site's storage to reset).

**Live at <https://mikalmorello.github.io/stockpile/>.**

**Way back:** the [`pre-ai`](https://github.com/mikalmorello/stockpile/tree/pre-ai) branch holds the code as it was on `main` before these changes.

## External services and cost

Checked on 24 December 2026. In a full browser walkthrough of the production build (served locally), requests went only to the local server, `fonts.googleapis.com` and `fonts.gstatic.com`.

| Service | Used for | Does the demo call it? | Can it cost money? |
|---|---|---|---|
| GitHub Pages | Hosting | Serves the demo once deployed | No for this public repo on GitHub Free; 100 GB/month soft bandwidth limit ([limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), [plans](https://docs.github.com/en/get-started/learning-about-github/githubs-products)) |
| GitHub Actions | Build and deploy | No (runs on push and pull request) | No: standard runners are free on public repos ([billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions)) |
| Google Fonts | Sora and Roboto Slab | **Yes**, in each visitor's browser | No: free to use, no key or account ([FAQ](https://developers.google.com/fonts/faq)). Google receives the visitor's IP address |
| Alpha Vantage | Stock prices (original backend) | No | Not from the demo: no key, no calls. A real backend would need a paid plan for the endpoint it uses, from [$49.99/month](https://www.alphavantage.co/premium/) |
| Nasdaq Trader | Symbol list (original backend, from a saved file) | No | Not from the demo. Current terms **unverified** ([file description](https://www.nasdaqtrader.com/trader.aspx?id=symboldirdefs)) |
| npm registry | Downloading packages at build time | No | No account or key is used; terms **unverified** |

Google Analytics (free) counts visits, from `public/analytics.js`. There is no hosted database or other CDN. The original backend used a local SQLite file. Its README names `thestockpile.app` as an eventual domain; the demo does not use it, and whether it is registered or hosting anything is **unverified**.

The cost sources are official pages read through web search excerpts (the pages themselves were blocked from the build environment), except where marked.

## Run it

Needs Node 22 (see `.nvmrc`).

```bash
npm install
npm start
npm run build
```

## How the demo works

One switch, `LIVE_DATA_URL` in `public/data-mode.js`, chooses mock or live data.

- **Empty (now):** `src/demo/mockApi.js` answers the app's `/api/...` requests using `src/demo/data.js`, with a "Beta mode: mock data" banner, the Beta tag and a filled-in login.
- **A backend's address:** the app uses it, and the banner, Beta tag and filled-in login go away.

## Deploy

Pushing to `main` deploys to GitHub Pages at `/stockpile/`.

## What live prices would take

Checked on 27 December 2026. No free option found that allows showing prices on a public site, so the demo stays on sample data.

| Option | Free tier | Public display |
|---|---|---|
| [Alpha Vantage](https://www.alphavantage.co/premium/) | 25 requests a day. Plain daily prices are free, last 100 days; the adjusted prices the backend uses are paid, from $49.99/month | [Terms](https://www.alphavantage.co/terms_of_service/) allow personal, non-commercial use, and count giving others access to the data as commercial. Would need their written OK |
| [Twelve Data](https://twelvedata.com/pricing) | 800 credits a day | [Not on free or personal plans](https://support.twelvedata.com/en/articles/18932660-how-you-can-use-the-data). Venture, [$499/month](https://twelvedata.com/pricing-business), allows it |

For live mode on your own machine only:

1. Run [stockpile-api](https://github.com/mikalmorello/stockpile-api) with your own Alpha Vantage key, switched from `TIME_SERIES_DAILY_ADJUSTED` to `TIME_SERIES_DAILY`, and with a new Django secret key (the committed one is public).
2. Fetch prices once a day and store them, to stay within 25 requests.
3. Set `LIVE_DATA_URL` in `public/data-mode.js` to the backend's address and build.

A public version also needs the backend hosted and a data licence. Both can cost money.

## The original backend

[stockpile-api](https://github.com/mikalmorello/stockpile-api) is a Django REST app with JWT login and SQLite. It used:

- [Alpha Vantage](https://www.alphavantage.co/) `TIME_SERIES_DAILY_ADJUSTED` for daily prices (needs an API key)
- Nasdaq Trader's [`nasdaqlisted.txt`](https://www.nasdaqtrader.com/trader.aspx?id=symboldirdefs) for the symbol list (free)

Built with React, React Router and Sass modules as a CSCI E-33a project (2021).
