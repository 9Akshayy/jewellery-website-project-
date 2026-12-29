"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import ProductCard from "../components/ProductCard";
import type { ProductSummary } from "../wix/storefront/types";

export default function SearchPageClient() {
  const params = useSearchParams();
  const router = useRouter();
  const initialQuery = params.get("q") ?? "";

  const [input, setInput] = useState(initialQuery);
  const [products, setProducts] = useState<ProductSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setInput(initialQuery);
    let active = true;
    setLoading(true);
    setError(null);

    fetch(`/api/search?q=${encodeURIComponent(initialQuery.trim())}&limit=48`)
      .then(async (res) => {
        const data = (await res.json()) as { products?: ProductSummary[]; error?: string };
        if (!res.ok) throw new Error(data.error || "Unable to search products.");
        if (active) setProducts(Array.isArray(data.products) ? data.products : []);
      })
      .catch((e) => {
        if (active) setError(e instanceof Error ? e.message : "Search failed.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [initialQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = input.trim();
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 lg:py-14">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow">925 Sterling Silver Search</p>
        <h1 className="mt-1 font-display text-4xl font-medium text-foreground sm:text-5xl">
          Search Silver Jewellery
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Works seamlessly in UPPERCASE, lowercase, or MixedCase — try &ldquo;HOOPS&rdquo;,
          &ldquo;ring&rdquo;, &ldquo;Bracelet&rdquo;, or &ldquo;PEARL&rdquo;.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex gap-2">
          <input
            type="search"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search silver rings, hoops, chains, bracelets…"
            aria-label="Search products"
            className="min-w-0 flex-1 rounded-full border border-border bg-background px-5 py-3 text-sm text-foreground focus:border-[var(--color-gold)] focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-full bg-primary px-7 py-3 text-xs font-bold tracking-[0.14em] text-primary-foreground uppercase hover:opacity-90"
          >
            Search
          </button>
        </form>
      </div>

      <div className="mt-10">
        {loading ? (
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-[4/5] animate-pulse rounded-2xl bg-secondary" />
            ))}
          </div>
        ) : error ? (
          <p className="py-12 text-center text-sm text-destructive">{error}</p>
        ) : products.length === 0 ? (
          <div className="rounded-3xl bg-secondary/60 p-12 text-center">
            <p className="font-display text-2xl text-foreground">
              No silver pieces matched &ldquo;{initialQuery}&rdquo;
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Try searching a broader word such as &ldquo;ring&rdquo;, &ldquo;chain&rdquo;,
              &ldquo;pearl&rdquo;, or &ldquo;bracelet&rdquo;.
            </p>
          </div>
        ) : (
          <>
            <p className="mb-5 text-xs font-medium tracking-[0.12em] text-muted-foreground uppercase">
              {initialQuery.trim()
                ? `Showing results for "${initialQuery.trim()}"`
                : "All 925 Sterling Silver Jewellery"}
            </p>
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-7">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
