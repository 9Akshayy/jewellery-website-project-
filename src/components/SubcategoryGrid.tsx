import Link from "next/link";
import type { SubcategoryCardSpec } from "../lib/curated-collections";

interface SubcategoryGridProps {
  items: SubcategoryCardSpec[];
  eyebrowPrefix?: string;
  activeSlug?: string;
  variant?: "showcase" | "compact";
}

/**
 * Reusable editorial card grid for HER (5 subcategories) and HIM (4 subcategories).
 * Highlights items marked with `comingSoon` using a champagne-gold badge.
 */
export default function SubcategoryGrid({
  items,
  eyebrowPrefix = "",
  activeSlug,
  variant = "showcase",
}: SubcategoryGridProps) {
  const colsClass =
    items.length >= 5
      ? "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
      : items.length === 3
        ? "grid grid-cols-1 gap-4 sm:grid-cols-3"
        : "grid grid-cols-2 gap-4 lg:grid-cols-4";

  if (variant === "compact") {
    const compactCols =
      items.length >= 5
        ? "mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        : items.length === 3
          ? "mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3"
          : "mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4";

    return (
      <div className={compactCols}>
        {items.map((sub) => {
          const isActive = activeSlug === sub.slug;
          return (
            <Link
              key={sub.name}
              href={sub.href}
              className={`group relative flex items-center gap-3 border p-2.5 transition-colors ${
                isActive
                  ? "border-primary bg-secondary"
                  : "border-border/80 bg-background hover:border-[var(--color-gold)]"
              }`}
            >
              <img
                src={sub.imageUrl}
                alt={`${eyebrowPrefix}${sub.name}`}
                className="h-14 w-14 shrink-0 object-cover brightness-105"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <p className="font-display text-base leading-snug font-medium text-foreground group-hover:text-[var(--color-gold)]">
                    {sub.name}
                  </p>
                  {sub.comingSoon && (
                    <span className="inline-flex items-center rounded-full border border-[var(--color-gold)]/50 bg-[var(--color-gold-soft)] px-2 py-0.5 text-[9px] font-semibold tracking-[0.12em] text-foreground uppercase">
                      Coming Soon
                    </span>
                  )}
                </div>
                <p className="mt-0.5 truncate text-[11px] text-muted-foreground">{sub.subtitle}</p>
              </div>
            </Link>
          );
        })}
      </div>
    );
  }

  return (
    <div className={colsClass}>
      {items.map((sub) => (
        <Link
          key={sub.name}
          href={sub.href}
          className="group relative flex flex-col overflow-hidden border border-border/85 bg-background p-3 transition-all duration-300 hover:border-[var(--color-gold)] hover:shadow-[0_14px_34px_-22px_rgba(23,20,18,0.22)]"
        >
          <div className="relative aspect-square w-full overflow-hidden bg-secondary">
            <img
              src={sub.imageUrl}
              alt={`${eyebrowPrefix}${sub.name}`}
              loading="lazy"
              className="h-full w-full object-cover brightness-105 transition-transform duration-700 group-hover:scale-105"
            />
            {sub.comingSoon && (
              <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-[var(--color-gold)]/70 bg-background/95 px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.14em] text-[var(--color-gold)] uppercase shadow-xs backdrop-blur-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-gold)]" aria-hidden="true" />
                Coming Soon
              </span>
            )}
          </div>
          <div className="mt-3 flex items-start justify-between gap-2">
            <h3 className="font-display text-lg leading-snug font-medium text-foreground group-hover:text-[var(--color-gold)] sm:text-xl">
              {sub.name}
            </h3>
            <span className="shrink-0 pt-0.5 text-[11px] font-medium text-muted-foreground group-hover:text-foreground">
              {sub.comingSoon ? "Preview →" : "Shop →"}
            </span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{sub.subtitle}</p>
        </Link>
      ))}
    </div>
  );
}
