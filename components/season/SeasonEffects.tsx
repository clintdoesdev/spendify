"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Snowflake } from "lucide-react";

import { useChristmas } from "./season";
import { CELEBRATE, SEASON_CHANGED, isChristmas, msUntilOver } from "./window";

const STILL_KEY = "spendify-season-still";
const REDUCED = "(prefers-reduced-motion: reduce)";

function useReducedMotion() {
  return useSyncExternalStore(
    (listener) => {
      const query = matchMedia(REDUCED);
      query.addEventListener("change", listener);
      return () => query.removeEventListener("change", listener);
    },
    () => matchMedia(REDUCED).matches,
    () => true
  );
}

/** Snowfall, the confetti burst, and the button that stops both. Also ends the theme if a tab is left open past the 31st. */
export function SeasonEffects() {
  const on = useChristmas();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!on) return;
    const check = () => {
      if (isChristmas()) return;
      delete document.documentElement.dataset.season;
      window.dispatchEvent(new Event(SEASON_CHANGED));
    };
    const timer = window.setTimeout(check, msUntilOver() + 1000);
    document.addEventListener("visibilitychange", check);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, [on]);

  return on && !reduced ? <Effects /> : null;
}

function Effects() {
  const [still, setStill] = useState(() => {
    try {
      return localStorage.getItem(STILL_KEY) === "1";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.toggleAttribute("data-still", still);
    try {
      localStorage.setItem(STILL_KEY, still ? "1" : "0");
    } catch {
      // Storage blocked: the choice lasts for this visit.
    }
  }, [still]);

  return (
    <>
      {!still && <Snow />}
      <button
        type="button"
        onClick={() => setStill((s) => !s)}
        aria-pressed={still}
        aria-label="Stop snow and animations"
        title={still ? "Let it snow" : "Stop snow and animations"}
        className="fixed bottom-4 left-4 z-50 flex size-11 items-center justify-center rounded-full bg-raised text-ink shadow-lift ring-1 ring-white/15 hover:bg-context"
      >
        <Snowflake className={still ? "size-5 opacity-40" : "size-5"} />
      </button>
    </>
  );
}

type Flake = { x: number; y: number; r: number; speed: number; sway: number; phase: number; arms: boolean };
type Piece = { x: number; y: number; vx: number; vy: number; size: number; spin: number; angle: number; color: string; round: boolean };

const CONFETTI = ["#e0312f", "#ff6b61", "#2f9e52", "#7fe09a", "#ffffff"];

function Snow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname();
  // Lighter on the results page, where people are reading numbers.
  const density = useRef(1);
  useEffect(() => {
    density.current = pathname === "/results" ? 0.4 : 1;
  }, [pathname]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let pieces: Piece[] = [];
    let frame = 0;
    let last = performance.now();
    let burstTimer = 0;

    const newFlake = (): Flake => {
      const r = 1 + Math.random() ** 2 * 3.2;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r,
        speed: 14 + r * 13,
        sway: 8 + Math.random() * 16,
        phase: Math.random() * Math.PI * 2,
        arms: r > 2.6,
      };
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      flakes = Array.from({ length: Math.min(110, Math.round((width * height) / 11000)) }, newFlake);
    };

    const celebrate = () => {
      window.clearTimeout(burstTimer);
      // A beat for the results page to appear first.
      burstTimer = window.setTimeout(() => {
        pieces = Array.from({ length: 130 }, (_, i) => {
          const left = i % 2 === 0;
          const angle = (left ? -60 : -120) * (Math.PI / 180) + (Math.random() - 0.5) * 0.9;
          const power = height * (0.75 + Math.random() * 0.75);
          return {
            x: left ? 0 : width,
            y: height * 0.75,
            vx: Math.cos(angle) * power * Math.min(1, width / 900 + 0.25),
            vy: Math.sin(angle) * power,
            size: 6 + Math.random() * 6,
            spin: (Math.random() - 0.5) * 12,
            angle: Math.random() * 6,
            color: CONFETTI[i % CONFETTI.length],
            round: i % 3 === 0,
          };
        });
      }, 450);
    };

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, width, height);

      const shown = Math.round(flakes.length * density.current);
      for (let i = 0; i < shown; i++) {
        const f = flakes[i];
        f.y += f.speed * dt;
        f.phase += dt * 0.8;
        if (f.y > height + 8) {
          f.y = -8;
          f.x = Math.random() * width;
        }
        const x = f.x + Math.sin(f.phase) * f.sway;
        ctx.globalAlpha = 0.25 + (f.r / 4.2) * 0.45;
        if (f.arms) {
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          for (let a = 0; a < 3; a++) {
            const t = (a * Math.PI) / 3 + f.phase * 0.4;
            const dx = Math.cos(t) * f.r * 1.8;
            const dy = Math.sin(t) * f.r * 1.8;
            ctx.moveTo(x - dx, f.y - dy);
            ctx.lineTo(x + dx, f.y + dy);
          }
          ctx.stroke();
        } else {
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      if (pieces.length) {
        for (const p of pieces) {
          p.vy += height * 1.1 * dt;
          p.vx *= 1 - 0.9 * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.angle += p.spin * dt;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.fillStyle = p.color;
          if (p.round) {
            ctx.beginPath();
            ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
          }
          ctx.restore();
        }
        pieces = pieces.filter((p) => p.y < height + 20);
      }
      frame = requestAnimationFrame(draw);
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener(CELEBRATE, celebrate);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(burstTimer);
      window.removeEventListener("resize", resize);
      window.removeEventListener(CELEBRATE, celebrate);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-40 size-full" />;
}
