"use client";

import Link from "next/link";
import { imgAttrs } from "../wix/media";
import type { ProductSummary } from "../wix/storefront/types";
import QuickAdd from "./storefront/QuickAdd";

/**
 * Seamless, borderless product card — clean studio photography with soft rounded edges
 * and refined typography floating directly on the section surface.
 */
export default function ProductCard({ product: p }: { product: ProductSummary }) {
  const hasImage = Boolean(p.imageUrl);
  const hasHover = Boolean(p.hoverImageUrl && p.hoverImageUrl !== p.imageUrl);

  return (
    <div className="group relative flex flex-col transition-transform duration-300 hover:-translate-y-0.5">
      <Link
        href={`/products/${encodeURIComponent(p.slug)}`}
        className="flex min-w-0 flex-1 flex-col"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#efe7da]/75">
          {hasImage ? (
            <>
              <img
                {...imgAttrs(p.imageUrl, "(min-width: 1024px) 24vw, (min-width: 640px) 33vw, 50vw")}
                alt={p.name}
                className={`h-full w-full object-cover transition-all duration-700 ${
                  hasHover ? "group-hover:scale-105 group-hover:opacity-0" : "group-hover:scale-105"
                }`}
              />
              {hasHover && (
                <img
                  {...imgAttrs(p.hoverImageUrl, "(min-width: 1024px) 24vw, (min-width: 640px) 33vw, 50vw")}
                  alt={`${p.name} alternate view`}
                  className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
                />
              )}
            </>
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#efe7da] text-xs tracking-widest text-muted-foreground uppercase">
              Niara Jewels
            </div>
          )}

          {p.ribbons.length > 0 && (
            <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
              {p.ribbons.map((ribbon) => (
                <span
                  key={ribbon}
                  className="rounded-full bg-[#16362c]/88 px-2.5 py-0.5 text-[9.5px] font-semibold tracking-[0.14em] text-[#fbf7f0] uppercase backdrop-blur-xs"
                >
                  {ribbon}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="mt-3.5 flex min-w-0 flex-1 flex-col gap-1 px-0.5">
          <h3 className="min-w-0 break-words font-display text-[1.15rem] leading-snug font-medium text-foreground transition-colors group-hover:text-[var(--color-gold)]">
            {p.name}
          </h3>

          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-sm tabular-nums">
            {p.fromPrice ? (
              <span className="font-semibold text-foreground">From {p.price}</span>
            ) : p.price !== p.maxPrice ? (
              <span className="font-semibold text-foreground">
                {p.price} – {p.maxPrice}
              </span>
            ) : (
              <>
                <span className="font-semibold text-foreground">{p.price}</span>
                {p.compareAtPrice && (
                  <span className="text-xs text-muted-foreground">
                    was <span className="line-through">{p.compareAtPrice}</span>
                  </span>
                )}
              </>
            )}
            {p.pricePerUnit && (
              <span className="text-xs text-muted-foreground">{p.pricePerUnit}</span>
            )}
          </div>

          {p.discountNames.length > 0 && (
            <p className="text-xs font-medium text-[var(--color-gold)]">
              {p.discountNames.join(" · ")}
            </p>
          )}

          <div className="mt-0.5 min-h-[18px]">
            {p.swatches.length > 0 ? (
              <div className="flex items-center gap-1.5" aria-label="Available finishes">
                {p.swatches.map((hex) => (
                  <span
                    key={hex}
                    className="h-3 w-3 rounded-full ring-1 ring-foreground/20 ring-offset-1 ring-offset-transparent"
                    style={{ backgroundColor: hex }}
                  />
                ))}
                {p.optionsSummary && (
                  <span className="ml-1 text-[11px] text-muted-foreground">
                    {p.optionsSummary.replace(/\bfinishs\b/gi, "finishes")}
                  </span>
                )}
              </div>
            ) : p.optionsSummary ? (
              <p className="text-[11px] text-muted-foreground">
                {p.optionsSummary.replace(/\bfinishs\b/gi, "finishes")}
              </p>
            ) : null}
          </div>
        </div>
      </Link>

      <QuickAdd product={p} />
    </div>
  );
}
