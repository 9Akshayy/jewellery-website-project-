"use client";

import { useRef } from "react";
import Link from "next/link";
import { SHOP_BY_BOND } from "../lib/curated-collections";

/**
 * Dedicated horizontally scrollable "Shop by Bond" slider.
 * Reads from the editable `SHOP_BY_BOND` list in `src/lib/curated-collections.ts`
 * so the client can update temporary category labels effortlessly.
 */
export default function ShopByBondSlider() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCards = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(260, Math.round(el.clientWidth * 0.65));
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const getFrameShape = (shape: "arch" | "pill" | "soft") => {
    if (shape === "arch") return "rounded-t-full rounded-b-3xl";
    if (shape === "pill") return "rounded-[4.5rem]";
    return "rounded-[2rem] rounded-tr-[4.5rem]";
  };

  return (
    <section
      id="shop-by-bond"
      aria-label="Shop by Bond"
      className="bg-background py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="eyebrow">Thoughtful Gifting for Every Relationship</p>
            <h2 className="font-display text-3xl font-medium text-foreground sm:text-4xl lg:text-[2.75rem]">
              Shop by Bond
            </h2>
            <p className="max-w-xl text-sm text-muted-foreground sm:text-base">
              Celebrate the people who make every moment luminous — handpicked keepsakes tailored
              to each bond.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCards(-1)}
              aria-label="Scroll Shop by Bond left"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-base text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollByCards(1)}
              aria-label="Scroll Shop by Bond right"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-base text-primary-foreground transition-colors hover:bg-[var(--color-gold)] hover:text-[#112821]"
            >
              →
            </button>
          </div>
        </div>

        {/* Horizontal Scrollable Slider */}
        <div
          ref={trackRef}
          className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 lg:gap-7"
        >
          {SHOP_BY_BOND.map((bond) => (
            <Link
              key={bond.id}
              href={bond.href}
              className="group flex w-[68vw] max-w-[235px] shrink-0 snap-start flex-col items-center text-center transition-transform duration-300 hover:-translate-y-1.5 sm:w-[30vw] lg:w-[228px]"
            >
              <div
                className={`relative aspect-[4/5] w-full overflow-hidden bg-secondary shadow-[0_18px_36px_-26px_rgba(22,54,44,0.35)] ${getFrameShape(
                  bond.shape
                )}`}
              >
                <img
                  src={bond.imageUrl}
                  alt={`Jewellery gifts for ${bond.name}`}
                  loading="lazy"
                  className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    ["mom", "dad", "sis", "wife"].includes(bond.id) ? "object-top" : "object-center"
                  }`}
                />
              </div>

              <h3 className="mt-4 font-display text-2xl font-medium text-foreground transition-colors group-hover:text-[var(--color-gold)]">
                {bond.name}
              </h3>
              <p className="mt-0.5 max-w-[20ch] text-xs leading-relaxed text-muted-foreground">
                {bond.caption}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
