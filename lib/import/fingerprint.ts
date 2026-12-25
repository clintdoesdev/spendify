import type { ParsedLine } from "./types";

/**
 * A stable key for each line, so the same transaction appearing in two overlapping statements
 * is counted once. Identical lines on the same day (two ₦500 transfers) are told apart by their
 * order in the file. Plain string, no crypto, so it runs in the browser.
 */
export function fingerprintLines(accountId: string, lines: ParsedLine[]) {
  const seen = new Map<string, number>();
  return lines.map((line) => {
    const amountKobo = Math.round(line.amount * 100);
    const base = [accountId, line.date, amountKobo, line.type, line.narration.toUpperCase().replace(/\s+/g, " ").trim()].join("|");
    const occurrence = seen.get(base) ?? 0;
    seen.set(base, occurrence + 1);
    return { ...line, amountKobo, hash: `${base}#${occurrence}` };
  });
}
