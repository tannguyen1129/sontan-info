import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "../../lib/site";
import { Reveal } from "../motion/reveal";

export function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <Reveal
        duration={0.55}
        className="relative overflow-hidden rounded-[2rem] border border-cyan-200/20 bg-gradient-to-br from-cyan-300/12 via-sky-300/10 to-emerald-300/10 p-8 md:p-10"
      >
        <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-cyan-300/20 blur-3xl" />
        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-cyan-200">
              Let us build
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Need an engineer who can code, deploy, and stabilize production systems?
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-200 md:text-base">
              I am open to opportunities in software engineering, backend development, and
              DevOps/SRE-adjacent roles where ownership and technical depth matter.
            </p>
          </div>

          <div className="grid gap-3 text-sm">
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center justify-between rounded-xl border border-white/15 bg-[#081423]/80 px-4 py-4 text-slate-100 transition hover:bg-[#0b1b31]"
            >
              <span className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-cyan-300" /> Email
              </span>
              <span className="text-slate-300">{siteConfig.email}</span>
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-xl border border-white/15 bg-[#081423]/80 px-4 py-4 text-slate-100 transition hover:bg-[#0b1b31]"
            >
              <span className="flex items-center gap-3">
                <Linkedin className="h-4 w-4 text-cyan-300" /> LinkedIn
              </span>
              <span className="inline-flex items-center gap-1 text-slate-300">
                Visit <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-xl border border-white/15 bg-[#081423]/80 px-4 py-4 text-slate-100 transition hover:bg-[#0b1b31]"
            >
              <span className="flex items-center gap-3">
                <Github className="h-4 w-4 text-cyan-300" /> GitHub
              </span>
              <span className="inline-flex items-center gap-1 text-slate-300">
                Explore <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
