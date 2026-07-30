import Image from "next/image";
import Link from "next/link";
import Section from "@/components/Section";
import IconLink from "@/components/IconLink";
import { personal, experience, projects } from "@/lib/resume";
import { slugify } from "@/lib/slug";

const contactLinks = [
  { label: personal.email, href: `mailto:${personal.email}` },
  { label: personal.phone, href: `tel:${personal.phone.replace(/[^\d+]/g, "")}` },
];

const profileLinks = [
  { label: "LinkedIn", href: personal.linkedin, icon: "/icons/linkedin.png" },
  {
    label: "GitHub",
    href: personal.github,
    icon: "/icons/github.svg",
    iconSize: 20,
    bgClassName: "bg-[#1b1f23]",
  },
  { label: "LeetCode", href: personal.leetcode, icon: "/icons/leetcode.svg" },
];

const highlights = [
  {
    org: experience[0].org,
    role: experience[0].roles[0].title.split("|")[0].trim(),
    years: experience[0].roles[0].years,
    text: "Fine-tuned a GRPO solver that raised KernelBench fast@1 success from 14% to 58%, generating CUDA/Triton kernels 2.4x faster than optimized PyTorch baselines.",
    tags: experience[0].roles[0].tags,
  },
  {
    org: experience[2].org,
    role: experience[2].roles[0].title.split("|")[0].trim(),
    years: experience[2].roles[0].years,
    text: "Architected a Kafka-driven caching and invalidation layer handling 2M+ daily requests, cutting P95 latency 65% — work recognized with the CBRE CDTO Excellence Award.",
    tags: experience[2].roles[0].tags,
  },
];

const featuredProject = projects[0];

export default function Home() {
  return (
    <div className="mx-auto max-w-4xl px-6">
      <section className="py-16 sm:py-20">
        <div className="grid gap-10 sm:grid-cols-[1fr_220px] sm:items-start">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              hiep@hiepndev.pro:~$ whoami
            </p>
            <h1 className="mt-4 font-serif text-5xl leading-[1.05] tracking-tight text-foreground sm:text-6xl">
              {personal.name}
            </h1>

            <p className="mt-4 font-mono text-sm font-medium text-accent">
              {"// "}
              {personal.meta[0].value.toUpperCase()} · DISTRIBUTED SYSTEMS · ML
            </p>

            <p className="mt-6 max-w-xl font-serif text-xl leading-relaxed text-foreground/80">
              Software engineer who builds <em className="text-accent-2">distributed systems</em>{" "}
              and <em className="text-accent-2">ML infrastructure</em> — and still owns every line
              that ships.
            </p>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-muted underline decoration-border underline-offset-4 transition-colors hover:text-accent-2 hover:decoration-accent-2"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="mt-3 flex gap-2">
              {profileLinks.map((link) => (
                <IconLink
                  key={link.label}
                  href={link.href}
                  label={link.label}
                  icon={link.icon}
                  iconSize={link.iconSize}
                  bgClassName={link.bgClassName}
                />
              ))}
            </div>

            <div className="mt-10 flex gap-4">
              <Link
                href="/experience"
                className="rounded-sm bg-accent px-5 py-2.5 font-mono text-sm text-background transition-opacity hover:opacity-85"
              >
                View experience
              </Link>
              <Link
                href="/projects"
                className="rounded-sm border border-border px-5 py-2.5 font-mono text-sm text-foreground transition-colors hover:border-accent-2 hover:text-accent-2"
              >
                View projects
              </Link>
              <Link
                href="/resume"
                className="rounded-sm border border-border px-5 py-2.5 font-mono text-sm text-foreground transition-colors hover:border-accent-2 hover:text-accent-2"
              >
                Resume
              </Link>
            </div>
          </div>

          <div className="w-44 border border-border bg-surface p-2 justify-self-start sm:w-full">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src="/profile.jpg"
                alt="Hiep Nguyen"
                fill
                priority
                sizes="220px"
                className="object-cover object-top"
              />
            </div>
            <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-muted">
              <span>hiep.jpg</span>
              <span>fig · 01</span>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-6 border-y border-border py-6 sm:grid-cols-4">
          {personal.meta.map((item) => (
            <div key={item.label}>
              <p className="font-mono text-xs uppercase tracking-widest text-muted">
                {item.label}
              </p>
              <p className="mt-1.5 text-sm font-medium text-foreground">{item.value}</p>
            </div>
          ))}
        </div>
      </section>

      <Section num="01" title="Currently" command="cat status.log">
        <div className="rounded-sm border border-border bg-surface p-6">
          <p className="font-mono text-xs text-accent-2">
            {"// "}
            {personal.now.date}
          </p>
          <p className="mt-3 max-w-xl font-serif text-lg leading-relaxed text-foreground">
            {personal.now.text}
          </p>
        </div>
      </Section>

      <Section num="02" title="Selected work" command="git log --author=hiep --oneline">
        <div className="space-y-8">
          {highlights.map((item) => (
            <Link
              key={item.org}
              href={`/experience#${slugify(item.org)}`}
              className="group grid grid-cols-1 gap-2 border-b border-border pb-8 transition-colors last:border-0 last:pb-0 hover:border-accent-2 sm:grid-cols-[100px_1fr]"
            >
              <p className="font-mono text-xs text-muted">{item.years}</p>
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-muted">
                  {item.role}
                </p>
                <p className="mt-1 font-serif text-2xl text-foreground transition-colors group-hover:text-accent-2">
                  {item.org} <span aria-hidden>↗</span>
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-foreground/70">
                  {item.text}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
                  {item.tags.map((tag) => (
                    <span key={tag} className="font-mono text-xs text-muted">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
        <Link
          href="/experience"
          className="mt-8 inline-block font-mono text-sm text-accent-2 underline underline-offset-4"
        >
          See full history →
        </Link>
      </Section>

      <Section num="03" title="Featured project" command="cat projects/jarvis.md">
        <Link href={`/projects#${slugify(featuredProject.name)}`} className="group block">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="font-serif text-2xl text-foreground transition-colors group-hover:text-accent-2">
              {featuredProject.name} <span aria-hidden>↗</span>
            </h3>
            <span className="shrink-0 font-mono text-xs text-muted">{featuredProject.date}</span>
          </div>
          <p className="mt-1 text-sm text-muted">{featuredProject.tagline}</p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-foreground/70">
            {featuredProject.bullets[0]}
          </p>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
            {featuredProject.tags.map((tag) => (
              <span key={tag} className="font-mono text-xs text-muted">
                {tag}
              </span>
            ))}
          </div>
        </Link>
        <Link
          href="/projects"
          className="mt-6 inline-block font-mono text-sm text-accent-2 underline underline-offset-4"
        >
          See all projects →
        </Link>
      </Section>
    </div>
  );
}
