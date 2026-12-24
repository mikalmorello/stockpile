# Stockpile

Group stocks into "stockpiles", see how each group did over the day and week, and browse other users' picks.

![Stockpile home screen with sample data](docs/screenshot.png)

**All data in this demo is sample data.** Prices are generated, users are made up, and nothing calls a stock API. Log in with any username and password. Changes are saved in your browser only (clear the site's storage to reset).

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

Pushing to `main` deploys to GitHub Pages (`/stockpile/`). In the repo, set Settings → Pages → Source to **GitHub Actions** once.

## The original backend

[stockpile-api](https://github.com/mikalmorello/stockpile-api) is a Django REST app with JWT login and SQLite. It used:

- [Alpha Vantage](https://www.alphavantage.co/) `TIME_SERIES_DAILY_ADJUSTED` for daily prices (needs an API key)
- Nasdaq Trader's [`nasdaqlisted.txt`](https://www.nasdaqtrader.com/trader.aspx?id=symboldirdefs) for the symbol list (free)

Built with React, React Router and Sass modules as a CSCI E-33a project (2021).
