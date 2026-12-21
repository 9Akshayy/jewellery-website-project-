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
    headline: "Sculptural 18k Gold Vermeil Fine Jewelry",
    subtitle:
      "Architectural hoops, heirloom pearl chandbalis, modern mini mangalsutras, and timeless silhouettes crafted in small batches.",
    ctaLabel: "Explore the Collection",
    ctaHref: "/shop",
    secondaryLabel: "Gifts Under ₹2,000",
    secondaryHref: `/category/${encodeURIComponent("gifts-under-₹2000")}`,
    imageUrl:
      "https://static.wixstatic.com/media/ac8726_848161f7f57f4ab1a8ea5fa534890cfc~mv2.jpg",
    alt: "18k brushed gold hoops, floating pendant, and solitaire ring resting on honed travertine",
  },
  {
    id: "shop-for-her",
    chapter: "02 · Shop for Her",
    eyebrow: "Modern Heritage · Luminous Form",
    headline: "Fluid Silhouettes & Mini Mangalsutras",
    subtitle:
      "Contemporary twisted hoops, baroque pearl drops, and delicate onyx-and-gold mini mangalsutras designed for daily radiance.",
    ctaLabel: "Shop for Her",
    ctaHref: "/category/her",
    secondaryLabel: "Mini Mangalsutras",
    secondaryHref: "/category/mini-mangalsutras",
    imageUrl: "/sections/new-arrivals.jpg",
    alt: "18k gold twisted hoops, baroque pearl drop earrings, and solitaire pendant on limestone",
  },
  {
    id: "shop-for-him",
    chapter: "03 · HIM Collection",
    eyebrow: "Shop for Him · Architectural",
    headline: "Chains, Signet Rings, Ear Studs & Bracelets",
    subtitle:
      "Refined rope chains, brushed cushion signets, minimalist bezel ear studs, and sculptural cuffs proportioned for him.",
    ctaLabel: "Shop for Him",
    ctaHref: "/category/him",
    secondaryLabel: "HIM Bracelets",
    secondaryHref: "/category/him-bracelets",
    imageUrl: "/sections/bestsellers.jpg",
    alt: "Layered gold medallion chains, sculptural jewelry, and tennis bracelet on bright marble steps",
  },
  {
    id: "curated-gifting",
    chapter: "04 · Curated Gifting",
    eyebrow: "Presented in Anti-Tarnish Velvet",
    headline: "Thoughtful Keepsakes Under ₹2,000",
    subtitle:
      "Refined bezel studs, fine chains, and everyday gold bands nestled inside our signature champagne velvet keepsake box.",
    ctaLabel: "Shop Gifts Under ₹2,000",
    ctaHref: `/category/${encodeURIComponent("gifts-under-₹2000")}`,
    secondaryLabel: "Browse Earrings",
    secondaryHref: "/category/earrings",
    imageUrl: "/sections/gifts-under-2000.jpg",
    alt: "Open champagne velvet keepsake box holding studs, fine chain, and sleek gold band",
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
      className="relative w-full overflow-hidden bg-[#2b241d] text-[var(--color-primary-foreground)]"
    >
      {/* Full-bleed Widescreen Photography Stack with brighter luminosity */}
      <div className="relative min-h-[460px] w-full sm:min-h-[520px] lg:min-h-[580px]">
        {CAMPAIGN_SLIDES.map((slide, idx) => {
          const isActive = idx === active;
          return (
            <img
              key={slide.id}
              src={slide.imageUrl}
              alt={slide.alt}
              loading={idx === 0 ? "eager" : "lazy"}
              className={`absolute inset-0 h-full w-full object-cover object-center brightness-105 contrast-[1.02] transition-all duration-1000 ease-out ${
                isActive
                  ? "scale-[1.03] opacity-100"
                  : "pointer-events-none scale-100 opacity-0"
              }`}
            />
          );
        })}

        {/* Softened, luminous editorial scrim — preserves bright natural light while keeping crisp legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1a1511]/75 via-[#1a1511]/35 to-transparent lg:via-[#1a1511]/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1a1511]/65 via-[#1a1511]/20 to-transparent"
        />

        {/* Editorial Content Container */}
        <div className="relative z-10 mx-auto flex min-h-[460px] max-w-[1440px] flex-col justify-between px-4 pb-6 pt-12 sm:min-h-[520px] sm:px-8 sm:pt-16 lg:min-h-[580px] lg:pt-20">
          {/* Left-Aligned Luxury Copy Lockup */}
          <div className="max-w-xl space-y-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[hsl(40_68%_78%)]" aria-hidden="true" />
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[hsl(40_70%_84%)] uppercase">
                {current.eyebrow}
              </p>
            </div>

            <h1 className="font-display text-4xl leading-[1.04] font-normal tracking-[-0.015em] text-[#fffdf9] drop-shadow-xs sm:text-5xl lg:text-[3.75rem]">
              {current.headline}
            </h1>

            <p className="max-w-md text-sm leading-relaxed text-white/90 sm:text-base">
              {current.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <Link
                href={current.ctaHref}
                className="rounded-control bg-[#fffdf9] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#171412] uppercase shadow-sm transition-colors hover:bg-[hsl(40_62%_86%)]"
              >
                {current.ctaLabel}
              </Link>
              <Link
                href={current.secondaryHref}
                className="text-xs font-semibold tracking-[0.16em] text-white uppercase underline underline-offset-4 transition-colors hover:text-[hsl(40_68%_84%)]"
              >
                {current.secondaryLabel} →
              </Link>
            </div>
          </div>

          {/* Sleek Bottom Architectural Chapter Switcher Rail */}
          <div className="mt-10 flex items-center justify-between gap-4 border-t border-white/25 pt-4">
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
                          ? "w-full bg-[hsl(40_68%_78%)]"
                          : "w-0 bg-white/45 group-hover:w-1/2"
                      }`}
                    />
                    <span
                      className={`block truncate text-[11px] font-medium tracking-[0.14em] uppercase ${
                        isSelected
                          ? "text-[hsl(40_70%_85%)]"
                          : "text-white/75 group-hover:text-white"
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
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/35 text-white/90 transition-colors hover:border-[hsl(40_68%_78%)] hover:text-[hsl(40_70%_85%)]"
              >
                ←
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next campaign slide"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/35 text-white/90 transition-colors hover:border-[hsl(40_68%_78%)] hover:text-[hsl(40_70%_85%)]"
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
