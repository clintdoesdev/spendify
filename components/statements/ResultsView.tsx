"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Plus, Trash2, X } from "lucide-react";

import { OverviewView } from "@/components/overview/OverviewView";
import { TrueInflowPage } from "@/components/true-inflow/TrueInflowPage";
import { StringLights } from "@/components/season/Decor";
import { BankAvatar, Container, Segmented } from "@/components/ui/kit";
import { LogoMark } from "@/components/ui/LogoMark";
import { KNOWN_BANKS } from "@/lib/finance/banks";
import { clearStatements, removeStatement, renameBank, useStatements } from "@/lib/statements/store";
import { buildWorkspace, type StatementFile } from "@/lib/statements/workspace";

import { DropZone } from "./DropZone";

export function ResultsView() {
  const files = useStatements();
  const workspace = useMemo(() => (files ? buildWorkspace(files) : null), [files]);
  const [tab, setTab] = useState<"in" | "out">("in");
  const [adding, setAdding] = useState(false);

  return (
    <div className="min-h-screen pb-24">
      <StringLights />
      <header className="sticky top-0 z-30 bg-canvas/85 backdrop-blur-xl">
        <Container className="flex h-[76px] items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Spendify home">
            <LogoMark />
            <span className="hidden text-[20px] font-black tracking-[-0.04em] sm:inline">spendify</span>
          </Link>
          {files && files.length > 0 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAdding((a) => !a)}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-lime px-5 text-[15px] font-semibold text-forest hover:bg-lime-deep"
              >
                <Plus className="size-4" /> Add statements
              </button>
              <button
                type="button"
                onClick={() => confirm("Remove all statements from this device?") && clearStatements()}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-cloud px-4 text-[15px] font-semibold text-ink-soft ring-1 ring-white/[0.06] hover:text-ink"
              >
                <Trash2 className="size-4" /> <span className="hidden sm:inline">Clear all</span>
              </button>
            </div>
          )}
        </Container>
      </header>

      {files === null || !workspace ? (
        <Container className="pt-10">
          <div className="h-64 rounded-[28px] bg-cloud" />
        </Container>
      ) : files.length === 0 ? (
        <Container className="max-w-3xl pt-10 sm:pt-16">
          <h1 className="mb-8 text-center text-[clamp(2rem,5vw,3rem)] font-semibold tracking-[-0.035em]">
            Drop your statements to begin
          </h1>
          <DropZone />
        </Container>
      ) : (
        <>
          <Container className="pt-6 sm:pt-10">
            {adding && (
              <div className="mb-6">
                <DropZone compact />
              </div>
            )}

            <section aria-label="Your statements" className="snowcap rounded-[28px] bg-cloud p-5 ring-1 ring-white/[0.05] sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-[20px] font-semibold tracking-[-0.02em]">
                  {files.length} statement{files.length === 1 ? "" : "s"} · {workspace.accounts.length} account
                  {workspace.accounts.length === 1 ? "" : "s"}
                </h2>
                <p className="text-[14px] text-ink-faint">
                  {workspace.lines.length.toLocaleString("en-NG")} transactions
                  {workspace.duplicates > 0 &&
                    ` · ${workspace.duplicates.toLocaleString("en-NG")} repeated in overlapping statements, counted once`}
                </p>
              </div>
              <ul className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
                {files.map((file) => (
                  <FileCard key={file.id} file={file} />
                ))}
              </ul>
              <datalist id="bank-names">
                {KNOWN_BANKS.map((b) => (
                  <option key={b.name} value={b.name} />
                ))}
              </datalist>
            </section>

            <div className="mt-8 flex justify-center">
              <Segmented
                label="View"
                value={tab}
                onChange={setTab}
                options={[
                  { value: "in", label: "Money in · True Inflow" },
                  { value: "out", label: "Money out", short: "Out" },
                ]}
              />
            </div>
          </Container>

          {tab === "in" ? <TrueInflowPage workspace={workspace} /> : <OverviewView workspace={workspace} />}
        </>
      )}
    </div>
  );
}

function FileCard({ file }: { file: StatementFile }) {
  const dates = file.lines.map((l) => l.date).sort();
  const unknown = !file.bank.trim();
  return (
    <li className="flex items-start gap-3 rounded-2xl bg-raised p-4">
      <BankAvatar account={{ institution: file.bank || "?" }} size={40} />
      <div className="min-w-0 flex-1">
        <input
          key={file.bank}
          aria-label={`Bank for ${file.fileName}`}
          list="bank-names"
          defaultValue={file.bank}
          placeholder="Which bank is this?"
          onBlur={(e) => e.target.value.trim() !== file.bank && renameBank(file.id, e.target.value.trim())}
          onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
          className={
            "w-full rounded-lg bg-transparent px-1 py-0.5 text-[16px] font-semibold outline-none hover:bg-canvas/50 focus:bg-canvas focus:ring-1 focus:ring-brand " +
            (unknown ? "placeholder:text-warn" : "")
          }
        />
        <p className="truncate px-1 text-[13px] text-ink-faint" title={file.fileName}>
          {file.accountNumber ? `••${file.accountNumber.slice(-4)} · ` : ""}
          {file.fileName}
        </p>
        <p className="mt-1 px-1 text-[13px] text-ink-soft">
          {file.lines.length} transactions · {short(dates[0])} – {short(dates[dates.length - 1])}
        </p>
        <p className={"mt-0.5 px-1 text-[12px] " + (unknown ? "text-warn" : "text-ink-faint")}>
          {unknown
            ? "Couldn't tell the bank. Type it so transfers can be matched."
            : file.detectedFrom
              ? `Bank found in the ${file.detectedFrom}`
              : "Bank set by you"}
        </p>
      </div>
      <button
        type="button"
        aria-label={`Remove ${file.fileName}`}
        onClick={() => removeStatement(file.id)}
        className="flex size-8 shrink-0 items-center justify-center rounded-full text-ink-faint hover:bg-canvas hover:text-ink"
      >
        <X className="size-4" />
      </button>
    </li>
  );
}

function short(iso: string | undefined) {
  if (!iso) return "—";
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "2-digit", timeZone: "UTC" });
}
