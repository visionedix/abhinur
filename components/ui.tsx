import type { ReactNode } from "react";

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={cn("font-royal text-[0.68rem] tracking-[0.38em] uppercase", light ? "text-gold-300" : "text-gold-700")}>
      {children}
    </p>
  );
}

export function Flourish() {
  return (
    <div className="flex items-center justify-center gap-3" aria-hidden>
      <span className="h-px w-12 bg-gold-500/70" />
      <svg width="18" height="18" viewBox="0 0 18 18" className="text-gold-500">
        <path d="M9 1c1 3 3 4 6 5-3 1-5 2-6 6-1-4-3-5-6-6 3-1 5-2 6-5z" fill="currentColor" />
      </svg>
      <span className="h-px w-12 bg-gold-500/70" />
    </div>
  );
}
