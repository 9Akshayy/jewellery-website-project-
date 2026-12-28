"use client";

import Link from "next/link";

const HIM_LINKS = [
  { label: "Chains", href: "/category/him-chains" },
  { label: "Rings", href: "/category/him-rings" },
  { label: "Ear Studs", href: "/category/him-ear-studs" },
  { label: "Bracelets", href: "/category/him-bracelets" },
];

const HER_LINKS = [
  { label: "Rings", href: "/category/rings" },
  { label: "Earrings", href: "/category/earrings" },
  { label: "Chains & Necklaces", href: "/category/necklaces" },
  { label: "Mini Mangalsutras", href: "/category/mini-mangalsutras" },
  { label: "Bracelets", href: "/category/bracelets" },
];

/**
 * Flagship editorial showcase framing the uploaded diagonal split campaign
 * (`shop-him-her-split.jpg`) at its native 1:1 aspect ratio so neither model
 * nor baked-in typography is ever cropped, with diagonal interactive click zones
 * for both Shop for Him and Shop for Her.
 */
export default function ShopHimHerSplitBanner() {
  return (
    <section
      aria-label="Shop for Him and Shop for Her showcase"
      className="bg-background py-10 lg:py-14"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="grid items-center gap-8 overflow-hidden rounded-[2.5rem] bg-[#f6efe5] p-5 shadow-[0_26px_60px_-34px_rgba(22,54,44,0.3)] sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
          {/* Left: Full Uncropped 1:1 Split Campaign with Diagonal Interactive Hotspots */}
          <div className="relative mx-auto w-full max-w-[560px] lg:col-span-6 lg:max-w-none">
            <div className="relative aspect-square w-full overflow-hidden rounded-[2rem] shadow-[0_22px_50px_-24px_rgba(22,20,18,0.42)]">
              <img
                src="/sections/shop-him-her-split.jpg"
                alt="Shop for Him and Shop for Her — male model in black suit wearing silver curb bracelet and ring, beside female model in rose blazer wearing diamond earrings, pendant necklace, bracelet, and rings"
                loading="lazy"
                className="h-full w-full object-cover"
              />

              {/* Interactive Left Diagonal Zone: Shop for Him */}
              <Link
                href="/category/him"
                aria-label="Shop for Him — Chains, Rings, Studs, Bracelets"
                style={{ clipPath: "polygon(0 0, 56% 0, 44% 100%, 0 100%)" }}
                className="absolute inset-0 z-10 bg-transparent transition-colors duration-300 hover:bg-[#dfc07b]/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#dfc07b]"
              />

              {/* Interactive Right Diagonal Zone: Shop for Her */}
              <Link
                href="/category/her"
                aria-label="Shop for Her — Rings, Earrings, Chains, Bracelets"
                style={{ clipPath: "polygon(56% 0, 100% 0, 100% 100%, 44% 100%)" }}
                className="absolute inset-0 z-10 bg-transparent transition-colors duration-300 hover:bg-[#dfc07b]/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#dfc07b]"
              />
            </div>
          </div>

          {/* Right: Balanced Luxury Editorial Copy & Direct Category Navigation */}
          <div className="space-y-6 lg:col-span-6 lg:pr-4">
            <div className="space-y-3">
              <p className="eyebrow">Signature Dual Edit · Niara Jewels</p>
              <h2 className="font-display text-3xl leading-[1.06] font-medium text-foreground sm:text-4xl lg:text-[3.1rem]">
                Tailored for Him, <span className="italic text-[var(--color-gold)]">Radiant for Her</span>
              </h2>
              <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-[15.5px]">
                Sculptural sterling silver and radiant 18K gold-finished silhouettes crafted for
                everyday poise, effortless layering, and meaningful gifting — click either side of
                the campaign or jump straight to a category below.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {/* For Him Column */}
              <div className="flex flex-col justify-between rounded-[1.5rem] bg-[#16362c] p-5 text-[#fbf7f0]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-2xl font-medium">For Him</span>
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#fbf7f0]/14 text-base font-semibold text-[#dfc07b]"
                    >
                      ♂
                    </span>
                  </div>
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {HIM_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="rounded-full bg-[#fbf7f0]/12 px-3 py-1 text-[11px] font-medium tracking-[0.06em] text-[#f2ece1] transition-colors hover:bg-[#dfc07b] hover:text-[#112821]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
                <Link
                  href="/category/him"
                  className="mt-5 inline-flex items-center justify-center rounded-full bg-[#dfc07b] px-5 py-2.5 text-[11px] font-bold tracking-[0.15em] text-[#112821] uppercase transition-colors hover:bg-[#f2dca4]"
                >
                  Shop for Him →
                </Link>
              </div>

              {/* For Her Column */}
              <div className="flex flex-col justify-between rounded-[1.5rem] bg-[#fbf7f0] p-5 text-foreground shadow-[0_12px_30px_-22px_rgba(22,54,44,0.22)]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-2xl font-medium">For Her</span>
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f4e2e5] text-base font-semibold text-[#8c4b59]"
                    >
                      ♀
                    </span>
                  </div>
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {HER_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="rounded-full bg-[#f2e9dc] px-3 py-1 text-[11px] font-medium tracking-[0.06em] text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
                <Link
                  href="/category/her"
                  className="mt-5 inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-[11px] font-bold tracking-[0.15em] text-primary-foreground uppercase transition-colors hover:bg-[var(--color-gold)] hover:text-[#112821]"
                >
                  Shop for Her →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
