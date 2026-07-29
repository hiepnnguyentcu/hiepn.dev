import { hostname, faviconUrl } from "@/lib/url";

export default function LinkChip({ href, label }: { href: string; label?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 rounded-sm border border-accent-2/25 bg-accent-2-soft px-2 py-1 font-mono text-xs text-accent-2 transition-colors hover:border-accent-2 hover:bg-accent-2 hover:text-background"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={faviconUrl(href)}
        alt=""
        width={14}
        height={14}
        className="shrink-0 rounded-[2px]"
      />
      {label ?? hostname(href)}
      <span aria-hidden>↗</span>
    </a>
  );
}
