"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { FileUp, Gift, Sparkles } from "lucide-react";

import { SeasonIcon } from "@/components/season/Decor";
import { CELEBRATE } from "@/components/season/window";
import { addFiles, addSamples } from "@/lib/statements/store";
import { cn } from "@/lib/utils";

/** Drag statements here or pick them. Files are read in the browser and never uploaded. */
export function DropZone({ goTo, compact }: { goTo?: string; compact?: boolean }) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const [busy, setBusy] = useState(false);
  const [problems, setProblems] = useState<string[]>([]);

  async function take(run: () => Promise<{ added: number; problems: string[] }>) {
    setBusy(true);
    try {
      const result = await run();
      setProblems(result.problems);
      if (result.added) window.dispatchEvent(new Event(CELEBRATE));
      if (result.added && goTo) router.push(goTo);
    } catch {
      setProblems(["Couldn't read that file. Try exporting the statement as CSV again."]);
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  }

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          if (e.dataTransfer.files.length) take(() => addFiles(e.dataTransfer.files));
        }}
        data-over={over}
        className={cn(
          "dropzone flex flex-col items-center justify-center rounded-[24px] border-2 border-dashed text-center transition-colors",
          compact ? "px-5 py-8" : "px-6 py-12 sm:py-16",
          over ? "border-lime bg-lime/10" : "border-pebble/50 bg-canvas/60"
        )}
      >
        <span className="flex size-14 items-center justify-center rounded-full bg-lime text-forest">
          <SeasonIcon usual={FileUp} festive={Gift} className="size-6" />
        </span>
        <p className={cn("mt-5 font-semibold tracking-[-0.02em]", compact ? "text-[18px]" : "text-[22px]")}>
          {busy ? "Reading your statements…" : "Drop your bank statements here"}
        </p>
        <p className="mt-2 max-w-md text-[15px] text-ink-soft">
          CSV files from any Nigerian bank or wallet. Add as many as you have. They are read on this device and never uploaded.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            disabled={busy}
            onClick={() => input.current?.click()}
            className="inline-flex h-12 items-center rounded-full bg-lime px-6 text-[16px] font-semibold text-forest hover:bg-lime-deep disabled:opacity-50"
          >
            Choose files
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => take(addSamples)}
            className="inline-flex h-12 items-center gap-2 rounded-full border border-brand/60 px-6 text-[16px] font-semibold text-brand hover:bg-brand/10 disabled:opacity-50"
          >
            <Sparkles className="size-4" /> Try sample statements
          </button>
        </div>
        <input
          ref={input}
          type="file"
          accept=".csv,text/csv,.txt"
          multiple
          className="sr-only"
          onChange={(e) => e.target.files?.length && take(() => addFiles(e.target.files!))}
        />
      </div>
      {problems.length > 0 && (
        <ul role="alert" className="mt-4 space-y-1 rounded-2xl bg-loss-wash px-4 py-3 text-left text-[14px] text-loss">
          {problems.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
