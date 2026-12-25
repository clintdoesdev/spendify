import { fingerprintLines } from "@/lib/import/fingerprint";
import type { ParsedLine } from "@/lib/import/types";
import type { BankAccount, StatementLine } from "@/lib/inflow/types";

import type { Detected } from "./detect";

/** One dropped statement file, after parsing. Kept in the browser only. */
export type StatementFile = {
  id: string;
  fileName: string;
  /** Bank name, detected or typed by the user. Empty when unknown. */
  bank: string;
  accountNumber: string | null;
  detectedFrom: Detected["detectedFrom"];
  lines: ParsedLine[];
  /** Rows that couldn't be read as a transaction (totals, blank rows…). */
  skipped: number;
};

/** Everything the result pages need, built from the dropped files. Amounts in naira. */
export type Workspace = {
  /** "Today" for the calculations: the latest date in the statements, so old statements still fill "last 1 year". */
  asOf: string;
  accounts: BankAccount[];
  lines: StatementLine[];
  /** Lines that appeared in more than one statement and were kept once. */
  duplicates: number;
};

/**
 * Files from the same bank and account number are one account. A file whose bank is unknown is
 * its own account until the user names it.
 */
export function accountKey(file: Pick<StatementFile, "id" | "bank" | "accountNumber">) {
  const bank = file.bank.trim().toLowerCase();
  return bank ? `${bank}|${file.accountNumber ?? ""}` : `unknown|${file.id}`;
}

/**
 * Merges the dropped statements. Files are read in the order they were added, and a transaction
 * that shows up again in a later, overlapping statement is skipped: the first (oldest) copy wins.
 */
export function buildWorkspace(files: StatementFile[], today = new Date().toISOString().slice(0, 10)): Workspace {
  const accounts = new Map<string, BankAccount>();
  const seen = new Set<string>();
  const lines: StatementLine[] = [];
  let duplicates = 0;

  for (const file of files) {
    const id = accountKey(file);
    if (!accounts.has(id)) {
      accounts.set(id, {
        id,
        institution: file.bank.trim() || "Unknown bank",
        label: "",
        last4: file.accountNumber?.slice(-4) ?? "",
      });
    }
    for (const line of fingerprintLines(id, file.lines)) {
      if (seen.has(line.hash)) {
        duplicates++;
        continue;
      }
      seen.add(line.hash);
      lines.push({
        id: line.hash,
        accountId: id,
        date: line.date,
        amount: line.amount,
        type: line.type,
        narration: line.narration,
        counterparty: line.counterparty,
      });
    }
  }

  lines.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  return { asOf: lines.at(-1)?.date ?? today, accounts: [...accounts.values()], lines, duplicates };
}
