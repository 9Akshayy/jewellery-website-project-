import { Suspense } from "react";
import { connection } from "next/server";
import type { Metadata } from "next";
import ShopView from "../../components/storefront/ShopView";
import { getFilteredCategories } from "../../lib/curated-collections";
import { isSilverProduct } from "../../lib/silver-utils";
import { fetchProducts } from "../../wix/storefront/catalog";
import type { Category, ProductSummary } from "../../wix/storefront/types";

export const metadata: Metadata = {
  title: "Shop All 925 Silver Jewellery",
  description:
    "Browse Niara Jewels pure 925 sterling silver jewellery — Shop for Her, Shop for Him, Earrings, Necklaces, Rings, Bracelets, Mini Mangalsutras, and Gifts Under ₹1,999.",
};

async function ShopLoader() {
  await connection();
  let products: ProductSummary[] = [];
  let categories: Category[] = [];
  try {
    [products, categories] = await Promise.all([
      fetchProducts({ limit: 48 }),
      getFilteredCategories(),
    ]);
    products = products.filter(isSilverProduct);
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
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-8 lg:py-8">
      <div className="mb-5 space-y-2">
        <p className="eyebrow">Niara Jewels Collection</p>
        <h1 className="font-display text-4xl font-medium text-foreground sm:text-5xl">
          All 925 Sterling Silver
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Explore sculpted pure 925 sterling silver designs across Shop for Her, Shop for
          Him, Earrings, Necklaces, Rings, Bracelets, Mini Mangalsutras, and Gifts Under
          ₹1,999.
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
