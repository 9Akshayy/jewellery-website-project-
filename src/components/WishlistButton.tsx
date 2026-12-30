"use client";

import { useWishlist } from "../lib/wishlist-store";

interface WishlistButtonProps {
  product: {
    id: string;
    slug: string;
    name: string;
    price: string;
    imageUrl: string;
  };
  variant?: "card" | "pdp";
}

export default function WishlistButton({
  product,
  variant = "card",
}: WishlistButtonProps) {
  const { isSaved, toggle } = useWishlist();
  const saved = isSaved(product.id);

  if (variant === "pdp") {
    return (
      <button
        type="button"
        aria-pressed={saved}
        onClick={() => toggle(product)}
        className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-control border px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-colors ${
          saved
            ? "border-[#0e1b2b] bg-[#e7eef5] text-[#0e1b2b]"
            : "border-border bg-background text-foreground hover:border-[#0e1b2b]"
        }`}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill={saved ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
        <span>{saved ? "Saved in Wishlist" : "Save to Wishlist"}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(product);
      }}
      className={`absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full shadow-sm backdrop-blur-xs transition-all duration-200 hover:scale-105 ${
        saved
          ? "bg-[#0e1b2b] text-[#f8fafc]"
          : "bg-background/90 text-[#0e1b2b] hover:bg-background"
      }`}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill={saved ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    </button>
  );
}
