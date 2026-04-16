import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { heroCapabilities, heroStats } from "../../data/portfolio";
import { siteConfig } from "../../lib/site";
import { Reveal } from "../motion/reveal";
import { StatTile, Tag } from "./ui";

export function HeroSection() {
  return (
    <section id="home" className="mx-auto max-w-7xl px-6 pb-24 pt-16 lg:px-8 lg:pb-28 lg:pt-24">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <Reveal mode="enter" duration={0.7} y={24}>
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-cyan-200">
            <Sparkles className="h-3.5 w-3.5" />
            Production-Minded Engineer
          </div>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl">
            Engineering digital products with
            <span className="bg-gradient-to-r from-cyan-200 via-sky-300 to-emerald-200 bg-clip-text text-transparent">
              {" "}
              backend depth, infrastructure discipline, and AI acceleration
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
            I am Son Tan, an IT engineer focused on robust backend systems, resilient network
            operations, and deployable AI products that survive real-world constraints.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-300/30 bg-cyan-300/15 px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:-translate-y-0.5 hover:bg-cyan-300/20"
            >
              Inspect Projects <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Start A Conversation
            </a>
          </div>

          <div className="mt-9 grid gap-3 sm:grid-cols-3">
            {heroStats.map((stat) => (
              <StatTile key={stat.k} k={stat.k} v={stat.v} />
            ))}
          </div>
        </Reveal>

        <Reveal mode="enter" duration={0.7} delay={0.1} y={16} className="relative">
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-300/35 via-sky-300/20 to-emerald-300/30 blur-xl" />
          <div className="relative rounded-3xl border border-cyan-100/20 bg-[#071126]/90 p-6 shadow-[0_24px_80px_rgba(8,47,73,0.45)]">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
                  Live Profile Node
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-white">{siteConfig.name}</h2>
              </div>
              <div className="rounded-lg border border-emerald-300/30 bg-emerald-300/10 px-3 py-1 font-mono text-xs text-emerald-200">
                ONLINE
              </div>
            </div>

            <div className="mt-5 grid gap-3 text-sm text-slate-200">
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-cyan-300" />
                {siteConfig.location}
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-cyan-300" />
                {siteConfig.email}
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-cyan-300" />
                {siteConfig.phone}
              </div>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 hover:text-cyan-200"
              >
                <Linkedin className="h-4 w-4 text-cyan-300" />
                linkedin.com/in/son-tan-technology
              </a>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 hover:text-cyan-200"
              >
                <Github className="h-4 w-4 text-cyan-300" />
                github.com/tannguyen1129
              </a>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
                Core Capabilities
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {heroCapabilities.map((capability) => (
                  <Tag key={capability}>{capability}</Tag>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
