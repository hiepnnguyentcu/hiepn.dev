export default function IconLink({
  href,
  label,
  icon,
  iconSize = 22,
  bgClassName = "bg-surface",
}: {
  href: string;
  label: string;
  icon: string;
  iconSize?: number;
  bgClassName?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-sm border border-border ${bgClassName} transition-colors hover:border-accent-2`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={icon} alt="" width={iconSize} height={iconSize} className="rounded-[2px]" />
    </a>
  );
}
