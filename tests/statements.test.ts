import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { parseStatementCsv } from "@/lib/import/csv";
import { classifyCredits } from "@/lib/inflow/classify";
import { detectStatement, findBank } from "@/lib/statements/detect";
import { buildWorkspace, type StatementFile } from "@/lib/statements/workspace";

const sample = (name: string) => readFileSync(`public/samples/${name}`, "utf8");

function file(id: string, fileName: string, text: string, bank?: string): StatementFile {
  const detected = detectStatement(fileName, text);
  return {
    id,
    fileName,
    bank: bank ?? detected.bank ?? "",
    accountNumber: detected.accountNumber,
    detectedFrom: detected.detectedFrom,
    lines: parseStatementCsv(text).lines,
    skipped: 0,
  };
}

const inflow = (files: StatementFile[]) => {
  const ws = buildWorkspace(files);
  const credits = classifyCredits(ws.lines, ws.accounts, { ownNames: [], transferWindowDays: 2, countedReasons: [], overrides: {} });
  const sum = (rows: typeof credits) => rows.reduce((t, c) => t + c.line.amount, 0);
  return { ws, counted: sum(credits.filter((c) => c.included)), leftOut: sum(credits.filter((c) => !c.included)) };
};

describe("bank detection", () => {
  it("reads the bank and account number from the statement header", () => {
    expect(detectStatement("statement.csv", sample("gtbank-sample.csv"))).toEqual({
      bank: "GTBank",
      detectedFrom: "statement header",
      accountNumber: "0123456789",
    });
  });

  it("falls back to the file name", () => {
    const body = "Date,Description,Amount\n2026-01-02,POS,-500\n";
    expect(detectStatement("Kuda_Statement_Jan.csv", body)).toMatchObject({ bank: "Kuda", detectedFrom: "file name" });
    expect(detectStatement("export.csv", body)).toMatchObject({ bank: null, detectedFrom: null });
  });

  it("finds full bank names anywhere in text", () => {
    expect(findBank("Statement from United Bank for Africa")).toBe("UBA");
    expect(findBank("nothing here")).toBeNull();
  });
});

describe("merging dropped statements", () => {
  it("leaves out money moved between the dropped statements", () => {
    const { counted, leftOut, ws } = inflow([
      file("a", "gtbank-sample.csv", sample("gtbank-sample.csv")),
      file("b", "opay-sample.csv", sample("opay-sample.csv")),
    ]);
    expect(ws.accounts.map((a) => a.institution)).toEqual(["GTBank", "OPay"]);
    expect(counted).toBe(1_585_000);
    expect(leftOut).toBe(220_000);
  });

  it("counts the same statement dropped twice only once, keeping the first copy", () => {
    const { counted, ws } = inflow([
      file("a", "gtbank-sample.csv", sample("gtbank-sample.csv")),
      file("b", "opay-sample.csv", sample("opay-sample.csv")),
      file("c", "opay-again.csv", sample("opay-sample.csv")),
    ]);
    expect(ws.duplicates).toBe(6);
    expect(ws.accounts).toHaveLength(2);
    expect(counted).toBe(1_585_000);
  });

  it("keeps a real second payment of the same amount on the same day", () => {
    const text = "Bank,Kuda\nDate,Description,Credit,Debit\n2026-03-01,GIFT,5000,\n2026-03-01,GIFT,5000,\n";
    const { ws } = inflow([file("a", "k.csv", text)]);
    expect(ws.lines).toHaveLength(2);
  });

  it("without the other bank's statement, a transfer in counts as received", () => {
    const { counted } = inflow([file("b", "opay-sample.csv", sample("opay-sample.csv"))]);
    expect(counted).toBe(455_000);
  });

  it("uses the latest statement date as today, so old statements still fill the last year", () => {
    const { ws } = inflow([file("a", "gtbank-sample.csv", sample("gtbank-sample.csv"))]);
    expect(ws.asOf).toBe("2026-09-27");
  });
});
