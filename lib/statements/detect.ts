import { KNOWN_BANKS } from "@/lib/finance/banks";
import { detectMapping, parseCsv } from "@/lib/import/csv";

/** The first known bank named in the text, checked at every word start. */
export function findBank(text: string): string | null {
  const lower = text.toLowerCase();
  const words = /[a-z0-9]+/g;
  for (let m = words.exec(lower); m; m = words.exec(lower)) {
    const rest = lower.slice(m.index);
    const bank = KNOWN_BANKS.find((b) => b.match.test(rest));
    if (bank) return bank.name;
  }
  return null;
}

export type Detected = {
  bank: string | null;
  /** Where the bank name was found, shown to the user so they can trust or correct it. */
  detectedFrom: "statement header" | "file name" | null;
  /** 10-digit NUBAN account number, when the statement shows one. */
  accountNumber: string | null;
};

/**
 * Works out which bank and account a statement export came from. Banks print the bank name and
 * account number above the transaction table; failing that, the file name often says it.
 */
export function detectStatement(fileName: string, text: string): Detected {
  const rows = parseCsv(text);
  const headerRow = rows.slice(0, 40).findIndex((row) => detectMapping(row) !== null);
  const preamble = rows
    .slice(0, Math.max(headerRow, 0))
    .map((row) => row.join(" "))
    .join("\n");
  const name = fileName.replace(/\.[^.]+$/, "").replace(/[_\-.]+/g, " ");

  const fromHeader = findBank(preamble);
  const fromName = fromHeader ? null : findBank(name);
  const accountNumber = (preamble.match(/\b\d{10}\b/) ?? name.match(/\b\d{10}\b/))?.[0] ?? null;

  return {
    bank: fromHeader ?? fromName,
    detectedFrom: fromHeader ? "statement header" : fromName ? "file name" : null,
    accountNumber,
  };
}
