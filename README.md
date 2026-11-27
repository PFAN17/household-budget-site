# HomeLedger — Household Budget Site

[![make.fun bounty](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/PFAN17/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/PFAN17/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

HomeLedger is a household budget site for the Alvarez family, November 2026.
It runs entirely offline from its own files — no network requests, no external
fonts, no third-party code — and works on a desktop and on a phone.

## What it does

- **Dashboard** — income, spending, saved and savings rate for the month, a
  spending-by-category donut chart, budget at a glance, upcoming December
  bills with paid toggles, recent transactions and a savings-goals snapshot.
  A month selector switches every figure between June and November 2026.
- **Transactions** — all 62 November transactions, with search, category
  filter and sorting by date or amount. Add a transaction and the totals
  update on every page; delete any row. Everything is stored on the device.
- **Budget** — all 13 categories with spent-vs-budget bars, remaining amounts
  and over/under badges. Edit any budget inline and the bars update at once.
- **Goals** — four savings goals (emergency fund, family vacation, new car,
  home repairs) with progress rings. Add funds in fixed or custom amounts,
  or start a new goal.
- **Reports** — income vs spending for June–November 2026, a November vs
  October category comparison, and plain-text insights with real numbers.

## The numbers

November 2026: income $6,850 (salaries $5,400, freelance $1,150, other
$300), spending $5,214, saved $1,636 — a 23.9% savings rate. Every total on
every page is computed from the same data, so the figures reconcile.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. Or open `app/index.html` directly in a
browser — the site needs no server and no network.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output directory and writes `dossier.json`.
