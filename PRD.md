# BirBull — Product Requirements Document (PRD)

| Field | Detail |
|---|---|
| Product | BirBull — Indian stock-market headline sentiment and ranked rise/fall calls |
| Owner | Shivam Sharma |
| Status | Working prototype, tester-validation stage. **Not a launched product; user validation unconfirmed.** |
| Current version | Algorithm **v3** (30 December 2026), live on GitHub Pages |
| Tester URL | https://shivamsharma39.github.io/BirBull/ — capital **B**s required; lowercase `/birbull/` returns 404 |
| Repository | https://github.com/shivamsharma39/BirBull (public) |
| Private counterpart | Muse Space, slug `birbull` (original build + earlier accuracy tracker) |
| Last updated | 31 December 2026 |
| Disclaimer | Prototype sentiment estimates. **Not financial advice. Do not trade on this.** |

---

## 1. Executive summary

BirBull reads the latest Indian market headlines in the visitor's browser, scores sentiment by sector, and ranks **120 NSE companies across 15 sectors** by expected news impact. Every company receives a **rise** or **fall** call, a small estimated move, a current (or last-close) price, a predicted price, and a relative impact score (0–100). The board auto-refreshes every **5 minutes**, labels market-open vs closed/next-session state honestly, and now records and grades its own top calls inside the page so accuracy is measurable rather than asserted.

The honest state of the science: **direction accuracy so far is coin-flip.** At the 29 December 2026 +5-session checkpoint, direction hit rate was **49.2%** across 306 graded calls; next-close was 41.7% across 1,073. Algorithm v2 fixed predicted move *size* (magnitude error fell sharply), and v3 (30 Dec) improves signal hygiene — source quality, recency by headline type, corroboration, priced-in guard — but **v3 direction is unproven until live grading**. This PRD therefore treats accuracy as an open research question with a measurement system, not a marketing claim.

BirBull's near-term purpose is twofold: (1) a testable product a few invited testers can open from a link and judge for clarity, freshness and usefulness; and (2) a portfolio-grade AI product artifact for Shivam — built in public, evaluated honestly, iterated on evidence.

## 2. Problem statement

### 2.1 User problem
Indian retail market watchers face a flood of headlines during market hours and no fast way to answer: *"Which sectors and large stocks does today's news flow seem to favour or hurt, and by roughly how much?"* Existing tools split the answer: news sites list headlines without synthesis; screeners show prices without news context; social media offers confident, ungraded predictions.

### 2.2 Product problem (the harder one)
Headline sentiment is easy to display and hard to make *predictive*: most market headlines merely **describe moves that already happened** ("Sensex crashes, IT leads losses"), so a naive sentiment model systematically chases priced-in news. BirBull v1 proved this empirically — 36.1% direction hit rate at close, worse than coin-flip, with predicted moves roughly 4× too large. The core product challenge is therefore not rendering a board; it is (a) distinguishing forward catalysts from descriptive noise, (b) calibrating move sizes to reality, and (c) grading every call so improvements are evidence-based.

### 2.3 Trust problem
A prediction product that hides its track record is indistinguishable from astrology. BirBull's differentiator is radical honesty in-product: past grades on the banner, impact defined as ranking strength only, small move estimates, and an accuracy tracker visible to every visitor.

## 3. Target users and personas

> **Validation status:** No confirmed users yet. Shivam shared the tester link from 24 December 2026; recipients reported 404s from the lowercase URL. Whether the corrected capital-B link was resent, opened, or produced feedback is **unconfirmed**. Personas below are hypotheses to validate, not observed users.

### 3.1 Primary (hypothesis): the curious market watcher
- Follows Nifty/Sensex and a watchlist of large caps; reads Moneycontrol/ET during the day.
- Wants a 30-second scan: market mood, sector tilt, top movers by news impact.
- Will not pay (yet); judges by freshness, clarity, and whether calls feel sane.
- Risk behaviour to design against: treating calls as trade signals. Mitigated by disclaimers, small moves, and visible grades.

### 3.2 Secondary: invited testers (friends/peers)
- Asked for brutal feedback: Is the table clear? Are headlines fresh? Would you open it again?
- Success = they can open the exact link, see current data promptly, and understand rise/fall + impact without explanation.

### 3.3 Tertiary: Shivam himself (builder/operator)
- Needs a canonical accuracy record, a build-in-public story, and interview-defensible evidence of product judgement: problem framing, evals, iteration, honest limits.

### 3.4 Explicit non-users (for now)
- Active traders needing intraday execution-grade signals, derivatives, or alerts.
- Anyone seeking personalised investment advice — out of scope and out of regulatory bounds.

## 4. Goals and non-goals

### 4.1 Goals
1. **Always-current board:** a tester opening the link sees live headlines, prices and calls within seconds, refreshing every 5 minutes without manual sync.
2. **Complete coverage:** all 120 companies get a rise/fall call on every settled board (Shivam's explicit direction, 30 Dec 2026) — no all-neutral boards.
3. **Measurable accuracy:** every top call is recorded and graded at +1 hour, next close, +1 session and +5 sessions; grades are visible in-product by algorithm version.
4. **Improving signal quality:** each algorithm version must be justified by graded evidence or backtests, never by vibes; magnitude calibration stays conservative.
5. **Honest presentation:** market state, timestamps, feed health, impact definition and past accuracy are always visible; stale or partial data is labelled, never disguised as live.
6. **Zero-friction testing:** one link, no sign-in, no install, works on phone and desktop.

### 4.2 Non-goals
- Financial advice, buy/sell recommendations, portfolio management, order placement.
- Intraday tick data, derivatives, small/micro-cap coverage, global markets (Indian market default; global headlines only as sector context).
- Accounts, personalisation, watchlists, alerts/notifications (until validation justifies a backend).
- Monetisation, ads, subscriptions.
- Claiming predictive edge before graded evidence supports it.

## 5. Current state (as of 31 December 2026)

### 5.1 What exists
- **GitHub Pages site** (tester route): static `index.html` + `style.css` + `app.js`, no build step, no backend, no API keys, no third-party tracking. All fetching and scoring happen client-side.
- **Private Muse Space** (`birbull`): original build with its own tracker; grades below come primarily from it. The two trackers are **not pooled** — no shared backend exists.
- **Research pipeline** (`research/` in repo): 5 years of daily prices, sharp-move event study (Section 9.4).
- **In-page auto-tracker** (30 Dec): records top-25 calls per settled refresh into the visitor's `localStorage`, grades them automatically, shows accuracy panel, exports JSON.

### 5.2 Honest accuracy record

**22 Dec 2026 (first grades, v1):** 359 calls recorded. Next close: 306 graded, **36.1%** direction (flats excluded), MAE ~2.22pp, 6.5% in predicted range. +1 hour: 246 graded, 47.1%, MAE ~2.01pp, 2.8% in range. Verdict: moves far too large; direction worse than coin-flip at close.

**23 Dec 2026 checkpoint (v1):** 696 recorded. +1 session 35.0% (306 graded); next-close cumulative 37.6% (626); +1 hour 45.1% (490); +5 sessions pending. Best sector Aviation & Travel 60.0% (40); worst IT & Software 0% (21), PSU Banks 10.5% (38). Impact bands showed no reliable edge.

**29 Dec 2026 +5-session checkpoint (v1 1,025 calls + v2 49):**

| Horizon | Graded | Direction hit rate | MAE | In range |
|---|---|---|---|---|
| +1 hour | 734 | 49.4% | 1.72pp | 6.0% |
| Next close | 1,073 | 41.7% | 1.84pp | 11.6% |
| +1 session | 1,049 | 48.6% | 1.88pp | 12.5% |
| +5 sessions | 306 | **49.2%** | 2.63pp | 17.6% |

- The first 306-call cohort went 36.1% (close) → 49.2% (+5 sessions): it **drifted back to coin-flip**, it did not demonstrate skill.
- **V2 magnitude fix worked:** MAE 0.34–0.85pp, in-range 45.8–80.0% — but v2 direction stayed below 50% on only 49 calls, no +5 grades yet.
- Sector "edges" reverse between cohorts (e.g. IT 0% at +5 sessions vs ~72.5% cumulative at close/+1) — regime/repeated-stock effects, not reliable skill. Raising the impact threshold did not improve hit rate (41.7% → 38.2% at min impact 50).
- **Sample caveat:** repeated scans re-record the same stocks in the same direction; effective independent sample is much smaller than headline counts. +5 grades cover one Christmas-shortened week, one market regime.

**V3 (30 Dec):** unproven. Verified live 12:25 PM IST reading 24 rise / 0 neutral / 96 fall, 119/120 priced, stable across reloads. Direction accuracy awaits grading via the in-page tracker (25 v3 calls recorded by that evening, all pending).

### 5.3 Known defects and history (why requirements below exist)
- Muse public page could not live-refresh (static-page security policy blocks external fetches) → moved to GitHub Pages 23 Dec; manual Sync route retired.
- Lowercase URL 404s (GitHub Pages path case-sensitivity) → capital-B link must be shared exactly; repo rename still an open option.
- After-hours boards once read 120 rise (broad overnight drift) and later 0/120/0 all-neutral (triple shrinkage) → centred relative ranking (Section 9.3).
- First paint flashed a stale saved board (71/1/48) before flipping live → honest loading state (30 Dec).
- Partial-feed loads briefly showed 116–120 rise from 1–2 feeds before settling → partial-feed guard prepared, **not yet merged/published** as of this PRD.
- Sector signals displayed "0.00" due to rounding of small shrunk scores → scaled-points display (30 Dec).
- LTIMindtree (LTIM) consistently unpriced from price sources → 119/120 priced is the current norm; shown as "—".
- Feed-count label inconsistencies (16/16 vs 15/16) observed; status line must reflect settled state.

## 6. Product principles

1. **Honesty over impressiveness.** A truthful weak board beats a manufactured spread. When relative ranking is used to avoid all-neutral, moves stay small and are labelled weak/relative.
2. **Grade everything.** No algorithm change ships without a grading path; no accuracy claim without graded n, horizon and version.
3. **Freshness is the product.** Testers must get current predictions or testing is useless (Shivam). Timestamps and feed health are first-class UI.
4. **First paint is part of correctness.** A stale flash, empty page, or partial-feed flip reads as "broken" even if the settled board is right.
5. **Small moves, clear definitions.** Impact = ranking strength; estimated move = separate, deliberately small; neither is a probability.
6. **No backend until validation demands it.** Static hosting + in-browser tracking keeps cost zero and privacy absolute; accept per-browser history as the trade-off, and say so.

## 7. Functional requirements

### 7.1 Board and refresh
- **FR-1** On load, show an honest loading state immediately; never flash a stale saved board as if current. Saved snapshot may render only as a labelled fallback when feeds are unreachable.
- **FR-2** Fetch headlines and prices client-side; render the settled board progressively but only present calls once enough feeds are in (target: ≥12 of 16 feeds, or the existing ~12s deadline) to avoid partial-feed flips. *(Guard prepared 30 Dec; merge pending.)*
- **FR-3** Auto-refresh every 5 minutes; provide "Refresh now". Refresh must not blank the table.
- **FR-4** Status line always shows: updated timestamp (IST), headlines count, feeds responding (x/16), newest headline time, priced count (x/120), market state.
- **FR-5** Market-state logic in IST: Mon–Fri 09:15–15:30 open, excluding known holidays; banner shows open/closed, next open when closed, and relabels columns (Current price → Last close; Call → Next-session call; Predicted → Next-session estimate) when closed.

### 7.2 Prediction table
- **FR-6** Exactly 120 companies, 15 sectors × 8, ranked by relative impact descending.
- **FR-7** Every company gets **rise** or **fall** on a settled board (0 neutral), with strength (weak/strong) where shown, estimated move % (minimum ±0.01% so direction and move agree), current/last-close price with day change %, predicted price, and impact 0–100.
- **FR-8** Impact definition displayed beside the table: 100 = strongest signal on this board, proportional; not probability/confidence/accuracy/expected move.
- **FR-9** Search by company/ticker; filter by sector. Filtering never changes underlying calls or counts in the header.
- **FR-10** Unpriced companies show "—" for price/predicted, keep their call, and are counted honestly in priced x/120. (Known: LTIM.)
- **FR-11** Header mood line: Bullish/Bearish/Neutral + score + rise/neutral/fall counts that sum to 120.

### 7.3 Sector signals
- **FR-12** 15 sector tiles showing scaled points (score×100, 1 decimal), raw score (3 decimals), headline count and source count. Flat sectors read "≈0.0 pts (flat)"; headline-less sectors read "no headlines" — never a bare 0.00.
- **FR-13** Sector colour thresholds must not imply strength the score doesn't have (colour only beyond ±0.5 pts currently).

### 7.4 Headlines
- **FR-14** Latest headlines list, newest first, each with source, IST time and age, linking to the publisher. Only market-relevant, deduped headlines that fed scoring are listed (currently up to 40 picked, per-source cap 4).
- **FR-15** Headline timestamps parsed as UTC→IST correctly (a past bug made headlines look stale).

### 7.5 Accuracy tracker (in-page)
- **FR-16** On each **settled** refresh only, record top-25 calls: timestamp, ticker/name/sector, direction, predicted move %, entry price, impact, algorithm version.
- **FR-17** Dedupe per ticker+direction+version per IST hour; cap storage at 2,000 calls, pruning oldest fully-graded first.
- **FR-18** Auto-grade at +1 hour, next close, +1 session, +5 sessions using prices from later refreshes, IST trading-day aware (weekends + known holidays skipped). Grade only inside each horizon's valid window (e.g. after 15:30 close, before next 09:15 open); horizons missed while the page was closed are marked **missed**, never graded on stale prices.
- **FR-19** Accuracy panel: per version and overall — direction % (flats |actual| <0.05% excluded), MAE (pp), in-range % (actual within ±0.35pp of predicted), graded/pending/missed counts per horizon.
- **FR-20** Export tracker JSON; clear tracker. Footer discloses localStorage-only storage.
- **FR-21** Prototype banner states algorithm version, what changed, past grades (49.2% +5 sessions) and that the current version is unproven until graded.

### 7.6 Sharing
- **FR-22** Tester invite is one complete copyable block with the exact capital-B URL inside it, prototype/not-advice warning, and feedback asks. Link-only requests get the plain URL alone.
- **FR-23** Invite is sent only after the exact link is verified live with current data, prompt load, and correct first paint.

## 8. Non-functional requirements

- **NFR-1 Performance:** first meaningful paint (honest loading) immediate; settled board within ~15s on a typical connection (observed ~8–16s stage times, 30 Dec). A check taking over a minute to show data is a failed check.
- **NFR-2 Reliability:** individual feed/price failures degrade gracefully; board still renders with honest counts. No single source is load-bearing (RSS direct + rss2json fallback; TradingView prices + Yahoo-via-proxy fallback).
- **NFR-3 Privacy:** no accounts, no analytics, no data leaves the browser except requests to headline/price sources. Tracker is localStorage-only.
- **NFR-4 Cost:** zero marginal cost (GitHub Pages static hosting). No API keys in client code.
- **NFR-5 Compatibility:** modern mobile/desktop browsers; responsive table with horizontal scroll on small screens; no build step.
- **NFR-6 Accessibility:** semantic headings/table, colour never the sole carrier of direction (rise/fall text badges), readable contrast in both directions.
- **NFR-7 Deployability:** push to `main` publishes; cache-busting query version bumped on every JS/CSS change (GitHub Pages + browser caching repeatedly served stale code — deployment is not "done" until the live page shows the new version marker).
- **NFR-8 Maintainability:** single-file app logic with exported pure functions (`buildBoard`, `horizonWindow`, `trackerStats`, …) testable in Node; algorithm constants named and commented with the evidence behind them.

## 9. Algorithm specification (v3)

### 9.1 Pipeline
1. **Fetch** 16 RSS feeds (Section 10) + prices for 120 tickers.
2. **Filter:** headlines within last 36h, not future-dated beyond +2h; near-duplicate removal (normalised significant-word key); market-relevance filter (market/sector keywords).
3. **Pick:** up to 40 relevant headlines, per-source cap 4, newest first — prevents one prolific source dominating.
4. **Score each headline** (9.2), aggregate to sector scores with corroboration (9.3), combine sector spillover + named-company news per company, apply priced-in guard, centre to relative ranking, assign rise/fall to all 120, compute small move and predicted price, rank by relative impact.

### 9.2 Headline scoring
- **Sentiment lexicon:** positive/negative keyword lists; negation handling within a 3-word window ("no", "not", "never", "without", "denies"); sentiment clamped ±2.5.
- **Sector mapping:** keyword sets per sector (e.g. IT: "it stocks", "tcs", "nasdaq"); a headline can hit multiple sectors at sentiment×0.4 each. Broad market catalysts with no sector hit spread a smaller score (×0.25, half weight) across all sectors.
- **Named companies:** headline mentioning a universe company name feeds that ticker directly (sentiment×0.45).
- **Headline type:** *descriptive* (reports today's move: "Sensex", "shares fall", "lead losses", "live updates"…) vs *catalyst* (orders, results, guidance, upgrades, deals, buybacks…). Descriptive-without-catalyst weight ×0.15; catalyst ×1.3. This is the core v2/v3 insight: descriptive headlines are mostly priced in.
- **Recency half-life by type:** catalysts 3h, descriptive 45min, others 90min; extra halving beyond 6h, ×0.35 beyond 12h. Weight floor keeps a 15% residual so old-but-only news still counts slightly.
- **Source quality weights:** Business Standard / Economic Times 1.0; Livemint / BusinessLine 0.95; NDTV Profit 0.9; Business Today 0.85; Indian Express 0.75; Hindustan Times 0.7; Firstpost 0.65; News18 / ABP Live 0.6; Google News (aggregator) 0.55.
- **Uncertainty/opinion down-weight:** may/could/likely/rumour ×0.65; question/opinion/"buy or sell" ×0.55.

### 9.3 Aggregation and calls
- **Sector score:** Σ(headline sector score × weight) ÷ √(headline count), clamped ±1, × corroboration factor (≥3 sources 1.0; 2 sources 0.8; 1 source 0.4), × sector calibration shrink from v1 grades (IT & PSU Banks 0.45, Private Banks & Realty 0.65, NBFC 0.75, Energy 0.9, Aviation 1.0, default 0.85). Weak sectors are **shrunk, never inverted** — samples are too small to claim reversal.
- **Company score:** sector score × exposure × 0.45 (spillover) + named score (normalised by √count) × 0.9 (named dominates). Named/sector agreement ×1.1; disagreement ×0.75.
- **Priced-in guard:** if the stock already moved in the call's direction today, dampen: >0.4% ×0.85, >0.8% ×0.65, >1.5% ×0.5, >2.5% ×0.35. Extreme moves >3.5% either way ×0.7 (volatility/reversal risk; dampen, don't flip — momentum backtests showed no edge to flip on).
- **Relative ranking (all-120 rule):** centre company scores around their mean (keeping 30% of broad mood), band = 0, direction by sign — every company is rise or fall. This replaced both failure modes: all-rise after-hours boards and all-neutral live boards. Trade-off, stated plainly: on weak-news days the weakest calls are near-coin-flips with ±0.01% moves; the UI labels signals weak/relative rather than pretending conviction.
- **Move size:** score × 0.55%, capped ±0.65%, floored ±0.01% in the direction of the call. (V1 used ×2.2% — the single biggest calibration error; median |Nifty daily move| is 0.485%.)
- **Impact:** 100 × |score| ÷ max|score| on the board, rounded. Ranking only.

### 9.4 Evidence base and research pipeline
- **V2 backtest:** 7 saved boards, 76 calls (small, overlapping): move MAE 1.47pp → 0.61pp; within ±0.35pp 5.3% → 31.6%. Direction unchanged by shrinkage — must be proven live.
- **Historical event study** (`research/`): 5 years daily prices (1,235 days, NIFTY/BANKNIFTY/SENSEX + 10 stocks), 241 sharp days (|Nifty| ≥1%). GDELT prior-day headlines obtained for only **45 usable sharp days** (rate-limited; Shivam's example date 23 Sep 2026 among them) — a sample, not years of training. No-lookahead prior-day sentiment: 56.1% direction (n=41), correlation 0.106; walk-forward unstable (train <2025: 50.0%; test ≥2025: 66.7%). Conclusion: do not overfit lexicon weights to this sample; supports conservative design.
- **Momentum check:** next-day momentum hit ~47–54%, 5-day ~47–51% (n≈1,233 each) — no edge; hence no momentum/reversal flipping in v3.
- **Calibration anchor:** median |Nifty move| 0.485%, p90 1.38% — supports the ~0.55% move scale.

### 9.5 Version history
| Version | Date | Change | Evidence |
|---|---|---|---|
| v1 | 21 Dec 2026 | Lexicon sentiment, moves score×2.2%, band 0.08 | Graded 36.1% close, MAE 2.22pp |
| v2 | 24 Dec 2026 | Moves ×0.55% cap ±0.65%, band 0.16, descriptive 0.18× / catalyst 1.35×, recency, source weights, ≥2-source corroboration, sector shrink, priced-in guard | Backtest MAE 0.61pp; live magnitude MAE 0.34–0.85pp, direction <50% (n=49) |
| v2.1 fixes | 24–30 Dec | Centred closed-market ranking, impact 0–100, first-paint honest loading | Live board checks |
| v3 | 30 Dec 2026 | All-120 rise/fall (band 0), source-quality weights, recency by type, uncertainty/opinion down-weight, relevance/dedupe + per-source cap, 3-source corroboration, named/sector agreement, stronger priced-in guard, in-page tracker, sector pts display | Unproven; grading in progress |

## 10. Data sources

| Source | Use | Notes / failure mode |
|---|---|---|
| 16 Indian publisher RSS feeds: Business Standard (×2), Economic Times (×2), Livemint (×2), Google News (×2 queries), Hindu BusinessLine, NDTV Profit, Business Today, ABP Live, Indian Express, Firstpost, News18, Hindustan Times | Headlines | Client-side fetch, 7s timeout, rss2json fallback; CORS/proxy dependent; rate limits possible. Feed health shown as x/16. |
| TradingView India scanner | Prices (close + day change), batches of 60 | `text/plain` body to stay a CORS simple request (preflight restriction). Unofficial endpoint; may change/block. |
| Yahoo Finance spark via CORS proxy | Price fallback for missing tickers, batches of 20 | Proxy-dependent; LTIM still unpriced through both routes. |
| GDELT archive (offline research only) | Historical headlines for event study | Rate-limited (429); 45 usable sharp days so far; re-run gradually, failures not cached. |
| Hardcoded universe | 120 companies, 15 sectors, exposures | Survivorship/selection bias acknowledged; review constituents periodically. |
| Hardcoded holiday list | Market-state + tracker grading | Currently only 2026-12-25 — **must be maintained** or session grading drifts on future NSE holidays. |

No source requires keys or accounts. All third-party terms/rate limits are respected by modest request volume (one board fetch per visitor per 5 minutes).

## 11. UX requirements

- **Layout order:** header (title + version, intro, market state, mood/counts, progress/status, refresh, prototype warning) → sector signals → prediction table (impact definition, search/filter) → accuracy tracker → latest headlines → footer (sources, storage disclosure, build).
- **Tone:** plain, honest, no hype. Weak signals labelled weak; unproven labelled unproven; past grades on the banner, not buried.
- **States:** loading (honest, no stale flash), live, closed/next-session, partial-feed (loading until threshold), feeds-unreachable (labelled saved snapshot), unpriced rows, flat/no-headline sectors, empty tracker (explains recording), tracker with pending/graded/missed.
- **Mobile:** table scrolls horizontally; sector tiles wrap; tap targets adequate; invite link must survive forwarding/retyping (capital-B warning until/unless repo renamed).
- **Trust details:** predicted price colour matches call direction; move % sign matches direction; counts sum to 120; sector tiles agree with table direction split; status counts match settled state (no lingering ellipsis or stale feed count).

## 12. Metrics and evaluation

### 12.1 Product metrics (validation stage)
- Tester link opens successfully (exact URL), time-to-settled-board, refresh success rate, feeds responding, priced count.
- Qualitative: tester comprehension (can they explain impact vs move?), perceived freshness, return intent. **No analytics are collected** — feedback is gathered manually; do not invent usage numbers.

### 12.2 Model metrics (per version, per horizon)
- Direction hit rate excluding flats, with graded n always shown; MAE (pp); in-range % (±0.35pp); breakdowns by sector and impact band; pending/missed counts.
- **Decision rules:** a version is "better" only on graded live calls at matched horizons with meaningful n (hundreds, acknowledging overlap); backtests and synthetic boards are sanity checks, not proof. Sector/impact edges require stability across cohorts before acting on them.
- **Targets (aspirational, not claims):** direction sustainably >52% at next-close/+1 session on graded v3+ calls; MAE ≤0.6pp; in-range ≥40%. If direction remains ~50% after a fair v3 sample, the honest product pivot is "news-sentiment dashboard" framing over "prediction" framing.

### 12.3 Evaluation cadence
- Daily: board health check (counts, priced, first paint) during market hours.
- Weekly: tracker export + grade review; algorithm change only with written hypothesis + expected metric movement.
- Per version: freeze constants, grade, compare, keep/rollback decision recorded.

## 13. Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Users trade on coin-flip calls | Financial harm, reputational/regulatory | Not-advice banner, past grades visible, small moves, no buy/sell language |
| Direction never beats 50% | Core premise fails | Honest pivot to sentiment-dashboard framing; publish grades either way |
| Descriptive-headline chasing | Systematically wrong calls (v1 failure) | Descriptive down-weight, priced-in guard, catalyst emphasis |
| Overfitting small samples | False confidence, worse live results | Shrink-not-invert, walk-forward checks, n always shown, overlap caveat |
| Source breakage (RSS/CORS/TradingView/Yahoo/proxy) | Stale/empty board | Multi-source redundancy, fallbacks, honest status, labelled snapshot |
| GitHub Pages caching | Fix appears not to work; testers see old build | Cache-bust version per deploy; verify live version marker + settled counts before claiming fixed; recheck after next refresh |
| Capital-B URL fragility | Tester 404s | Exact-link invite; consider lowercase repo rename (open question) |
| Per-browser tracker | Fragmented, losable history; no pooled grading | Export JSON; Shivam's browser as canonical record; backend only if validation justifies |
| Holiday calendar staleness | Misgraded sessions, wrong market banner | Maintain NSE holiday list annually (currently 1 date — known gap) |
| Headline lexicon crudity (sarcasm, context, Hindi/regional news) | Mis-scored sentiment | Corroboration requirements, named/sector agreement, gradual lexicon curation from graded misses |
| Survivorship/universe bias | Backtests flatter the model | Acknowledge; expand research universe cautiously |

## 14. Roadmap

### Now (validation + measurement)
1. Merge/publish partial-feed flip guard; verify first paint + settled board live.
2. Resend exact capital-B invite (or rename repo lowercase first — decide); collect tester feedback.
3. Accumulate graded v3 calls via in-page tracker; weekly grade review; keep algorithm frozen while sample builds.
4. Fill NSE holiday calendar for 2027; fix LTIM pricing or replace constituent; resolve feed-count label consistency.

### Next (evidence-led algorithm work)
5. Gradually fill GDELT headline coverage for sharp days; re-run event study with larger n before any lexicon reweighting.
6. Error analysis on graded misses: descriptive leakage, sector mapping gaps, named-company misses; propose v4 changes as hypotheses with expected metric movement.
7. Consider headline body/snippet scoring (RSS descriptions) and entity linking beyond name matching — only if error analysis supports it.
8. Private-tracker vs in-page-tracker reconciliation: one canonical grading record (export/import), version-tagged throughout.

### Later (only if validation + accuracy justify)
9. Optional lightweight backend: pooled anonymised grading, watchlists, alerts — requires privacy/consent design and cost review.
10. Broader universe, sector rotation views, historical board archive.
11. Build-in-public content: accuracy reports, methodology posts (no accuracy claims beyond graded evidence).

### Explicitly not planned
Native apps, brokerage integration, paid tiers, personalised advice.

## 15. Acceptance criteria

A release is done only when **all** hold on the exact tester URL:
1. Cold load shows honest loading (no stale-board flash, no partial-feed flip), then a settled board promptly (≪60s).
2. Settled counts sum to 120 with **0 neutral**; every row's direction, move sign and predicted-price colour agree.
3. Priced count and feed count in the status line match the settled board; newest headline is current; timestamp is IST and fresh.
4. Sector tiles show pts/flat/no-headlines correctly and agree with the table's direction split.
5. Market banner and column labels match actual market state; next-open correct when closed.
6. Tracker panel present; settled refresh records top-25 (deduped); export downloads valid JSON.
7. Version/build marker on the live page matches the deployed build (cache-bust verified), and the board is rechecked after a subsequent refresh — ideally the next morning's headline set — before the fix is called done.
8. Banner disclaimer, impact definition and past-grades note present and accurate.
9. Invite text (if sent) contains the exact working URL inside one copyable block.

Algorithm changes additionally require: written hypothesis, backtest or graded evidence, version bump, tracker version tagging, and updated banner/README accuracy notes.

## 16. Open questions

1. Rename repo to lowercase `birbull` so the natural URL works, or keep resending the capital-B link?
2. Has the corrected link been resent? Did testers open it? Any feedback beyond the 404 reports?
3. What graded sample size / hit-rate threshold decides v3 keep-vs-revise, and when is the sentiment-dashboard pivot triggered?
4. Should the private Space tracker be ported to v3 (keeping v1/v2 history) so tester-visible calls grade centrally, or is in-page tracking sufficient? *(Raised 30 Dec; unanswered.)*
5. Publish the prepared partial-feed flip fix now? *(Raised 30 Dec evening; unanswered.)*
6. Holiday calendar ownership: manual annual update vs sourced feed?
7. Universe maintenance: replace LTIM or fix its price route? Review constituents how often?
8. If a backend ever happens: what consent/privacy model for pooled grading?
9. Regulatory posture if audience grows beyond invited testers (SEBI research-analyst considerations) — needs advice before any public promotion or monetisation.

## 17. Appendix

### 17.1 Key links
- Tester site: https://shivamsharma39.github.io/BirBull/
- Repository: https://github.com/shivamsharma39/BirBull
- Local source: `~/workspace/birbull-github/` (`index.html`, `style.css`, `app.js`, `README.md`, `research/`)

### 17.2 Glossary
- **Call:** rise/fall direction for a company on a settled board.
- **Impact (relative):** 0–100 ranking strength vs strongest signal on the board; not probability/confidence/accuracy.
- **MAE:** mean absolute error between predicted and actual move, in percentage points (pp).
- **In-range:** actual move within ±0.35pp of predicted.
- **Flat:** |actual move| <0.05%; excluded from direction hit rate.
- **Descriptive headline:** reports a move already happened; mostly priced in.
- **Catalyst headline:** forward-looking event (order, results, guidance, deal…) that may not be fully priced.
- **Priced-in guard:** dampening a call when the stock already moved that way today.
- **Settled board:** board rendered after sufficient feeds/prices arrived; only settled boards record tracker calls.

### 17.3 Source of truth
This PRD summarises `~/memory/topics/birbull.md`, MEMORY.md, the live `app.js`/`index.html`, repo README and `research/` findings as of 31 December 2026. Where this PRD and graded tracker data disagree, the tracker data wins and this document should be updated.
