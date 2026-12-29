"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useProductDetail } from "../../hooks/storefront/useProductDetail";
import type { ProductSummary } from "../../wix/storefront/types";
import OptionPicker from "./OptionPicker";

export default function QuickViewModal({
  product,
  onClose,
}: {
  product: ProductSummary | null;
  onClose: () => void;
}) {
  const slug = product?.slug ?? null;
  const d = useProductDetail({ slug: slug ?? undefined });

  useEffect(() => {
    if (!slug) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [slug, onClose]);

  if (!product) return null;

  const p = d.product;
  const activeImg = d.imageUrl || p?.gallery?.[0] || p?.imageUrl || product.imageUrl || "";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={p ? `Quick view ${p.name}` : "Quick view"}
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-border bg-background p-5 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border pb-3">
          <p className="eyebrow">Quick View · Niara Jewels</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick view"
            className="rounded-control border border-border px-3 py-1 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            Close ✕
          </button>
        </div>

        <div className="mt-5 grid gap-6 md:grid-cols-12">
          <div className="aspect-square overflow-hidden border border-border bg-secondary md:col-span-6">
            {activeImg ? (
              <img
                src={activeImg}
                alt={p?.name ?? product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-xs uppercase text-muted-foreground">
                Niara Jewels
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between space-y-4 md:col-span-6">
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-medium text-foreground sm:text-3xl">
                {p?.name ?? product.name}
              </h2>
              <div className="flex items-baseline gap-2.5 tabular-nums">
                <span className="text-lg font-semibold text-foreground">
                  {d.price || product.price}
                </span>
                {(d.compareAtPrice || product.compareAtPrice) && (
                  <span className="text-xs text-muted-foreground line-through">
                    {d.compareAtPrice || product.compareAtPrice}
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                Hallmarked 925 Sterling Silver · Free-Fit Direct Purchase · Insured Shipping
              </p>
            </div>

            {p ? (
              <OptionPicker detail={d} showQuantity enableBuyNow onAdded={onClose} />
            ) : !d.notFound ? (
              <div className="space-y-3 py-2">
                <div className="h-9 w-full animate-pulse bg-secondary" />
                <div className="h-10 w-full animate-pulse bg-secondary" />
              </div>
            ) : null}

            <div className="border-t border-border pt-3">
              <Link
                href={`/products/${encodeURIComponent(product.slug)}`}
                onClick={onClose}
                className="text-xs font-semibold tracking-[0.12em] text-foreground uppercase underline underline-offset-4 hover:text-[var(--color-gold)]"
              >
                Open Full Details &amp; 360° View →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
