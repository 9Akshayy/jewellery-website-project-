"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useCart } from "../../hooks/storefront/useCart";
import { imgAttrs } from "../../wix/media";
import { fetchProductBySlug } from "../../wix/storefront/catalog";
import type { ProductDetail, ProductSummary } from "../../wix/storefront/types";
import QuickAdd from "./QuickAdd";
import QuickViewModal from "./QuickViewModal";

function parseInrAmount(priceStr: string): number {
  const num = Number(priceStr.replace(/[^0-9.]/g, ""));
  return Number.isFinite(num) ? num : 0;
}

function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function ProductRecommendations({
  currentProduct,
  frequentlyBoughtWith,
  youMayAlsoLike,
}: {
  currentProduct: ProductDetail;
  frequentlyBoughtWith: ProductSummary[];
  youMayAlsoLike: ProductSummary[];
}) {
  const { addToCart } = useCart();

  // Current piece + companion pieces for Frequently Bought Together
  const bundleItems = useMemo<ProductSummary[]>(
    () => [currentProduct, ...frequentlyBoughtWith.slice(0, 2)],
    [currentProduct, frequentlyBoughtWith]
  );

  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    bundleItems.map((item) => item.id)
  );
  const [bundleAdding, setBundleAdding] = useState(false);
  const [bundleStatus, setBundleStatus] = useState<string | null>(null);
  const [quickViewItem, setQuickViewItem] = useState<ProductSummary | null>(null);

  const toggleBundleItem = (id: string) => {
    setBundleStatus(null);
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedItems = bundleItems.filter((item) => selectedIds.includes(item.id));
  const bundleTotal = selectedItems.reduce(
    (sum, item) => sum + parseInrAmount(item.price),
    0
  );

  const handleAddBundle = async () => {
    if (!selectedItems.length) return;
    setBundleAdding(true);
    setBundleStatus(null);
    let addedCount = 0;

    try {
      for (const item of selectedItems) {
        let variantId: string | null = item.minPriceVariantId;
        if (!variantId && item.id === currentProduct.id) {
          variantId =
            currentProduct.variants.find((v) => v.inStock || v.preorderEnabled)?.variantId ??
            currentProduct.variants[0]?.variantId ??
            null;
        }
        if (!variantId) {
          const detail = await fetchProductBySlug(item.slug).catch(() => null);
          variantId =
            detail?.variants.find((v) => v.inStock || v.preorderEnabled)?.variantId ??
            detail?.variants[0]?.variantId ??
            null;
        }
        await addToCart(item.id, variantId, 1);
        addedCount += 1;
      }
      setBundleStatus(`✓ Added ${addedCount} ${addedCount === 1 ? "piece" : "pieces"} to your bag.`);
    } catch (e) {
      setBundleStatus(
        e instanceof Error
          ? e.message
          : "Some items require option selection on their product page."
      );
    } finally {
      setBundleAdding(false);
    }
  };

  return (
    <>
      {/* 1. Frequently Bought Together */}
      {bundleItems.length > 1 && (
        <section className="mx-auto max-w-[1440px] border-t border-border px-4 py-12 sm:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Curated Styling Pairing</p>
              <h2 className="mt-1 font-display text-3xl font-medium text-foreground sm:text-4xl">
                Frequently Bought Together
              </h2>
            </div>
            <p className="text-xs text-muted-foreground">
              Select complementary pieces to layer effortlessly
            </p>
          </div>

          <div className="grid items-center gap-6 border border-border/80 bg-secondary/40 p-5 sm:p-6 lg:grid-cols-12">
            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
              {bundleItems.map((item, idx) => {
                const checked = selectedIds.includes(item.id);
                return (
                  <div
                    key={item.id}
                    className={`relative flex flex-col border bg-background p-3 transition-colors ${
                      checked ? "border-primary" : "border-border/80 opacity-65"
                    }`}
                  >
                    <label className="mb-2.5 flex cursor-pointer items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-2 font-semibold text-foreground">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleBundleItem(item.id)}
                          className="h-4 w-4 accent-[var(--color-gold)]"
                        />
                        {idx === 0 ? "This Piece" : "Pair With"}
                      </span>
                      <span className="font-semibold text-foreground tabular-nums">{item.price}</span>
                    </label>

                    <Link
                      href={`/products/${encodeURIComponent(item.slug)}`}
                      className="group block aspect-square overflow-hidden bg-secondary"
                    >
                      {item.imageUrl ? (
                        <img
                          {...imgAttrs(item.imageUrl, "260px")}
                          alt={item.name}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                          Niara Jewels
                        </div>
                      )}
                    </Link>

                    <Link
                      href={`/products/${encodeURIComponent(item.slug)}`}
                      className="mt-2.5 line-clamp-2 font-display text-base leading-snug font-medium text-foreground hover:text-[var(--color-gold)]"
                    >
                      {item.name}
                    </Link>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col justify-between space-y-4 border-t border-border pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
              <div className="space-y-1.5">
                <p className="eyebrow">Selected Set ({selectedItems.length} {selectedItems.length === 1 ? "piece" : "pieces"})</p>
                <p className="font-display text-3xl font-medium text-foreground tabular-nums">
                  {formatInr(bundleTotal)}
                </p>
                <p className="text-xs text-muted-foreground">
                  Includes complimentary anti-tarnish slate-blue velvet keepsake boxes &amp; free insured delivery.
                </p>
              </div>

              <button
                type="button"
                disabled={selectedItems.length === 0 || bundleAdding}
                onClick={handleAddBundle}
                className="w-full rounded-control bg-primary px-6 py-3 text-xs font-semibold tracking-[0.14em] text-primary-foreground uppercase transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {bundleAdding
                  ? "Adding Selected Pieces…"
                  : `Add Selected to Cart (${selectedItems.length})`}
              </button>

              {bundleStatus && (
                <p className="text-xs font-medium text-foreground">{bundleStatus}</p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 2. You May Also Like */}
      {youMayAlsoLike.length > 0 && (
        <section className="mx-auto max-w-[1440px] border-t border-border px-4 py-12 sm:px-8 lg:py-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
            <div>
              <p className="eyebrow">Handpicked Recommendations</p>
              <h2 className="mt-1 font-display text-3xl font-medium text-foreground sm:text-4xl">
                You May Also Like
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs font-semibold tracking-[0.16em] text-foreground uppercase underline-offset-4 hover:text-[var(--color-gold)] hover:underline"
            >
              Browse Full Collection →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {youMayAlsoLike.map((item) => (
              <div
                key={item.id}
                className="group relative flex flex-col border border-border/75 bg-background p-3 transition-all duration-300 hover:border-[var(--color-gold)]/60 hover:shadow-[0_14px_34px_-22px_rgba(23,20,18,0.28)]"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-secondary">
                  <Link
                    href={`/products/${encodeURIComponent(item.slug)}`}
                    className="block h-full w-full"
                  >
                    {item.imageUrl ? (
                      <img
                        {...imgAttrs(item.imageUrl, "(min-width: 1024px) 24vw, 50vw")}
                        alt={item.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xs uppercase text-muted-foreground">
                        Niara Jewels
                      </div>
                    )}
                  </Link>

                  <button
                    type="button"
                    onClick={() => setQuickViewItem(item)}
                    className="absolute right-2.5 bottom-2.5 rounded-full border border-border/80 bg-background/95 px-3 py-1 text-[10px] font-semibold tracking-[0.12em] text-foreground uppercase shadow-xs backdrop-blur-xs transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    Quick View
                  </button>
                </div>

                <Link
                  href={`/products/${encodeURIComponent(item.slug)}`}
                  className="mt-3.5 flex flex-1 flex-col gap-1"
                >
                  <h3 className="font-display text-lg leading-snug font-medium text-foreground group-hover:text-[var(--color-gold)]">
                    {item.name}
                  </h3>
                  <p className="text-sm font-medium text-foreground tabular-nums">{item.price}</p>
                </Link>

                <QuickAdd product={item} />
              </div>
            ))}
          </div>
        </section>
      )}

      <QuickViewModal product={quickViewItem} onClose={() => setQuickViewItem(null)} />
    </>
  );
}
