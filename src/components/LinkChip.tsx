function hostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function LinkChip({ href, label }: { href: string; label?: string }) {
  const domain = hostname(href);

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 rounded-sm border border-accent-2/25 bg-accent-2-soft px-2 py-1 font-mono text-xs text-accent-2 transition-colors hover:border-accent-2 hover:bg-accent-2 hover:text-background"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://www.google.com/s2/favicons?domain=${domain}&sz=32`}
        alt=""
        width={14}
        height={14}
        className="shrink-0 rounded-[2px]"
      />
      {label ?? domain}
      <span aria-hidden>↗</span>
    </a>
  );
}
