import { personal } from "@/lib/resume";

const links = [
  { label: personal.email, href: `mailto:${personal.email}` },
  { label: personal.linkedinLabel, href: personal.linkedin },
  { label: personal.githubLabel, href: personal.github },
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

        <div className="mt-8 flex flex-col gap-3 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {personal.name} · {personal.siteLabel}
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                className="transition-colors hover:text-accent-2"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
