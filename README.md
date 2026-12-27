# Stockpile

Group stocks into "stockpiles", see how each group did over the day and week, and browse other users' picks.

![Stockpile home screen with sample data](docs/screenshot.png)

**All data in this demo is sample data.** Prices are generated, users are made up, and nothing calls a stock API. Log in with any username and password. Changes are saved in your browser only (clear the site's storage to reset).

## Owner to-do

Only these need you. Everything else is done.

1. **Turn on Pages.** Open [Settings → Pages](https://github.com/mikalmorello/stockpile/settings/pages). Under **Build and deployment**, set **Source** to **GitHub Actions**. There is no Save button; the choice stays selected.
2. **Say OK to merging** `claude/revive-stockpile` into `main`. The merge is then done for you, with no pull request to review. It deploys the site.
3. **Check the site.** In [Actions](https://github.com/mikalmorello/stockpile/actions), **Deploy to GitHub Pages** should finish green. Then open <https://mikalmorello.github.io/stockpile/>, log in with any username and password, and you should see three stockpiles.

**Way back:** the [`pre-ai`](https://github.com/mikalmorello/stockpile/tree/pre-ai) branch holds the code as it was on `main` before these changes.

## External services and cost

Checked on 24 December 2026. In a full browser walkthrough of the production build (served locally), requests went only to the local server, `fonts.googleapis.com` and `fonts.gstatic.com`.

| Service | Used for | Does the demo call it? | Can it cost money? |
|---|---|---|---|
| GitHub Pages | Hosting | Serves the demo once deployed | No for this public repo on GitHub Free; 100 GB/month soft bandwidth limit ([limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), [plans](https://docs.github.com/en/get-started/learning-about-github/githubs-products)) |
| GitHub Actions | Build and deploy | No (runs on push and pull request) | No: standard runners are free on public repos ([billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions)) |
| Google Fonts | Sora and Roboto Slab | **Yes**, in each visitor's browser | No: free to use, no key or account ([FAQ](https://developers.google.com/fonts/faq)). Google receives the visitor's IP address |
| Alpha Vantage | Stock prices (original backend) | No | Not from the demo: no key, no calls. A real backend would need a paid plan for the endpoint it uses, from about $49.99/month (**unverified**: third-party [pricing](https://github.com/xryl009/alpha-vantage-pricing-tiers) and [endpoint](https://docs.airbyte.com/integrations/sources/alpha-vantage) sources) |
| Nasdaq Trader | Symbol list (original backend, from a saved file) | No | Not from the demo. Current terms **unverified** ([file description](https://www.nasdaqtrader.com/trader.aspx?id=symboldirdefs)) |
| Yarn/npm registry | Downloading packages at build time | No | No account or key is used; terms **unverified** |

There is no analytics service, hosted database or other CDN. The original backend used a local SQLite file. Its README names `thestockpile.app` as an eventual domain; the demo does not use it, and whether it is registered or hosting anything is **unverified**.

The cost sources are official pages read through web search excerpts (the pages themselves were blocked from the build environment), except where marked.

## Run it

Needs Node 16 (see `.nvmrc`; `react-scripts` 4 does not run on newer versions) and Yarn.

```bash
yarn install
yarn start   # http://localhost:3000
yarn build
```

Use Yarn: `package-lock.json` is out of date.

## How the demo works

With `REACT_APP_STOCKPILE_API_URL` unset, `src/demo/mockApi.js` answers the app's `/api/...` requests using `src/demo/data.js`. Set the variable to use a real backend instead.

## Deploy

Pushing to `main` deploys to GitHub Pages at `/stockpile/`. See the Owner to-do above for first-time setup.

## The original backend

[stockpile-api](https://github.com/mikalmorello/stockpile-api) is a Django REST app with JWT login and SQLite. It used:

- [Alpha Vantage](https://www.alphavantage.co/) `TIME_SERIES_DAILY_ADJUSTED` for daily prices (needs an API key)
- Nasdaq Trader's [`nasdaqlisted.txt`](https://www.nasdaqtrader.com/trader.aspx?id=symboldirdefs) for the symbol list (free)

Built with React, React Router and Sass modules as a CSCI E-33a project (2021).
