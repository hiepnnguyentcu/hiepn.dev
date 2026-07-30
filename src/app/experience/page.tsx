import type { Metadata } from "next";
import Section from "@/components/Section";
import LinkChip from "@/components/LinkChip";
import { experience } from "@/lib/resume";
import { slugify } from "@/lib/slug";

export const metadata: Metadata = {
  title: "Experience — Hiep Nguyen",
};

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
      <Section num="00" title="Work history" command="git log --author=hiep --oneline">
        <div className="space-y-14">
          {experience.map((entry) => (
            <div key={entry.org} id={slugify(entry.org)} className="scroll-mt-24">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 className="font-serif text-2xl text-foreground">
                  {entry.org}
                  {entry.orgNote && (
                    <span className="ml-2 font-mono text-sm font-normal text-muted">
                      — {entry.orgNote}
                    </span>
                  )}
                </h2>
                <span className="font-mono text-xs text-muted">{entry.location}</span>
              </div>

              {entry.links && entry.links.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {entry.links.map((link, li) => (
                    <LinkChip key={li} href={link.href} label={link.label} />
                  ))}
                </div>
              )}

              <div className="mt-6 space-y-10">
                {entry.roles.map((role) => (
                  <div
                    key={role.title}
                    className="grid grid-cols-1 gap-2 border-t border-border pt-6 sm:grid-cols-[100px_1fr]"
                  >
                    <p className="font-mono text-xs text-muted">{role.years}</p>
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h3 className="text-sm font-medium text-foreground">{role.title}</h3>
                        <span className="shrink-0 font-mono text-xs text-muted">{role.date}</span>
                      </div>
                      <p className="mt-1 font-mono text-xs uppercase tracking-widest text-accent-2">
                        {role.category}
                      </p>
                      <ul className="mt-4 list-disc space-y-2.5 pl-4 marker:text-border">
                        {role.bullets.map((bullet, i) => (
                          <li key={i} className="text-sm leading-relaxed text-foreground/70">
                            {bullet}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
                        {role.tags.map((tag) => (
                          <span key={tag} className="font-mono text-xs text-muted">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
