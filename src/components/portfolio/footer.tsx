export function SiteFooter() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-slate-400 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>© 2026 Son Tan. Built with a production-engineering aesthetic.</div>
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-slate-500">
          <span>Ho Chi Minh City</span>
          <span>•</span>
          <span>Open to opportunities</span>
        </div>
      </div>
    </footer>
  );
}

