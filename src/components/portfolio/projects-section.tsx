import { ExternalLink } from "lucide-react";
import { projects } from "../../data/portfolio";
import { Reveal } from "../motion/reveal";
import { SectionTitle, Tag } from "./ui";

export function ProjectsSection() {
  return (
    <section id="projects" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <SectionTitle
        eyebrow="Selected Projects"
        title="Projects shipped with architecture and operational thinking"
        description="These are not just demos. Each project reflects practical decisions around APIs, deployment, scaling behavior, and maintainability under real constraints."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {projects.map((project, index) => (
          <Reveal
            key={project.name}
            amount={0.15}
            duration={0.45}
            delay={index * 0.08}
          >
            <a
              href={project.link}
              target={project.link.startsWith("http") ? "_blank" : undefined}
              rel={project.link.startsWith("http") ? "noreferrer" : undefined}
              className="group relative block overflow-hidden rounded-3xl border border-white/10 bg-[#081224]/80 p-6 transition hover:-translate-y-1 hover:border-cyan-300/40"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.accent}`} />
              <div className="relative">
                <div className="mb-4 flex items-center justify-between">
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-200">
                    {project.period}
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-300 transition group-hover:text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white">{project.name}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-200">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
