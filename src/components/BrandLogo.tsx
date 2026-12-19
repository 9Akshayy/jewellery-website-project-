import Link from "next/link";

export default function BrandLogo({
  href = "/",
  compact = false,
  showTagline = false,
}: {
  href?: string;
  compact?: boolean;
  showTagline?: boolean;
}) {
  const content = (
    <span className="inline-flex shrink-0 items-center gap-3 text-foreground">
      <img
        src="/niara-logo.jpg"
        alt="Niara Jewels logo"
        className={`shrink-0 rounded-full border border-border object-cover shadow-xs ${
          compact ? "h-10 w-10" : "h-11 w-11 sm:h-12 sm:w-12"
        }`}
      />
      <span className="flex flex-col leading-none whitespace-nowrap">
        <span
          className={`font-display font-medium tracking-[0.18em] uppercase ${
            compact ? "text-lg" : "text-xl xl:text-[1.4rem]"
          }`}
        >
          Niara Jewels
        </span>
        {showTagline ? (
          <span className="mt-1 text-[10px] font-medium tracking-[0.14em] text-muted-foreground italic">
            Grace Reimagined
          </span>
        ) : (
          <span className="mt-1 text-[9px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
            Grace Reimagined
          </span>
        )}
      </span>
    </span>
  );

  if (!href) return content;
  return <Link href={href}>{content}</Link>;
}
