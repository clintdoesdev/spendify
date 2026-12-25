"use client";

import { useSyncExternalStore } from "react";

import { parseStatementCsv } from "@/lib/import/csv";

import { detectStatement } from "./detect";
import type { StatementFile } from "./workspace";

const KEY = "spendify-statements-v1";
let files: StatementFile[] | null = null;
const listeners = new Set<() => void>();

function read(): StatementFile[] {
  if (files) return files;
  try {
    const stored = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    files = Array.isArray(stored) ? stored : [];
  } catch {
    files = [];
  }
  return files;
}

function write(next: StatementFile[]) {
  files = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Too big for browser storage, or storage is blocked: keep it in memory for this visit.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The dropped statements, or null while the page is still loading them from the browser. */
export function useStatements(): StatementFile[] | null {
  return useSyncExternalStore(subscribe, read, () => null);
}

const newId = () => globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;

/** Parses statement files in the browser. Nothing is uploaded. */
export async function addStatements(input: { name: string; text: string }[]) {
  const added: StatementFile[] = [];
  const problems: string[] = [];
  for (const { name, text } of input) {
    const parsed = parseStatementCsv(text);
    if (parsed.lines.length === 0) {
      problems.push(`${name}: no transactions found. Is it a CSV statement with Date and Amount (or Debit/Credit) columns?`);
      continue;
    }
    const detected = detectStatement(name, text);
    added.push({
      id: newId(),
      fileName: name,
      bank: detected.bank ?? "",
      accountNumber: detected.accountNumber,
      detectedFrom: detected.detectedFrom,
      lines: parsed.lines,
      skipped: parsed.skipped.length,
    });
  }
  if (added.length) write([...read(), ...added]);
  return { added: added.length, problems };
}

export async function addFiles(fileList: FileList | File[]) {
  const input = await Promise.all([...fileList].map(async (file) => ({ name: file.name, text: await file.text() })));
  return addStatements(input);
}

export async function addSamples() {
  const names = ["gtbank-sample.csv", "opay-sample.csv"];
  const input = await Promise.all(
    names.map(async (name) => ({ name, text: await (await fetch(`/samples/${name}`)).text() }))
  );
  return addStatements(input);
}

export function renameBank(id: string, bank: string) {
  write(read().map((f) => (f.id === id ? { ...f, bank, detectedFrom: f.bank === bank ? f.detectedFrom : null } : f)));
}

export function removeStatement(id: string) {
  write(read().filter((f) => f.id !== id));
}

export function clearStatements() {
  write([]);
}
