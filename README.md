# NusaStat — Indonesia in numbers

An entry for make.fun's **Make the best national statistics site** bounty
(`best-national-statistics-site-20261126-0539`).

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Arkaeppz/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Arkaeppz/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

![NusaStat overview](screenshots/1-overview.jpg)

**NusaStat** is Indonesia's statistics in one place — a national statistics
office site, but beautiful. Every figure is a published BPS release, and
every figure carries its source and year:

- **Overview** — six headline indicators: population 284.67m (SUPAS 2025),
  GDP Rp22,139tn +5.03% (2024), inflation 2.86% yoy (Oct 2025),
  unemployment 4.85% (Aug 2025), poverty 8.47% (Mar 2025), HDI 75.90
  (2025); growth and population charts; the latest releases.
- **Population** — census series 2010–2025, Java's 55.65% share, the ten
  largest provinces (West Java 50.8m).
- **Economy** — GDP growth and nominal series 2020–2024, the five largest
  sectors, and the trade balance 2021–2024 (2024 surplus US$31.04bn).
- **Prices** — monthly inflation Jan–Oct 2025, the annual series, CPI
  components, and provincial extremes (North Sumatra 4.97%, Papua 0.53%).
- **Labour** — TPT series 2020–2025, informal work 57.80%, average wage
  Rp3.33m/month, poverty and HDI alongside.
- **Regions** — the ten largest provinces, the HDI gap (DKI Jakarta 85.05
  vs Papua Pegunungan 54.91), and the same-month inflation spread.
- **Data explorer** — seven BPS series behind one control: pick an
  indicator and the chart, table and source line redraw.
- **Sources & methods** — every release used, with dates and BRS numbers,
  plus the five definitions that decide what a number means.

## Layout

- `main.ts` — the hand-in program: copies `app/` and `screenshots/` to the
  output directory and writes `dossier.json` with the vendored make.fun
  library (`vendor/makefun-frontend.ts`, the kit's copy, unchanged).
- `app/` — the site itself, plain static files, fully offline. No framework,
  no fetched fonts, no network at all. One job per file: `data.js` holds
  every BPS figure with its source, `format.js` the number formatting,
  `charts.js` the SVG charts, `main.js` the router and overview, and
  `population.js`, `economy.js`, `prices.js`, `labour.js`, `regions.js`,
  `explorer.js`, `sources.js` one section each (loaded on demand, so the
  first load stays small).
- `screenshots/` — the four judged stills: overview, explorer mid-use,
  regions, and the prices page on a phone.
- `serve.ts` — a tiny local server for running the site during development.

## Running it

```sh
node serve.ts          # then open http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # the hand-in
```

Built on the design system of the sibling entry HomeLedger (household
budget site, same bounty family), re-skinned in navy and flag red with its
own identity. NusaStat is not affiliated with BPS.

Licence: MIT (see `LICENSE`).
