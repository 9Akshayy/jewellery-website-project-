"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { isBlockedImageUrl } from "../lib/silver-utils";
import { useWishlist } from "../lib/wishlist-store";

export default function WishlistDrawer() {
  const { items, open, closeDrawer, remove, clear } = useWishlist();
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, [open, closeDrawer]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-foreground/40 backdrop-blur-[2px]"
      onClick={closeDrawer}
    >
      <aside
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="Wishlist"
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col bg-background text-foreground shadow-2xl outline-none"
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <span className="text-base font-semibold">
            Wishlist{items.length > 0 ? ` (${items.length})` : ""}
          </span>
          <button
            type="button"
            aria-label="Close wishlist"
            onClick={closeDrawer}
            className="text-xl leading-none text-muted-foreground transition-colors hover:text-foreground"
          >
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-primary">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </span>
              <h2 className="mt-4 font-display text-2xl font-medium text-foreground">
                Your wishlist is empty
              </h2>
              <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                Tap the heart icon on any 925 sterling silver piece to save favourites for later.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  href="/shop"
                  onClick={closeDrawer}
                  className="inline-flex min-h-[42px] items-center rounded-full bg-primary px-6 py-2 text-xs font-semibold tracking-[0.14em] text-primary-foreground uppercase hover:opacity-90"
                >
                  Explore Silver
                </Link>
                <Link
                  href="/category/coming-soon"
                  onClick={closeDrawer}
                  className="inline-flex min-h-[42px] items-center rounded-full border border-border px-5 py-2 text-xs font-semibold tracking-[0.14em] text-foreground uppercase hover:border-primary"
                >
                  First Access
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 border-b border-border/70 pb-5 last:border-b-0"
                >
                  {item.imageUrl && !isBlockedImageUrl(item.imageUrl) ? (
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="h-20 w-16 shrink-0 rounded-lg bg-secondary object-cover"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="flex h-20 w-16 shrink-0 items-center justify-center rounded-lg bg-secondary text-[9px] tracking-widest text-muted-foreground uppercase"
                    >
                      925
                    </div>
                  )}
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <Link
                        href={`/products/${encodeURIComponent(item.slug)}`}
                        onClick={closeDrawer}
                        className="line-clamp-2 font-display text-lg leading-snug font-medium text-foreground hover:text-[var(--color-gold)]"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-0.5 text-sm font-semibold text-foreground tabular-nums">
                        {item.price}
                      </p>
                    </div>
                    <div className="mt-2 flex items-center gap-4 text-xs">
                      <Link
                        href={`/products/${encodeURIComponent(item.slug)}`}
                        onClick={closeDrawer}
                        className="font-semibold tracking-[0.08em] text-primary uppercase underline-offset-4 hover:underline"
                      >
                        View Piece
                      </Link>
                      <button
                        type="button"
                        onClick={() => remove(item.id)}
                        className="text-muted-foreground underline underline-offset-4 hover:text-foreground"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border px-6 py-4">
            <button
              type="button"
              onClick={clear}
              className="w-full rounded-full border border-border py-2.5 text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase transition-colors hover:border-foreground hover:text-foreground"
            >
              Clear Wishlist
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
