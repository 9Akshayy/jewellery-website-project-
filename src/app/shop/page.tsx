import { Suspense } from "react";
import type { Metadata } from "next";
import ShopView from "../../components/storefront/ShopView";
import { fetchCategories, fetchProducts } from "../../wix/storefront/catalog";
import type { Category, ProductSummary } from "../../wix/storefront/types";

export const metadata: Metadata = {
  title: "Shop All Jewelry",
  description:
    "Browse all 44 Niara Jewels designs — Earrings, Necklaces, Rings, Bracelets, Anklets, Lab-Grown Diamonds, Bestsellers, and Gifts Under ₹2,000.",
};

async function ShopLoader() {
  let products: ProductSummary[] = [];
  let categories: Category[] = [];
  try {
    [products, categories] = await Promise.all([
      fetchProducts({ limit: 24 }),
      fetchCategories(),
    ]);
  } catch {
    // Guarded: ShopView renders retry / empty state cleanly
  }
  return (
    <ShopView
      initialProducts={products.length ? products : undefined}
      initialCategories={categories.length ? categories : undefined}
    />
  );
}

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8">
      <div className="mb-8 space-y-2">
        <p className="eyebrow">Niara Jewels Collection</p>
        <h1 className="font-display text-4xl font-medium text-foreground sm:text-5xl">
          All Fine Jewelry
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Explore 44 sculptural 18k gold vermeil and IGI-certified lab-grown diamond designs.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-square animate-pulse bg-secondary" />
            ))}
          </div>
        }
      >
        <ShopLoader />
      </Suspense>
    </div>
  );
}
