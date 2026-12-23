# BirBull

Live Indian stock-market headline sentiment prototype: fetches the latest Indian market headlines in your browser, scores sector sentiment, and ranks 120 NSE companies (15 sectors) by predicted impact with current vs predicted price. Auto-refreshes every 5 minutes.

**Live site (once Pages is enabled):** https://shivamsharma39.github.io/birbull/

## Honest accuracy warning
Prototype sentiment estimates, **not financial advice — do not trade on this.** First graded results (22 Dec 2026) were weak: **36.1%** direction hit rate at close across 306 graded calls, **47.1%** at +1 hour across 246. Predicted move ranges were far too large; this version shrinks them. Improvement checkpoints: 23 and 29 Dec 2026.

## How it works
- `index.html` + `style.css` + `app.js` — no build step, no backend, no keys, no tracking.
- Headlines: ~20 Indian publisher RSS feeds (CNBC-TV18, Economic Times, Livemint, Business Standard, Hindu BusinessLine, NDTV Profit, Business Today, The Hindu, Hindustan Times, India Today, Firstpost, News18, ABP Live, Indian Express, Times of India, Google News), fetched client-side with an rss2json fallback, deduped and sorted freshness-first; newest 20 market-relevant headlines are scored.
- Scoring: keyword sector mapping + positive/negative sentiment lexicon, recency-weighted; company score = sector score × exposure (boosted if named in a headline). Impact is a relative ranking, not a probability.
- Prices: TradingView India scanner (close + day change) for all 120 tickers, fetched client-side.
- Refresh: on load, every 5 minutes, and via the Refresh button.

## Run locally
Open `index.html` in a browser, or `python3 -m http.server` in this folder and visit http://localhost:8000.

## Enable GitHub Pages
Repo **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / (root) → Save.** Site appears at https://shivamsharma39.github.io/birbull/ after a minute or two.

## Tester invite (copy-paste)
> Trying a prototype I built — BirBull. It reads the latest Indian market headlines, ranks 120 NSE companies by predicted rise/fall, and shows current vs predicted price. It refreshes live every 5 minutes; check the timestamp at the top.
> 👉 https://shivamsharma39.github.io/birbull/
> Honest warning: first accuracy grades were weak (36% at close), so it's sentiment estimates only, not financial advice — please don't trade on it. Brutal feedback welcome: is the table clear, are headlines fresh, would you open it again?

## Limitations
- Keyword sentiment is crude; it can react to news the market already priced in.
- Feed/price sources are third-party and can rate-limit or change; the status line shows how many responded.
- No shared backend: accuracy grading runs in the private BirBull app, not here.
