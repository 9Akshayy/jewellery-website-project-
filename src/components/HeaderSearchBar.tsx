"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { imgAttrs } from "../wix/media";
import type { ProductSummary } from "../wix/storefront/types";

/**
 * Instant case-insensitive product search bar (supports UPPERCASE, lowercase & MixedCase)
 * powered by `/api/search` with live suggestions and dedicated `/search?q=` view.
 */
export default function HeaderSearchBar({ mobile = false }: { mobile?: boolean }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ProductSummary[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    const timer = window.setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/search?q=${encodeURIComponent(trimmed)}&limit=6`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error("Search failed");
        const data = (await res.json()) as { products?: ProductSummary[] };
        setResults(Array.isArray(data.products) ? data.products : []);
      } catch {
        /* ignore aborted requests */
      } finally {
        setLoading(false);
      }
    }, 180);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setOpen(false);
    router.push(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search");
  };

  return (
    <div ref={wrapRef} className={`relative ${mobile ? "w-full" : "w-52 xl:w-64"}`}>
      <form onSubmit={handleSubmit} role="search" className="relative flex items-center">
        <input
          type="search"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          placeholder="Search 925 silver…"
          aria-label="Search silver jewellery products"
          className="w-full rounded-full border border-border bg-secondary/65 py-1.5 pl-3.5 pr-9 text-xs text-foreground placeholder:text-muted-foreground/80 focus:border-[var(--color-gold)] focus:bg-background focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Submit search"
          className="absolute right-2.5 text-muted-foreground transition-colors hover:text-primary"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
        </button>
      </form>

      {open && query.trim().length >= 2 && (
        <div
          role="listbox"
          aria-label="Search suggestions"
          className="absolute right-0 top-full z-50 mt-2 w-full min-w-[270px] overflow-hidden rounded-2xl bg-background shadow-[0_24px_54px_-18px_rgba(18,32,48,0.28)] ring-1 ring-border"
        >
          {loading ? (
            <p className="px-4 py-3 text-xs text-muted-foreground">Searching silver pieces…</p>
          ) : results.length === 0 ? (
            <div className="px-4 py-3 text-xs text-muted-foreground">
              No silver matches for &ldquo;{query.trim()}&rdquo;.
            </div>
          ) : (
            <div className="divide-y divide-border/60">
              {results.map((item) => (
                <Link
                  key={item.id}
                  href={`/products/${encodeURIComponent(item.slug)}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-3.5 py-2.5 transition-colors hover:bg-secondary/70"
                >
                  {item.imageUrl ? (
                    <img
                      {...imgAttrs(item.imageUrl, "64px")}
                      alt={item.name}
                      className="h-10 w-10 shrink-0 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="h-10 w-10 shrink-0 rounded-lg bg-secondary" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-sm font-medium text-foreground">
                      {item.name}
                    </p>
                    <p className="text-xs font-semibold text-primary tabular-nums">{item.price}</p>
                  </div>
                </Link>
              ))}
              <Link
                href={`/search?q=${encodeURIComponent(query.trim())}`}
                onClick={() => setOpen(false)}
                className="block bg-secondary/50 px-4 py-2 text-center text-[11px] font-semibold tracking-[0.12em] text-primary uppercase hover:bg-[var(--color-emerald-soft)]"
              >
                View all results for &ldquo;{query.trim()}&rdquo; →
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
