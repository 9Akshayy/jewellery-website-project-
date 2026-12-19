"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface CampaignSlide {
  id: string;
  chapter: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  imageUrl: string;
  alt: string;
}

const CAMPAIGN_SLIDES: CampaignSlide[] = [
  {
    id: "signature-edit",
    chapter: "01 · Signature Edit",
    eyebrow: "Niara Jewels · Grace Reimagined",
    headline: "Sculptural Gold Vermeil & Lab-Grown Diamonds",
    subtitle:
      "Architectural 18k gold vermeil hoops, heirloom pearl chandbalis, and IGI-certified Type IIa diamond solitaires crafted in small batches.",
    ctaLabel: "Explore the Collection",
    ctaHref: "/shop",
    secondaryLabel: "Gifts Under ₹2,000",
    secondaryHref: `/category/${encodeURIComponent("gifts-under-₹2000")}`,
    imageUrl:
      "https://static.wixstatic.com/media/ac8726_848161f7f57f4ab1a8ea5fa534890cfc~mv2.jpg",
    alt: "18k brushed gold hoops, floating diamond pendant, and solitaire ring resting on honed travertine",
  },
  {
    id: "new-arrivals",
    chapter: "02 · New Arrivals",
    eyebrow: "Season Edit · Just Unboxed",
    headline: "Fluid Silhouettes in 18k Gold & Pearl",
    subtitle:
      "Contemporary twisted hoops, baroque freshwater pearl drops, and bezel-set pendants designed for luminous everyday layering.",
    ctaLabel: "Shop New Arrivals",
    ctaHref: "/category/new-arrivals",
    secondaryLabel: "View All 44 Designs",
    secondaryHref: "/shop",
    imageUrl: "/sections/new-arrivals.jpg",
    alt: "New arrivals 18k gold twisted hoops, baroque pearl drop earrings, and solitaire pendant on limestone",
  },
  {
    id: "bestsellers",
    chapter: "03 · House Icons",
    eyebrow: "Returned to Season After Season",
    headline: "Heirloom Craft, Modern Proportion",
    subtitle:
      "Statement chandbalis, layered Roman medallion chains, and articulated diamond tennis bracelets that move like silk.",
    ctaLabel: "Shop Bestsellers",
    ctaHref: "/category/bestsellers",
    secondaryLabel: "Lab-Grown Diamonds",
    secondaryHref: "/category/lab-grown-diamonds",
    imageUrl: "/sections/bestsellers.jpg",
    alt: "Layered medallion necklace, pearl chandbali earrings, and diamond tennis bracelet on marble steps",
  },
  {
    id: "curated-gifting",
    chapter: "04 · Curated Gifting",
    eyebrow: "Presented in Anti-Tarnish Velvet",
    headline: "Thoughtful Keepsakes Under ₹2,000",
    subtitle:
      "Refined diamond studs, satellite chains, and everyday gold bands nestled inside our signature champagne velvet keepsake box.",
    ctaLabel: "Shop Gifts Under ₹2,000",
    ctaHref: `/category/${encodeURIComponent("gifts-under-₹2000")}`,
    secondaryLabel: "Browse Earrings",
    secondaryHref: "/category/earrings",
    imageUrl: "/sections/gifts-under-2000.jpg",
    alt: "Open champagne velvet keepsake box holding diamond studs, satellite chain, and sleek gold band",
  },
];

export default function HeroBannerShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % CAMPAIGN_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = CAMPAIGN_SLIDES[active];
  const goPrev = () =>
    setActive((prev) => (prev - 1 + CAMPAIGN_SLIDES.length) % CAMPAIGN_SLIDES.length);
  const goNext = () => setActive((prev) => (prev + 1) % CAMPAIGN_SLIDES.length);

  return (
    <section
      aria-label="Featured jewelry campaigns"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full overflow-hidden bg-[var(--color-obsidian)] text-[var(--color-primary-foreground)]"
    >
      {/* Full-bleed Widescreen Photography Stack */}
      <div className="relative min-h-[470px] w-full sm:min-h-[530px] lg:min-h-[590px]">
        {CAMPAIGN_SLIDES.map((slide, idx) => {
          const isActive = idx === active;
          return (
            <img
              key={slide.id}
              src={slide.imageUrl}
              alt={slide.alt}
              loading={idx === 0 ? "eager" : "lazy"}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-1000 ease-out ${
                isActive
                  ? "scale-[1.03] opacity-100"
                  : "pointer-events-none scale-100 opacity-0"
              }`}
            />
          );
        })}

        {/* Directional Editorial Vignettes for crisp text contrast while keeping jewelry radiant */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#120f0d]/90 via-[#120f0d]/55 to-transparent lg:via-[#120f0d]/42"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#120f0d]/85 via-[#120f0d]/30 to-transparent"
        />

        {/* Editorial Content Container */}
        <div className="relative z-10 mx-auto flex min-h-[470px] max-w-[1440px] flex-col justify-between px-4 pb-6 pt-12 sm:min-h-[530px] sm:px-8 sm:pt-16 lg:min-h-[590px] lg:pt-20">
          {/* Left-Aligned Luxury Copy Lockup */}
          <div className="max-w-xl space-y-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[hsl(40_64%_72%)]" aria-hidden="true" />
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[hsl(40_64%_76%)] uppercase">
                {current.eyebrow}
              </p>
            </div>

            <h1 className="font-display text-4xl leading-[1.04] font-normal tracking-[-0.015em] text-[#fbf9f5] sm:text-5xl lg:text-[3.75rem]">
              {current.headline}
            </h1>

            <p className="max-w-md text-sm leading-relaxed text-white/82 sm:text-base">
              {current.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <Link
                href={current.ctaHref}
                className="rounded-control bg-[#fbf9f5] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#171412] uppercase transition-colors hover:bg-[hsl(40_58%_82%)]"
              >
                {current.ctaLabel}
              </Link>
              <Link
                href={current.secondaryHref}
                className="text-xs font-semibold tracking-[0.16em] text-white/90 uppercase underline underline-offset-4 transition-colors hover:text-[hsl(40_64%_78%)]"
              >
                {current.secondaryLabel} →
              </Link>
            </div>
          </div>

          {/* Sleek Bottom Architectural Chapter Switcher Rail */}
          <div className="mt-10 flex items-center justify-between gap-4 border-t border-white/15 pt-4">
            <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-6">
              {CAMPAIGN_SLIDES.map((slide, idx) => {
                const isSelected = idx === active;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={`View banner ${slide.chapter}`}
                    aria-current={isSelected ? "true" : undefined}
                    onClick={() => setActive(idx)}
                    className="group relative pt-1 text-left transition-colors"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -top-[17px] left-0 h-[2px] transition-all duration-500 ${
                        isSelected
                          ? "w-full bg-[hsl(40_64%_72%)]"
                          : "w-0 bg-white/40 group-hover:w-1/2"
                      }`}
                    />
                    <span
                      className={`block truncate text-[11px] font-medium tracking-[0.14em] uppercase ${
                        isSelected
                          ? "text-[hsl(40_64%_78%)]"
                          : "text-white/60 group-hover:text-white/90"
                      }`}
                    >
                      {slide.chapter}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="hidden shrink-0 items-center gap-1.5 sm:flex">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous campaign slide"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-white/80 transition-colors hover:border-[hsl(40_64%_72%)] hover:text-[hsl(40_64%_78%)]"
              >
                ←
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next campaign slide"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-white/80 transition-colors hover:border-[hsl(40_64%_72%)] hover:text-[hsl(40_64%_78%)]"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
