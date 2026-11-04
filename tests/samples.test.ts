import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { parseStatementCsv } from "@/lib/import/csv";
import { classifyCredits } from "@/lib/inflow/classify";
import type { StatementLine } from "@/lib/inflow/types";

// The sample statements in public/samples are what we hand to people to try the import with.
describe("sample statements", () => {
  const accounts = [
    { id: "gt", institution: "GTBank", label: "", last4: "" },
    { id: "op", institution: "OPay", label: "", last4: "" },
  ];
  const load = (file: string, accountId: string): StatementLine[] =>
    parseStatementCsv(readFileSync(`public/samples/${file}`, "utf8")).lines.map((l, i) => ({
      ...l,
      id: `${accountId}-${i}`,
      accountId,
    }));

  it("parse without skipped rows", () => {
    for (const file of ["gtbank-sample.csv", "opay-sample.csv"]) {
      const result = parseStatementCsv(readFileSync(`public/samples/${file}`, "utf8"));
      expect(result.skipped).toEqual([]);
      expect(result.lines.length).toBeGreaterThan(5);
    }
  });

  it("count salary and invoices, and ignore the two transfers between the user's own banks", () => {
    const lines = [...load("gtbank-sample.csv", "gt"), ...load("opay-sample.csv", "op")];
    const credits = classifyCredits(lines, accounts, {
      ownNames: ["ADA OBI"],
      transferWindowDays: 2,
      countedReasons: [],
      overrides: {},
    });
    const sum = (rows: typeof credits) => rows.reduce((total, c) => total + c.line.amount, 0);
    expect(sum(credits)).toBe(1_805_000);
    expect(sum(credits.filter((c) => c.included))).toBe(1_585_000);
    expect(sum(credits.filter((c) => !c.included))).toBe(220_000);
  });
});
