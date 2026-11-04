# Spendify

Spendify answers one question: **how much money did you really receive?**

Bank statements count every transfer between your own accounts as money in. Spendify finds those
transfers across all your banks and leaves them out, so you see your true income over 1, 2, 3 or
5 years, or all time.

## Features

- **Sign up and log in** with email and password.
- **Banks:** list the banks and wallets you use.
- **Import:** upload a CSV statement, or paste bank alerts. Importing the same file twice never creates duplicates.
- **True Inflow:** total received over a chosen span, a chart by month, and where it came from (salary, business, gifts…).
- **Review:** every credit that was left out comes with a reason (moved between your own accounts, reversal, refund, loan…). You can count any of them back in.
- **Proof of income:** download the counted payments as a CSV.
- **Overview:** received, spent and kept for any month.

## How a transfer is recognised

A credit is a transfer between your own accounts when another of your accounts has a debit of the
**same amount within 2 days**. Each debit can match only one credit. The matching code is in
`lib/inflow/classify.ts`, with tests in `tests/engine.test.ts`.

## Tech

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Recharts · PostgreSQL with Drizzle ORM.
Passwords are hashed with scrypt, sessions are random tokens in an httpOnly cookie, and every database
query is limited to the signed-in user.

## Run it

```bash
npm install
npm run dev
```

With no `DATABASE_URL` it runs in **demo mode**: sample data, no login, nothing saved.

To use a real database, copy `.env.example` to `.env.local` and set `DATABASE_URL` to a Postgres
connection string, then run `npm run db:migrate` and `npm run dev`.

### Try it with sample files

After signing up, add the banks **GTBank** and **OPay** on the Banks page, then on the Import page
download the two sample statements (or use `public/samples/`) and import one into each bank.
True Inflow shows **₦1,585,000**: ₦1,805,000 was credited, and ₦220,000 of it was moved between the
two banks, so it is left out.

## Deploy

Set one variable, `DATABASE_URL`, to a Postgres connection string. Migrations run automatically on
every deploy.

- **Railway:** add a Postgres database, then set `DATABASE_URL` to `${{Postgres.DATABASE_URL}}` on the app. `railway.json` runs migrations before each deploy.
- **Vercel:** set `DATABASE_URL` in the project settings. `npm run vercel-build` migrates, then builds. Use a database that is reachable from the internet (on Railway, the **public** URL).

`/api/health` returns `ok: true` once the database is up to date.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` / `npm start` | Build / migrate and serve |
| `npm test` | Unit tests (database tests also run if `TEST_DATABASE_URL` is set) |
| `npm run lint` · `npm run typecheck` | Code checks |
| `npm run db:generate` | Create a migration after editing `lib/db/schema.ts` |
| `npm run db:migrate` | Apply migrations |

## Where things live

```
app/                pages and server actions (actions.ts)
components/         landing, overview, true-inflow, import, accounts
lib/inflow/         True Inflow engine: transfer matching, exclusions, totals
lib/import/         CSV and alert parsing, duplicate detection
lib/auth/           password hashing, sessions
lib/db/, drizzle/   database schema and migrations
```
