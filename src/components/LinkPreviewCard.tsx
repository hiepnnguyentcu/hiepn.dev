import { fetchLinkPreview } from "@/lib/linkPreview";

export default async function LinkPreviewCard({
  href,
  titleOverride,
  descriptionOverride,
}: {
  href: string;
  titleOverride?: string;
  descriptionOverride?: string;
}) {
  const meta = await fetchLinkPreview(href);
  const title = titleOverride ?? meta.title;
  const description = descriptionOverride ?? meta.description;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex overflow-hidden rounded-sm border border-border bg-surface transition-colors hover:border-accent-2"
    >
      {meta.image && (
        <div className="hidden w-32 shrink-0 bg-background sm:block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={meta.image}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>
      )}
      <div className="min-w-0 flex-1 px-4 py-3">
        <p className="truncate font-mono text-[11px] uppercase tracking-widest text-muted">
          {meta.siteName}
        </p>
        <p className="mt-1 truncate text-sm font-medium text-foreground group-hover:text-accent-2">
          {title}
        </p>
        {description && (
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-foreground/60">
            {description}
          </p>
        )}
      </div>
    </a>
  );
}
