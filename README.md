# Aurelia Statistical Office (ASO)

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/edisonradit93/makefun-nat-stats-20261126/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/edisonradit93/makefun-nat-stats-20261126/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Official statistical portal prototype for the **Aurelia Statistical Office (ASO)** — providing macroeconomic accounts, consumer price indices, labour market surveys, demographic structures, and clean power transition telemetry with zero external network dependencies.

## Features

- **Institutional Masthead & Release Ticker**: Authoritative header with cycle metadata (`2026-Q3`), live release calendar ticker, and six domain navigation pills (`Overview`, `Economy & GDP`, `Inflation & Prices`, `Labour Market`, `Demographics`, `Energy & Net Zero`).
- **6 Headline KPI Cards**: Real GDP Growth (`+2.5%`), CPI Inflation (`2.0%`), ILO Unemployment (`3.8%`), Population (`60.50M`), Debt-to-GDP (`80.7%`), and Clean Power Share (`77.4%`) with YoY/QoQ deltas, inline SVG sparklines, and direct methodology links.
- **Interactive Filtering & URL State**: Time-horizon switcher (`1Y`, `5Y`, `10Y`, `All 2016–2026`) and 12-territory regional filter synchronized with `?tab=`, `?region=`, and `?horizon=` query parameters.
- **Pure SVG Visualizations**:
  - Multi-series **Macroeconomic Trajectory Chart** with toggleable series and pointer/keyboard crosshair tooltips.
  - **12-Territory Hex-Tile Map** supporting multiple indicators (`gdpGrowth`, `cpiInflation`, `unemployment`, `cleanPower`, `populationM`) and click/keyboard filtering.
  - **Population Structure Pyramid** across 9 age cohorts (`0–9` to `80+`).
  - **CPI Basket & Electricity Generation Mix** horizontal breakdowns.
- **Statistical Releases Catalog & Export**: Searchable, status-filterable, sortable catalog with local `Blob` CSV and JSON exports plus a slide-over **Methodology & Standards** drawer.

## Project Structure

- `app/index.html` — Semantic portal layout and accessibility landmarks.
- `app/styles.css` — Responsive desktop (`1280x800`) and mobile (`390x844`) styling with zero horizontal overflow.
- `app/data.js` — Canonical 2016–2026 quarterly series, 12-territory regional profiles, COICOP CPI weights, generation mix, and release catalog.
- `app/charts.js` — Pure SVG chart generators (`renderSparklineSvg`, `renderMacroTrajectorySvg`, `renderHexMapSvg`, `renderPopulationPyramidSvg`, `renderHorizontalMixBarsSvg`).
- `app/app.js` — Client state management, URL query synchronization, event handling, and local Blob exports.
- `main.ts` — Copies `app/` and `screenshots/` to `MAKEFUN_OUTPUT_DIR` (or `/output`) and builds `dossier.json` using `vendor/makefun-frontend.ts`.

## Verification

```powershell
# Ensure zero external http(s) URLs in app/
Select-String -Pattern "https?://" app\*

# Syntax check ES modules
node --check app/data.js
node --check app/charts.js
node --check app/app.js

# Build dossier to a temporary directory
$env:MAKEFUN_OUTPUT_DIR = "$env:TEMP\out-nat2"
node main.ts
```
