import { SantaHat } from "@/components/season/Decor";

export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <span className="relative inline-flex shrink-0">
      <span
        aria-hidden
        className="relative flex items-center justify-center overflow-hidden rounded-[11px] bg-lime text-forest"
        style={{ width: size, height: size }}
      >
        <svg viewBox="0 0 24 24" className="size-[62%]" fill="none">
          <path d="M17.5 6.5c-1.2-1.3-3-2-5.2-2-3.2 0-5.3 1.6-5.3 3.9 0 5.3 10.9 2.7 10.9 7.7 0 2.4-2.3 4-5.6 4-2.5 0-4.6-.9-5.9-2.6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </span>
      <SantaHat className="absolute -top-[42%] -right-[34%] w-[96%] rotate-[14deg]" />
    </span>
  );
}
