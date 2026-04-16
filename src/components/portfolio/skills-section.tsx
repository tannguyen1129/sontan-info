import { Award, BookOpen, Trophy } from "lucide-react";
import { awards, skillGroups } from "../../data/portfolio";
import { Reveal } from "../motion/reveal";
import { SectionTitle, Tag } from "./ui";

export function SkillsSection() {
  return (
    <section id="skills" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <SectionTitle
        eyebrow="Skills & Recognition"
        title="Technical stack, achievements, and leadership"
        description="My toolkit spans backend engineering, data systems, cloud-native workflows, and practical operations. I combine these with academic recognition and team leadership experience."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <Reveal
                key={group.title}
                className="rounded-3xl border border-white/10 bg-slate-900/50 p-6"
                amount={0.15}
                duration={0.45}
                delay={index * 0.05}
              >
                <div className="flex items-center gap-3 text-white">
                  <Icon className="h-5 w-5 text-cyan-300" />
                  <h3 className="text-lg font-semibold">{group.title}</h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Tag key={item}>{item}</Tag>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="grid gap-6">
          <Reveal amount={0.15} duration={0.45} className="rounded-3xl border border-white/10 bg-slate-900/50 p-6">
            <div className="flex items-center gap-3 text-white">
              <Trophy className="h-5 w-5 text-cyan-300" />
              <h3 className="text-lg font-semibold">Awards</h3>
            </div>
            <div className="mt-5 space-y-3 text-sm leading-7 text-slate-300">
              {awards.map((award) => (
                <div key={award} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  {award}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} amount={0.15} duration={0.45} className="rounded-3xl border border-white/10 bg-slate-900/50 p-6">
            <div className="flex items-center gap-3 text-white">
              <BookOpen className="h-5 w-5 text-cyan-300" />
              <h3 className="text-lg font-semibold">Publication</h3>
            </div>
            <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-7 text-slate-300">
              <div className="font-medium text-white">Building a Social Network with Django</div>
              <div className="text-slate-400">Proceedings of the 2024 UMT DECST Conference</div>
            </div>
          </Reveal>

          <Reveal delay={0.12} amount={0.15} duration={0.45} className="rounded-3xl border border-white/10 bg-slate-900/50 p-6">
            <div className="flex items-center gap-3 text-white">
              <Award className="h-5 w-5 text-cyan-300" />
              <h3 className="text-lg font-semibold">Leadership</h3>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              Deputy Organizing Committee for UMT IT Student Olympiad 2024–2025, with active
              participation in national IT competitions and student technology communities.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
