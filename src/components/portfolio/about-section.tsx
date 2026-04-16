import { Globe, GraduationCap, User } from "lucide-react";
import { Reveal } from "../motion/reveal";
import { SectionTitle } from "./ui";

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <SectionTitle
        eyebrow="About"
        title="A cross-discipline engineer who thinks in systems"
        description="I work at the intersection of software engineering, infrastructure, and AI. I care about architecture, deployment realities, observability, and shipping products that remain reliable after launch."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal className="rounded-3xl border border-white/10 bg-slate-900/50 p-7">
          <div className="flex items-center gap-3 text-white">
            <User className="h-5 w-5 text-cyan-300" />
            <h3 className="text-xl font-semibold">Profile Snapshot</h3>
          </div>
          <p className="mt-5 leading-8 text-slate-300">
            I am pursuing a Bachelor&apos;s degree in Information Technology at the University of
            Management and Technology, Ho Chi Minh City. My formal track is software engineering,
            while my hands-on specialization extends into Linux operations, networking, Dockerized
            delivery, and AI-enabled systems.
          </p>
          <p className="mt-4 leading-8 text-slate-300">
            I perform best in teams that need engineers comfortable with both code and operations:
            backend platforms, infra-aware products, and DevOps/SRE-adjacent environments where
            reliability and speed must coexist.
          </p>
        </Reveal>

        <div className="grid gap-6">
          <Reveal delay={0.08} className="rounded-3xl border border-white/10 bg-slate-900/50 p-6">
            <div className="flex items-center gap-3 text-white">
              <GraduationCap className="h-5 w-5 text-cyan-300" />
              <h3 className="text-lg font-semibold">Education</h3>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              <span className="font-semibold text-white">
                University of Management and Technology (UMT)
              </span>
              <br />
              Bachelor&apos;s in Information Technology
              <br />
              <span className="text-slate-400">Oct 2022 – Jul 2026</span>
            </p>
          </Reveal>

          <Reveal delay={0.12} className="rounded-3xl border border-white/10 bg-slate-900/50 p-6">
            <div className="flex items-center gap-3 text-white">
              <Globe className="h-5 w-5 text-cyan-300" />
              <h3 className="text-lg font-semibold">International Exposure</h3>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              <span className="font-semibold text-white">Universitas Negeri Jakarta</span>
              <br />
              Exchange Student • Jun 2025
              <br />
              2-week immersion program with 9 certified workshops on media, communication,
              business pitching, and big-data insights.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
