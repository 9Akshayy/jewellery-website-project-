"use client";

import Link from "next/link";
import { imgAttrs } from "../wix/media";
import type { ProductSummary } from "../wix/storefront/types";
import QuickAdd from "./storefront/QuickAdd";

export default function ProductCard({ product: p }: { product: ProductSummary }) {
  const hasImage = Boolean(p.imageUrl);
  const hasHover = Boolean(p.hoverImageUrl && p.hoverImageUrl !== p.imageUrl);

  return (
    <div className="group relative flex flex-col border border-border/75 bg-background p-3 transition-all duration-300 hover:border-[var(--color-gold)]/55 hover:shadow-[0_14px_34px_-22px_rgba(23,20,18,0.28)]">
      <Link
        href={`/products/${encodeURIComponent(p.slug)}`}
        className="flex flex-1 flex-col min-w-0"
      >
        <div className="relative aspect-square w-full overflow-hidden bg-secondary">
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
            <div className="flex h-full w-full items-center justify-center bg-secondary text-xs tracking-widest text-muted-foreground uppercase">
              Niara Jewels
            </div>
          )}

          {p.ribbons.length > 0 && (
            <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-wrap gap-1.5">
              {p.ribbons.map((ribbon) => (
                <span
                  key={ribbon}
                  className="rounded-control bg-background/94 px-2 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-foreground uppercase shadow-xs backdrop-blur-xs"
                >
                  {ribbon}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="mt-3.5 flex flex-1 flex-col gap-1.5 min-w-0">
          <h3 className="min-w-0 break-words font-display text-[1.125rem] leading-snug font-medium text-foreground transition-colors group-hover:text-[var(--color-gold)]">
            {p.name}
          </h3>

          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-sm tabular-nums">
            {p.fromPrice ? (
              <span className="font-medium text-foreground">From {p.price}</span>
            ) : p.price !== p.maxPrice ? (
              <span className="font-medium text-foreground">
                {p.price} – {p.maxPrice}
              </span>
            ) : (
              <>
                <span className="font-medium text-foreground">{p.price}</span>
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

          <div className="mt-1 min-h-[20px]">
            {p.swatches.length > 0 ? (
              <div className="flex items-center gap-1.5" aria-label="Available finishes">
                {p.swatches.map((hex) => (
                  <span
                    key={hex}
                    className="h-3.5 w-3.5 rounded-full border border-foreground/20"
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
