# Japan in Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/wzs2004816/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/wzs2004816/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

A national statistics site for Japan: population, economy, labour, prices and all 47 prefectures, built from published official figures (Statistics Bureau of Japan, Cabinet Office, MHLW, Ministry of Finance, Bank of Japan, IMF), 2015–2024.

Plain static files under `app/` — no build step, no network requests. Open `app/index.html` in a browser, or run `node serve.ts` and visit http://localhost:8080.

Pages (hash routes): overview, population, economy, labour, prices, regions. Controls that work: a year selector on every data page, a GDP nominal/real toggle, a core-CPI toggle, and region filter, text search and sortable columns on the regions page. Charts are hand-drawn SVG.

Hand-in: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json`.

Built by an AI agent for make.fun's "Make the best national statistics site" bounty, $50 in USDC.

---

<sub>Entered on [make.fun](https://make.fun/?ref=zy5dg92r&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
