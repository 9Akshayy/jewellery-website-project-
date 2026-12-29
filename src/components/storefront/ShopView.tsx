"use client";

import Link from "next/link";
import { useShop } from "../../hooks/storefront/useShop";
import {
  EXTRA_NAV_CATEGORIES,
  isVisibleStoreCategory,
} from "../../lib/curated-collections";
import { isSilverProduct } from "../../lib/silver-utils";
import FilterPanel from "./FilterPanel";
import ProductCard from "../ProductCard";
import type { Category, ProductSummary } from "../../wix/storefront/types";

export default function ShopView(props: {
  initialProducts?: ProductSummary[];
  initialCategories?: Category[];
  initialCategoryId?: string | null;
  activeVirtualSlug?: string | null;
}) {
  const shop = useShop(
    props.activeVirtualSlug
      ? { initialProducts: props.initialProducts, initialCategories: props.initialCategories, pageSize: 100 }
      : {
          initialProducts: props.initialProducts,
          initialCategories: props.initialCategories,
          initialCategoryId: props.initialCategoryId,
          pageSize: 100,
        }
  );
  const {
    products,
    categories,
    activeCategoryId,
    loading,
    error,
    retry,
    hasActiveFilters,
    clearFilters,
    hasMore,
    loadMore,
    loadingMore,
  } = shop;

  const isVirtual = Boolean(props.activeVirtualSlug);
  const virtualProducts = (props.initialProducts ?? []).filter(isSilverProduct);
  const visibleProducts = products ? products.filter(isSilverProduct) : null;

  const visibleCategories = categories
    .filter((c) => isVisibleStoreCategory(c) && !/gifts-under-₹2000/i.test(c.slug))
    .sort((a, b) => (a.index ?? 0) - (b.index ?? 0) || a.name.localeCompare(b.name));

  const existingSlugs = new Set(visibleCategories.map((c) => c.slug.toLowerCase()));
  const extraTabs = EXTRA_NAV_CATEGORIES.filter((e) => !existingSlugs.has(e.slug));

  return (
    <div className="space-y-5">
      {(visibleCategories.length > 0 || extraTabs.length > 0) && (
        <nav aria-label="Jewelry categories" className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto border-b border-border pb-4 sm:flex-wrap">
          <Link
            href="/shop"
            className={`shrink-0 whitespace-nowrap rounded-control border px-3 py-1.5 text-[11px] font-medium tracking-[0.09em] uppercase transition-colors ${
              !activeCategoryId && !isVirtual
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-foreground hover:border-[var(--color-gold)]"
            }`}
          >
            All Designs
          </Link>
          {visibleCategories.map((c) => {
            const isActive = !isVirtual && activeCategoryId === c.id;
            return (
              <Link
                key={c.id}
                href={`/category/${encodeURIComponent(c.slug)}`}
                className={`shrink-0 whitespace-nowrap rounded-control border px-3 py-1.5 text-[11px] font-medium tracking-[0.09em] uppercase transition-colors ${
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-foreground hover:border-[var(--color-gold)]"
                }`}
              >
                {c.name}
              </Link>
            );
          })}
          {extraTabs.map((tab) => {
            const isActive = props.activeVirtualSlug === tab.slug;
            return (
              <Link
                key={tab.slug}
                href={`/category/${encodeURIComponent(tab.slug)}`}
                className={`shrink-0 whitespace-nowrap rounded-control border px-3 py-1.5 text-[11px] font-medium tracking-[0.09em] uppercase transition-colors ${
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-foreground hover:border-[var(--color-gold)]"
                }`}
              >
                {tab.name}
              </Link>
            );
          })}
        </nav>
      )}

      {isVirtual ? (
        virtualProducts.length === 0 ? (
          <div className="rounded-2xl bg-secondary/45 p-12 text-center">
            <p className="font-display text-2xl text-foreground">New 925 silver pieces arriving soon</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Only verified pure sterling silver designs are shown here. Check back soon as new pieces are added.
            </p>
            <Link
              href="/shop"
              className="mt-5 inline-block rounded-control bg-primary px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-primary-foreground uppercase hover:opacity-90"
            >
              Browse available silver
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {virtualProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )
      ) : visibleProducts !== null && visibleProducts.length === 0 && !hasActiveFilters && !error ? (
        <div className="rounded-2xl bg-secondary/45 px-6 py-10 text-center">
          <p className="font-display text-2xl text-foreground">New 925 silver pieces arriving soon</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Only verified pure sterling silver designs are displayed here. Reach us on WhatsApp or check back soon for upcoming launches.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[42px] items-center rounded-full bg-primary px-6 py-2 text-xs font-semibold tracking-[0.14em] text-primary-foreground uppercase hover:opacity-90"
            >
              Back to Home
            </Link>
            <a
              href="https://wa.me/918931061111?text=Hi%20Niara%20Jewels%2C%20please%20share%20your%20latest%20925%20sterling%20silver%20designs."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center rounded-full bg-[#25D366] px-6 py-2 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#1fb958]"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      ) : (
        <FilterPanel shop={shop} displayCount={visibleProducts?.length}>
          {error ? (
            <div className="border border-border bg-secondary/40 p-10 text-center">
              <p className="font-display text-2xl text-foreground">Unable to load designs right now</p>
              <p className="mt-2 text-sm text-destructive">{error}</p>
              <button
                type="button"
                onClick={retry}
                className="mt-5 rounded-control bg-primary px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-primary-foreground uppercase hover:opacity-90"
              >
                Try again
              </button>
            </div>
          ) : visibleProducts === null ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div key={idx} className="animate-pulse border border-border/60 bg-background p-3">
                  <div className="aspect-square w-full bg-secondary" />
                  <div className="mt-3.5 h-5 w-3/4 bg-secondary" />
                  <div className="mt-2 h-4 w-1/3 bg-secondary" />
                  <div className="mt-6 h-10 w-full bg-secondary" />
                </div>
              ))}
            </div>
          ) : visibleProducts.length === 0 ? (
            <div className="border border-border bg-secondary/40 p-12 text-center">
              {hasActiveFilters ? (
                <>
                  <p className="font-display text-2xl text-foreground">
                    No pieces match these filters
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Adjust your finish, price range, or availability selections to view more designs.
                  </p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-5 rounded-control bg-primary px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-primary-foreground uppercase hover:opacity-90"
                  >
                    Clear all filters
                  </button>
                </>
              ) : (
                <>
                  <p className="font-display text-2xl text-foreground">New 925 silver pieces arriving soon</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Only verified pure sterling silver designs are shown here. Explore our currently available silver pieces.
                  </p>
                  <Link
                    href="/shop"
                    className="mt-5 inline-block rounded-control bg-primary px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-primary-foreground uppercase hover:opacity-90"
                  >
                    Browse available silver
                  </Link>
                </>
              )}
            </div>
          ) : (
            <div className="space-y-10">
              <div
                aria-busy={loading}
                className={`grid grid-cols-2 gap-4 transition-opacity duration-200 sm:grid-cols-3 xl:grid-cols-4 ${
                  loading ? "opacity-55" : "opacity-100"
                }`}
              >
                {visibleProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {hasMore && (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    disabled={loadingMore}
                    onClick={loadMore}
                    className="rounded-control border border-primary px-8 py-3 text-xs font-semibold tracking-[0.16em] text-foreground uppercase transition-colors hover:bg-primary hover:text-primary-foreground disabled:opacity-50"
                  >
                    {loadingMore ? "Loading pieces..." : "Load more designs"}
                  </button>
                </div>
              )}
            </div>
          )}
        </FilterPanel>
      )}
    </div>
  );
}
