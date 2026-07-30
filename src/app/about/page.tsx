import type { Metadata } from "next";
import Section from "@/components/Section";
import {
  education,
  awards,
  relevantCourses,
  certifications,
  skills,
} from "@/lib/resume";

export const metadata: Metadata = {
  title: "About — Hiep Nguyen",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
      <Section num="00" title="Education" command="cat education.json">
        <div className="space-y-6">
          {education.map((entry) => (
            <div
              key={entry.degree}
              className="grid grid-cols-1 gap-1 border-t border-border pt-5 sm:grid-cols-[100px_1fr]"
            >
              <p className="font-mono text-xs text-muted">{entry.date}</p>
              <div>
                <p className="font-serif text-xl text-foreground">{entry.school}</p>
                <p className="mt-1 text-sm text-foreground/70">{entry.degree}</p>
                <p className="text-sm text-muted">{entry.location}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent-2">Awards</p>
            <p className="mt-2 text-sm leading-relaxed text-foreground/80">{awards.join(" · ")}</p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent-2">
              Relevant courses
            </p>
            <p className="mt-2 text-sm leading-relaxed text-foreground/80">
              {relevantCourses.join(" · ")}
            </p>
          </div>
        </div>
      </Section>

      <Section num="01" title="Certifications" command="ls -1 ~/certs">
        <div className="flex flex-wrap gap-3">
          {certifications.map((cert) => (
            <a
              key={cert.name}
              href={cert.href}
              target="_blank"
              rel="noreferrer"
              className="group rounded-sm border border-accent-2/30 bg-accent-2-soft px-3 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-accent-2 hover:bg-accent-2 hover:text-background"
            >
              <span className="text-accent-2 group-hover:text-background">[CERT]</span>{" "}
              {cert.name} ↗
            </a>
          ))}
        </div>
      </Section>

      <Section num="02" title="Stack" command="cat skills.yaml">
        <div className="space-y-8">
          {skills.map((group) => (
            <div key={group.label}>
              <p className="font-mono text-xs uppercase tracking-widest text-accent-2">
                {group.label}
              </p>
              <div className="mt-3 grid grid-cols-1 border-t border-l border-border sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item) => (
                  <div
                    key={item}
                    className="flex items-center border-r border-b border-border px-3 py-2.5"
                  >
                    <span className="whitespace-nowrap font-mono text-sm text-foreground">
                      {item}
                    </span>
                    <span className="dotted-leader" aria-hidden />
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
