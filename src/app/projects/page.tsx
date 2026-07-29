import type { Metadata } from "next";
import Section from "@/components/Section";
import { projects } from "@/lib/resume";

export const metadata: Metadata = {
  title: "Projects — Hiep Nguyen",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
      <Section num="00" title="Selected projects" command="ls -lt ~/projects">
        <div className="space-y-12">
          {projects.map((project, i) => (
            <div
              key={project.name}
              className="grid grid-cols-1 gap-2 border-t border-border pt-8 sm:grid-cols-[100px_1fr]"
            >
              <p className="font-mono text-xs text-muted">
                No. {String(projects.length - i).padStart(2, "0")}
              </p>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h2 className="font-serif text-2xl text-foreground">{project.name}</h2>
                  <span className="shrink-0 font-mono text-xs text-muted">{project.date}</span>
                </div>
                <p className="mt-1 font-mono text-xs uppercase tracking-widest text-accent-2">
                  {project.tagline}
                </p>

                <ul className="mt-4 list-disc space-y-2.5 pl-4 marker:text-border">
                  {project.bullets.map((bullet, bi) => (
                    <li key={bi} className="text-sm leading-relaxed text-foreground/70">
                      {bullet}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-sm border border-border px-2 py-0.5 font-mono text-xs text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.link && (
                    <a
                      href={project.link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-xs text-accent-2 underline underline-offset-4"
                    >
                      {project.link.label} ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
