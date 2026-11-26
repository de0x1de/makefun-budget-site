# HearthLedger — a household budget site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/de0x1de/makefun-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/de0x1de/makefun-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

HearthLedger keeps one household's books for November 2026: a dashboard with income, spending, savings and what's left; a full ledger you can add to, filter, search and delete from; monthly category budgets with editable limits and a 50/30/20 split calculator; and savings goals plus upcoming bills you can tick off. Every figure on every page is computed live from the ledger, so one new entry updates the totals, the charts and the budget bars at once. It runs entirely from static files in `app/` — no build step, no network.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8093 in a desktop browser (it adapts to a phone's width too). To build the hand-in output instead: `MAKEFUN_OUTPUT_DIR=out node main.ts`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=tjxzfppk&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
