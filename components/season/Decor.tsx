/** Christmas drawings. All decorative, and hidden by CSS (`xmas-only`) outside the season. */

const BULBS = [
  { x: 25, y: 17, color: "#ff4d45" },
  { x: 75, y: 27, color: "#4cc76e" },
  { x: 125, y: 27, color: "#fff1d6" },
  { x: 175, y: 17, color: "#ff4d45" },
  { x: 225, y: 17, color: "#4cc76e" },
  { x: 275, y: 27, color: "#ff4d45" },
  { x: 325, y: 27, color: "#fff1d6" },
  { x: 375, y: 17, color: "#4cc76e" },
];

/** A string of lights along the top of the page. */
export function StringLights() {
  return (
    <div aria-hidden className="xmas-only pointer-events-none flex h-12 overflow-hidden">
      {Array.from({ length: 9 }, (_, i) => (
        <svg key={i} viewBox="0 0 400 48" width="400" height="48" className="shrink-0">
          <path d="M0 4 Q100 40 200 4 Q300 40 400 4" fill="none" stroke="#2f6b3f" strokeWidth="2.5" />
          {BULBS.map((b, n) => (
            <g key={b.x} className="xmas-bulb" style={{ animationDelay: `${((i * 8 + n) % 5) * 0.45}s` }}>
              <circle cx={b.x} cy={b.y + 9} r="12" fill={b.color} opacity="0.22" />
              <rect x={b.x - 3} y={b.y - 3} width="6" height="6" rx="1.5" fill="#2f6b3f" />
              <path d={`M${b.x - 5} ${b.y + 8} a5 5 0 0 1 10 0 c0 4 -3 7 -5 10 c-2 -3 -5 -6 -5 -10z`} fill={b.color} />
            </g>
          ))}
        </svg>
      ))}
    </div>
  );
}

export function SantaHat({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 48 36" className={`xmas-only ${className ?? ""}`}>
      <path d="M7 27 C9 11 21 2 33 5 C40 7 43 13 43 20 C39 15 35 14 33 15 C35 19 36 23 36 27 Z" fill="#e0312f" />
      <path d="M33 15 C35 19 36 23 36 27 L30 27 C31 21 30 17 26 13 Z" fill="#a91c1e" />
      <rect x="3" y="25" width="37" height="9" rx="4.5" fill="#fff" />
      <circle cx="43" cy="21" r="4.5" fill="#fff" />
    </svg>
  );
}

const BAUBLES = [
  [84, 78, "#ff4d45"],
  [116, 88, "#fff1d6"],
  [74, 124, "#fff1d6"],
  [104, 132, "#ff4d45"],
  [132, 126, "#ff8a80"],
  [58, 176, "#ff4d45"],
  [90, 184, "#ff8a80"],
  [120, 180, "#fff1d6"],
  [148, 174, "#ff4d45"],
] as const;

/** A decorated tree with presents under it. */
export function ChristmasTree({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 200 250" className={`xmas-only ${className ?? ""}`}>
      <rect x="90" y="200" width="20" height="34" rx="3" fill="#6b3f26" />
      <path d="M100 118 L172 200 Q100 218 28 200 Z" fill="#1b7a3a" />
      <path d="M100 74 L156 148 Q100 164 44 148 Z" fill="#238c46" />
      <path d="M100 30 L140 98 Q100 112 60 98 Z" fill="#2f9e52" />
      <g fill="none" stroke="#f3faf4" strokeWidth="5" strokeLinecap="round" opacity="0.92">
        <path d="M62 97 Q100 110 138 97" />
        <path d="M46 147 Q100 162 154 147" />
        <path d="M30 199 Q100 216 170 199" />
      </g>
      {BAUBLES.map(([x, y, color], i) => (
        <circle key={x} cx={x} cy={y} r="5.5" fill={color} className="xmas-bulb" style={{ animationDelay: `${(i % 4) * 0.6}s` }} />
      ))}
      <path className="xmas-star" d="M100 8 l6 13 14 2 -10 10 3 14 -13 -7 -13 7 3 -14 -10 -10 14 -2z" fill="#ffd45e" />
      <Present x={26} y={206} w={42} h={32} box="#e0312f" ribbon="#fff" />
      <Present x={62} y={216} w={30} h={22} box="#f3faf4" ribbon="#e0312f" />
      <Present x={118} y={202} w={46} h={36} box="#0f5a2b" ribbon="#ff6b61" />
    </svg>
  );
}

function Present({ x, y, w, h, box, ribbon }: { x: number; y: number; w: number; h: number; box: string; ribbon: string }) {
  const mid = x + w / 2;
  return (
    <g>
      <path d={`M${mid} ${y} c-4 -10 -14 -9 -11 -2 c1 2 6 3 11 2 c5 1 10 0 11 -2 c3 -7 -7 -8 -11 2z`} fill={ribbon} />
      <rect x={x} y={y} width={w} height={h} rx="3" fill={box} />
      <rect x={mid - 3} y={y} width="6" height={h} fill={ribbon} />
      <rect x={x} y={y + h * 0.36} width={w} height="5" fill={ribbon} />
    </g>
  );
}

function Reindeer({ x, y, nose }: { x: number; y: number; nose?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="#c99a6b" stroke="#c99a6b" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 26 L4 37 M17 28 L12 40 M37 27 L46 35 M41 25 L52 30" fill="none" stroke="#a87a4e" strokeWidth="3.2" />
      <path d="M8 21 Q8 14 18 15 L36 15 Q42 12 44 5 L51 7 Q50 20 43 26 Q28 32 14 28 Q8 26 8 21Z" strokeWidth="1" />
      <path d="M43 6 Q45 0 51 1 L61 5 Q63 9 58 10 L48 11Z" strokeWidth="1" />
      <path d="M46 1 Q41 -5 43 -12 M43 -5 L37 -8 M49 1 Q49 -6 54 -11 M50 -5 L56 -4" fill="none" stroke="#e8cfae" strokeWidth="2.2" />
      <path d="M8 19 l-5 -3" fill="none" stroke="#f3faf4" strokeWidth="3.5" />
      <circle cx="53" cy="4.5" r="1.1" fill="#1c1008" stroke="none" />
      <circle cx="61" cy="6.5" r={nose ? 3 : 1.8} fill={nose ? "#ff3b33" : "#4a2d18"} stroke="none" />
      <path d="M41 13 L48 17" stroke="#e0312f" strokeWidth="3.5" />
    </g>
  );
}

/** Santa's sleigh crossing the sky. */
export function Sleigh() {
  return (
    <div aria-hidden className="xmas-only xmas-sleigh pointer-events-none absolute top-24 left-0 sm:top-28">
      <svg viewBox="0 0 330 90" className="w-[230px] sm:w-[320px]">
        <path d="M92 48 Q150 60 300 34" fill="none" stroke="#e0312f" strokeWidth="1.6" />
        <Reindeer x={118} y={36} />
        <Reindeer x={186} y={28} />
        <Reindeer x={254} y={20} nose />
        {/* sack */}
        <path d="M14 46 Q4 22 24 18 Q46 20 42 48Z" fill="#8a5a34" />
        <path d="M18 19 l12 0" stroke="#e8cfae" strokeWidth="3" strokeLinecap="round" />
        {/* santa */}
        <path d="M46 52 Q44 28 60 27 Q76 29 76 52Z" fill="#e0312f" />
        <path d="M66 37 L88 45" stroke="#e0312f" strokeWidth="7" strokeLinecap="round" />
        <circle cx="90" cy="46" r="3.6" fill="#fff" />
        <circle cx="63" cy="21" r="8" fill="#f0bd98" />
        <path d="M56 22 Q58 36 67 34 Q74 31 71 22 Q64 27 56 22Z" fill="#fff" />
        <path d="M54 17 Q56 4 68 6 Q60 8 72 16Z" fill="#e0312f" />
        <rect x="53" y="14" width="20" height="4.6" rx="2.3" fill="#fff" />
        <circle cx="70" cy="6.5" r="3" fill="#fff" />
        {/* sleigh */}
        <path d="M4 42 Q6 34 12 40 Q18 50 40 49 L82 49 Q96 48 95 36 Q102 40 99 52 Q95 68 78 69 L26 69 Q8 66 4 42Z" fill="#b51d1f" />
        <path d="M10 51 Q30 57 97 52" fill="none" stroke="#ffd45e" strokeWidth="2.4" />
        <path d="M30 69 L28 78 M74 69 L76 78 M12 78 L92 78 Q104 78 104 68" fill="none" stroke="#ffd45e" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/** Snowy ground at the foot of the hero, with a tree on each side on wide screens. */
export function SnowyGround() {
  return (
    <div aria-hidden className="xmas-only pointer-events-none absolute inset-x-0 bottom-0 h-[230px] sm:h-[270px]">
      <svg viewBox="0 0 1440 270" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <path d="M0 96 Q260 20 560 90 T1100 74 T1440 60 V270 H0Z" fill="#9fc4ae" opacity="0.35" />
        <path d="M0 120 Q200 70 470 122 T980 116 T1440 92 V270 H0Z" fill="#eaf5ee" />
      </svg>
      <ChristmasTree className="absolute bottom-[130px] left-[3%] hidden w-[190px] lg:block xl:left-[6%] xl:w-[230px]" />
      <ChristmasTree className="absolute right-[3%] bottom-[140px] hidden w-[170px] lg:block xl:right-[7%] xl:w-[205px]" />
    </div>
  );
}

/** Shows a festive icon in season and the usual one the rest of the year. */
export function SeasonIcon({ usual: Usual, festive: Festive, className }: { usual: IconType; festive: IconType; className?: string }) {
  return (
    <>
      <Usual aria-hidden className={`xmas-hide ${className ?? ""}`} />
      <Festive aria-hidden className={`xmas-only ${className ?? ""}`} />
    </>
  );
}

type IconType = React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
