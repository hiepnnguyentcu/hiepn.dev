import { ReactNode } from "react";

export default function Section({
  num,
  title,
  command,
  children,
}: {
  num?: string;
  title?: string;
  command?: string;
  children: ReactNode;
}) {
  return (
    <section className="py-14 first:pt-0 sm:py-16">
      {title && (
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 border-b border-border pb-4">
          <div className="flex items-baseline gap-3">
            {num && <span className="font-mono text-xs text-accent-2">{num}</span>}
            <h2 className="font-serif text-2xl text-foreground sm:text-3xl">{title}</h2>
          </div>
          {command && (
            <span className="font-mono text-xs text-muted">$ {command}</span>
          )}
        </div>
      )}
      <div className={title ? "mt-8" : undefined}>{children}</div>
    </section>
  );
}
