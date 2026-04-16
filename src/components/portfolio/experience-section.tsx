import Image from "next/image";
import { Briefcase } from "lucide-react";
import { experiences } from "../../data/portfolio";
import { Reveal } from "../motion/reveal";
import { SectionTitle, Tag } from "./ui";

export function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <SectionTitle
        eyebrow="Experience"
        title="Execution across software, systems, and operations"
        description="From software product work to infrastructure and incident handling, each role strengthened my ability to build dependable services and solve real-world engineering problems fast."
      />

      <div className="mt-12 space-y-6">
        {experiences.map((item, index) => (
          <Reveal
            key={`${item.org}-${item.role}`}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/45 p-6 md:p-7"
            amount={0.15}
            duration={0.4}
            delay={index * 0.07}
          >
            <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-cyan-300 via-sky-300 to-emerald-300" />
            <div className="grid gap-4 md:grid-cols-[0.85fr_1.15fr] md:gap-8">
              <div>
                <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                  <Briefcase className="h-3.5 w-3.5 text-cyan-300" />
                  {item.period}
                </div>
                <div className="mt-4 flex items-center gap-3">
                  {item.logo ? (
                    <Image
                      src={item.logo}
                      alt={`${item.org} logo`}
                      width={40}
                      height={40}
                      sizes="40px"
                      className="h-10 w-10 rounded-lg border border-white/15 bg-white object-contain p-1.5"
                    />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-cyan-300/10 font-mono text-xs font-semibold text-cyan-100">
                      {item.logoFallback}
                    </div>
                  )}
                  <p className="text-sm text-cyan-200">{item.org}</p>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-white">{item.role}</h3>
              </div>
              <div>
                <p className="text-sm leading-7 text-slate-300">{item.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
