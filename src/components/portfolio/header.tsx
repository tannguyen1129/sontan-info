import { navLinks } from "../../data/portfolio";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#020817]/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/40 bg-cyan-300/15 font-mono text-sm font-bold text-cyan-100">
            ST
          </div>
          <div>
            <div className="text-sm font-semibold text-white">Son Tan</div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-200">
              Software / Infra / AI
            </div>
          </div>
        </a>

        <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-cyan-200">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

