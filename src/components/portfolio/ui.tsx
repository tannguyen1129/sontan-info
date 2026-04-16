import type { ReactNode } from "react";
import { Sparkles } from "lucide-react";
import { Reveal } from "../motion/reveal";

type SectionTitleProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionTitle({ eyebrow, title, description }: SectionTitleProps) {
  return (
    <Reveal className="max-w-4xl">
      <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-cyan-200">
        <Sparkles className="h-3.5 w-3.5" />
        {eyebrow}
      </div>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-5xl">{title}</h2>
      <p className="mt-5 text-sm leading-7 text-slate-300 md:text-base">{description}</p>
    </Reveal>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-xl border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
      {children}
    </span>
  );
}

export function StatTile({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4 shadow-[0_0_0_1px_rgba(148,163,184,0.03)]">
      <div className="font-mono text-2xl font-semibold text-cyan-200">{v}</div>
      <div className="mt-1 text-xs uppercase tracking-[0.15em] text-slate-400">{k}</div>
    </div>
  );
}
