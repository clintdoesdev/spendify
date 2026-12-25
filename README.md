# Spendify

Spendify answers one question: **how much money did you really receive?**

Bank statements count every transfer between your own accounts as money in. Drop the statements
from all your banks and Spendify leaves those transfers out, so you see your true income over 1, 2,
3 or 5 years, or all time.

No sign-up, no database. Statements are read in the browser and never uploaded.

## How it works

1. **Drop your statements.** CSV exports from any bank or wallet, as many as you have.
2. **Each bank is spotted.** The bank name and 10-digit account number are read from the lines
   above the transaction table, or from the file name. The user can correct the bank name.
   Statements from the same bank and account number are treated as one account.
3. **Repeated lines are counted once.** When two statements overlap (say Jan–Jun and Apr–Sep), a
   transaction that appears in both is kept from the file that was added first and skipped in the
   later one.
4. **Transfers between the statements are left out.** A credit is your own money moving when
   another of the dropped statements has a debit of the **same amount within 2 days**. Each debit
   can match only one credit.
5. **The result:** the total received, a chart by month, where it came from, and a review list of
   every credit left out with its reason (own transfer, reversal, refund, loan…). Any of them can be
   counted back in. A second tab shows money in and out per month.

The matching code is in `lib/inflow/classify.ts`, bank detection in `lib/statements/detect.ts`,
and merging and de-duplication in `lib/statements/workspace.ts`.

Statements stay in the browser's local storage until the user removes them or presses **Clear all**.

## Try it

Press **Try sample statements** on the home page, or drop `public/samples/gtbank-sample.csv` and
`public/samples/opay-sample.csv`. True Inflow shows **₦1,585,000**: ₦1,805,000 was credited, and
₦220,000 of it was moved from GTBank to OPay, so it is left out. Drop the OPay file a second time
and the total stays the same.

## Tech

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Recharts. Every page is static;
all the work happens in the browser.

## Run it

```bash
npm install
npm run dev
```

No environment variables are needed.

## Deploy

Any static-capable Next.js host works, with no settings: on **Vercel**, import the repository; on
**Railway**, `railway.json` builds and starts it.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` / `npm start` | Build / serve |
| `npm test` | Unit tests |
| `npm run lint` · `npm run typecheck` | Code checks |

## Christmas theme

From 24 to 31 December 2026 the site wears a Christmas theme (red and green, snow, lights, a sleigh).
It follows the visitor's own clock and turns itself off on 1 January, with no redeploy. The dates are in
`components/season/window.ts` and the colours in `app/christmas.css`.

## Where things live

```
app/                 home page and results page
components/          landing, statements (drop zone, results), true-inflow, overview
lib/statements/      bank detection, merging statements, browser storage
lib/inflow/          True Inflow engine: transfer matching, exclusions, totals
lib/import/          CSV parsing, duplicate keys
```
