import { and, asc, eq, sql } from "drizzle-orm";
import type { PostgresJsDatabase } from "drizzle-orm/postgres-js";

import * as schema from "@/lib/db/schema";
import { bankAccounts, inflowPreferences, statementLines } from "@/lib/db/schema";
import type { InflowPrefs } from "@/lib/finance/analyze";
import { EXCLUSION_REASONS, type BankAccount, type ExclusionReason, type StatementLine } from "@/lib/inflow/types";


// Data access for one user. Every query is scoped by userId: this filter is what keeps
// users' data apart, so never add a query without it.

export type Db = PostgresJsDatabase<typeof schema>;

const toNaira = (kobo: number) => kobo / 100;
export const toKobo = (naira: number) => Math.round(naira * 100);

export async function listAccounts(db: Db, userId: string): Promise<BankAccount[]> {
  const rows = await db
    .select()
    .from(bankAccounts)
    .where(eq(bankAccounts.userId, userId))
    .orderBy(asc(bankAccounts.createdAt));
  return rows.map((r) => ({ id: r.id, institution: r.institution, label: r.label, last4: r.last4 }));
}

export async function createAccount(
  db: Db,
  userId: string,
  input: { institution: string; label: string; last4: string }
) {
  const [row] = await db.insert(bankAccounts).values({ userId, ...input }).returning({ id: bankAccounts.id });
  return row.id;
}

export async function deleteAccount(db: Db, userId: string, accountId: string) {
  await db.delete(bankAccounts).where(and(eq(bankAccounts.userId, userId), eq(bankAccounts.id, accountId)));
}

export async function accountBelongsTo(db: Db, userId: string, accountId: string) {
  const rows = await db
    .select({ id: bankAccounts.id })
    .from(bankAccounts)
    .where(and(eq(bankAccounts.userId, userId), eq(bankAccounts.id, accountId)));
  return rows.length > 0;
}

export async function listLines(db: Db, userId: string): Promise<StatementLine[]> {
  const rows = await db
    .select()
    .from(statementLines)
    .where(eq(statementLines.userId, userId))
    .orderBy(asc(statementLines.date), asc(statementLines.createdAt));
  return rows.map((r) => ({
    id: r.id,
    accountId: r.accountId,
    date: r.date,
    amount: toNaira(r.amountKobo),
    type: r.type,
    narration: r.narration,
    counterparty: r.counterparty,
  }));
}

export type NewLine = {
  date: string;
  amountKobo: number;
  type: "credit" | "debit";
  narration: string;
  counterparty: string;
  hash: string;
};

/** Inserts lines, silently skipping any already imported (same fingerprint). */
export async function insertLines(
  db: Db,
  userId: string,
  accountId: string,
  source: "csv" | "alert" | "manual",
  lines: NewLine[]
) {
  if (lines.length === 0) return { inserted: 0, skipped: 0 };
  let inserted = 0;
  // Chunk to stay well under Postgres' parameter limit on big statements.
  for (let i = 0; i < lines.length; i += 500) {
    const chunk = lines.slice(i, i + 500);
    const rows = await db
      .insert(statementLines)
      .values(chunk.map((l) => ({ ...l, userId, accountId, source })))
      .onConflictDoNothing({ target: [statementLines.userId, statementLines.hash] })
      .returning({ id: statementLines.id });
    inserted += rows.length;
  }
  return { inserted, skipped: lines.length - inserted };
}

export async function getPrefs(db: Db, userId: string): Promise<InflowPrefs> {
  const [row] = await db.select().from(inflowPreferences).where(eq(inflowPreferences.userId, userId));
  if (!row) return { ownNames: [], countedReasons: [], overrides: {} };
  return {
    ownNames: row.ownNames,
    countedReasons: row.countedReasons.filter((r): r is ExclusionReason =>
      (EXCLUSION_REASONS as readonly string[]).includes(r)
    ),
    overrides: row.overrides,
  };
}

export async function savePrefs(db: Db, userId: string, patch: Partial<InflowPrefs>) {
  const current = await getPrefs(db, userId);
  const next = { ...current, ...patch };
  await db
    .insert(inflowPreferences)
    .values({ userId, ...next })
    .onConflictDoUpdate({
      target: inflowPreferences.userId,
      set: { ...next, updatedAt: sql`now()` },
    });
  return next;
}
