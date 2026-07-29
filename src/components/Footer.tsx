import { personal } from "@/lib/resume";
import IconLink from "@/components/IconLink";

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

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <div className="flex flex-col gap-6 rounded-sm border border-border p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <p className="max-w-md font-serif text-lg leading-snug text-foreground">
            <span className="text-accent">Building something serious?</span> Best inbox is
            email — I read everything.
          </p>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href={`mailto:${personal.email}`}
              className="rounded-sm bg-accent px-4 py-2 font-mono text-xs text-background transition-opacity hover:opacity-85"
            >
              Email me
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-sm border border-border px-4 py-2 font-mono text-xs text-foreground transition-colors hover:border-accent-2 hover:text-accent-2"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-muted">
            © {new Date().getFullYear()} {personal.name} · {personal.siteLabel}
          </p>
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${personal.email}`}
              className="font-mono text-xs text-muted transition-colors hover:text-accent-2"
            >
              {personal.email}
            </a>
            <div className="flex gap-2">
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
          </div>
        </div>
      </div>
    </footer>
  );
}
