import Link from "next/link";
import type { SubcategoryCardSpec } from "../lib/curated-collections";

interface SubcategoryGridProps {
  items: SubcategoryCardSpec[];
  eyebrowPrefix?: string;
  activeSlug?: string;
  variant?: "showcase" | "compact";
  shape?: "arch" | "rounded" | "mixed";
}

/**
 * Borderless editorial subcategory grid with graceful arch / pill / rounded imagery
 * (replaces repetitive square boxes for a softer luxury jewellery aesthetic).
 */
export default function SubcategoryGrid({
  items,
  eyebrowPrefix = "",
  activeSlug,
  variant = "showcase",
  shape = "mixed",
}: SubcategoryGridProps) {
  const colsClass =
    items.length >= 5
      ? "grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5"
      : items.length === 3
        ? "grid grid-cols-1 gap-6 sm:grid-cols-3"
        : "grid grid-cols-2 gap-5 lg:grid-cols-4";

  const getShapeClass = (idx: number) => {
    if (shape === "arch") return "rounded-t-full rounded-b-2xl aspect-[4/5]";
    if (shape === "rounded") return "rounded-[1.75rem] aspect-[5/4]";
    // Mixed organic rhythm: alternates arch and soft-rounded silhouettes
    return idx % 2 === 0
      ? "rounded-t-full rounded-b-2xl aspect-[4/5]"
      : "rounded-[2.25rem] aspect-[4/5]";
  };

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
              className={`group relative flex items-center gap-3 rounded-full p-2 pr-4 transition-colors ${
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/75 text-foreground hover:bg-[var(--color-emerald-soft)]"
              }`}
            >
              <img
                src={sub.imageUrl}
                alt={`${eyebrowPrefix}${sub.name}`}
                className="h-12 w-12 shrink-0 rounded-full object-cover"
              />
              <div className="min-w-0 flex-1">
                <p
                  className={`truncate font-display text-base leading-snug font-medium ${
                    isActive ? "text-primary-foreground" : "text-foreground group-hover:text-[var(--color-gold)]"
                  }`}
                >
                  {sub.name}
                  {sub.comingSoon && (
                    <span className="ml-1.5 inline-block rounded-full bg-[#0e1b2b]/88 px-2 py-0.5 align-middle font-sans text-[8.5px] font-semibold tracking-[0.12em] text-[#e6edf5] uppercase">
                      Soon
                    </span>
                  )}
                </p>
                <p
                  className={`truncate text-[10.5px] ${
                    isActive ? "text-primary-foreground/80" : "text-muted-foreground"
                  }`}
                >
                  {sub.subtitle}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    );
  }

  return (
    <div className={colsClass}>
      {items.map((sub, idx) => (
        <Link
          key={sub.name}
          href={sub.href}
          className={`group relative flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-1 ${
            items.length === 5 && idx === 4
              ? "col-span-2 mx-auto w-[calc(50%-0.625rem)] sm:col-span-1 sm:mx-0 sm:w-auto"
              : ""
          }`}
        >
          <div className={`relative w-full overflow-hidden bg-secondary/70 ${getShapeClass(idx)}`}>
            <img
              src={sub.imageUrl}
              alt={`${eyebrowPrefix}${sub.name}`}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            {sub.comingSoon && (
              <span className="absolute bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-[#0e1b2b]/88 px-3 py-1 text-[9.5px] font-semibold tracking-[0.14em] text-[#e6edf5] uppercase shadow-sm backdrop-blur-xs">
                Coming Soon
              </span>
            )}
          </div>
          <h3 className="mt-3.5 font-display text-lg leading-snug font-medium text-foreground transition-colors group-hover:text-[var(--color-gold)] sm:text-xl">
            {sub.name}
          </h3>
          <p className="mt-0.5 max-w-[22ch] text-xs leading-relaxed text-muted-foreground">
            {sub.subtitle}
          </p>
        </Link>
      ))}
    </div>
  );
}
