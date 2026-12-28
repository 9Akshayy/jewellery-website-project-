"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface CampaignSlide {
  id: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  imageUrl: string;
  alt: string;
  imageClass: string;
  bgTone: string;
  gradientClass: string;
}

const GIFTS_HREF = `/category/${encodeURIComponent("gifts-under-₹2000")}`;

const CAMPAIGN_SLIDES: CampaignSlide[] = [
  {
    id: "luxury-hero-campaign",
    eyebrow: "Niara Jewels · Grace Reimagined",
    headline: "Sculptural Gold & Diamond Radiance",
    subtitle:
      "Statement 18K gold diamond tennis chokers, matching solitaire drops, and heirloom silhouettes crafted in hallmarked 925 sterling silver.",
    ctaLabel: "Explore Collection",
    ctaHref: "/shop",
    secondaryLabel: "Shop for Her",
    secondaryHref: "/category/her",
    imageUrl: "/sections/campaign-hero-model.jpg",
    alt: "Glamorous Indian model in forest-emerald silk wearing 18k gold diamond tennis choker and matching drop earrings",
    imageClass: "object-[76%_16%] sm:object-[center_14%] lg:object-right-top w-full",
    bgTone: "bg-[#0d201a]",
    gradientClass:
      "bg-gradient-to-r from-[#0b1c17]/92 via-[#0d201a]/50 to-transparent lg:via-[#0d201a]/25",
  },
  {
    id: "festive-collection",
    eyebrow: "Festive Campaign · Heritage Icons",
    headline: "Celebration Pieces Crafted to Shine",
    subtitle:
      "Ornate pearl chandbalis, layered coin medallions, and articulated tennis sparkle styled for unforgettable festive evenings.",
    ctaLabel: "Explore Festive Edit",
    ctaHref: "/category/bestsellers",
    secondaryLabel: "Curated Gifting",
    secondaryHref: "/category/curated-gifting",
    imageUrl: "/sections/campaign-festive-models.jpg",
    alt: "Two glamorous Indian models in midnight-sapphire and champagne-gold sarees wearing pearl chandbalis, medallion necklaces, and tennis bracelets",
    imageClass: "object-[70%_14%] sm:object-[center_14%] lg:object-[right_14%] w-full",
    bgTone: "bg-[#15241f]",
    gradientClass:
      "bg-gradient-to-r from-[#0f1f1a]/92 via-[#15241f]/50 to-transparent lg:via-[#15241f]/24",
  },
  {
    id: "necklace-collection",
    eyebrow: "Necklace Collection · Luminous Layers",
    headline: "Fine Gold Chains & Floating Pearls",
    subtitle:
      "Delicate herringbone, box, and cable layers paired with bezel solitaire and luminous pearl pendants.",
    ctaLabel: "Shop Necklaces",
    ctaHref: "/category/necklaces",
    secondaryLabel: "Mini Mangalsutras",
    secondaryHref: "/category/mini-mangalsutras",
    imageUrl: "/sections/campaign-necklace-model.jpg",
    alt: "Poised Indian model in champagne satin wearing layered 18k gold chains with bezel diamond and pearl pendants",
    imageClass: "object-[72%_14%] sm:object-[center_14%] lg:object-[right_14%] w-full",
    bgTone: "bg-[#2a221c]",
    gradientClass:
      "bg-gradient-to-r from-[#1d1712]/92 via-[#241c16]/48 to-transparent lg:via-[#241c16]/22",
  },
  {
    id: "shop-for-him",
    eyebrow: "For Him · Architectural Essentials",
    headline: "Refined Chains, Signets & Sculpted Cuffs",
    subtitle:
      "Clean proportions and tactile weight designed for understated distinction — from rope chains to brushed cushion rings.",
    ctaLabel: "Shop for Him",
    ctaHref: "/category/him",
    secondaryLabel: "Gifts Under ₹2,000",
    secondaryHref: GIFTS_HREF,
    imageUrl: "/sections/hero-model-him.jpg",
    alt: "Indian male model wearing 18k gold rope chain, solitaire ear stud, brushed signet ring, and architectural cuff bracelet",
    imageClass:
      "object-[72%_18%] sm:object-[center_18%] lg:left-auto lg:right-0 lg:w-[54%] lg:object-[center_20%] lg:[mask-image:linear-gradient(to_right,transparent_0%,black_28%)] lg:[-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_28%)]",
    bgTone: "bg-[#11252e]",
    gradientClass:
      "bg-gradient-to-r from-[#0f2129] via-[#0f2129]/82 via-42% to-transparent lg:from-[#0f2129] lg:via-[#0f2129]/55 lg:via-45% lg:to-transparent",
  },
];

/**
 * Seamless, unified full-bleed luxury model hero slideshow.
 * Navigation controls are grouped cleanly on the bottom-left so they never collide with the Concierge button.
 */
export default function HeroBannerShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % CAMPAIGN_SLIDES.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = CAMPAIGN_SLIDES[active];
  const goPrev = () =>
    setActive((prev) => (prev - 1 + CAMPAIGN_SLIDES.length) % CAMPAIGN_SLIDES.length);
  const goNext = () => setActive((prev) => (prev + 1) % CAMPAIGN_SLIDES.length);

  return (
    <section
      aria-label="Niara Jewels luxury model campaign"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={`relative w-full overflow-hidden transition-colors duration-700 ${current.bgTone}`}
    >
      <div className="relative min-h-[480px] w-full sm:min-h-[530px] lg:h-[610px]">
        {/* Seamless Full-Bleed Photography Stack */}
        {CAMPAIGN_SLIDES.map((slide, idx) => {
          const isActive = idx === active;
          return (
            <img
              key={slide.id}
              src={slide.imageUrl}
              alt={slide.alt}
              loading={idx === 0 ? "eager" : "lazy"}
              className={`absolute inset-0 h-full object-cover transition-all duration-1000 ease-out ${slide.imageClass} ${
                isActive
                  ? "scale-[1.015] opacity-100"
                  : "pointer-events-none scale-100 opacity-0"
              }`}
            />
          );
        })}

        {/* Soft Ambient Gradient Scrim */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-all duration-700 ${current.gradientClass}`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/38 to-transparent"
        />

        {/* Editorial Headline & CTA Lockup */}
        <div className="relative z-10 mx-auto flex h-full min-h-[480px] max-w-[1440px] flex-col justify-center px-5 pb-20 pt-12 sm:min-h-[530px] sm:px-10 lg:min-h-0 lg:pb-16">
          <div className="max-w-lg space-y-5 lg:max-w-xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#dfc07b]" aria-hidden="true" />
              <p className="text-[11px] font-bold tracking-[0.22em] text-[#dfc07b] uppercase">
                {current.eyebrow}
              </p>
            </div>

            <h1 className="font-display text-4xl leading-[1.03] font-normal tracking-[-0.02em] text-[#fbf7f0] sm:text-5xl lg:text-[3.85rem]">
              {current.headline}
            </h1>

            <p className="max-w-md text-sm leading-relaxed text-[#f2ece1]/92 sm:text-[15.5px]">
              {current.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <Link
                href={current.ctaHref}
                className="inline-flex items-center rounded-full bg-[#dfc07b] px-7 py-3 text-[11.5px] font-bold tracking-[0.16em] text-[#0f241d] uppercase shadow-sm transition-colors hover:bg-[#f2dca4]"
              >
                {current.ctaLabel}
              </Link>
              <Link
                href={current.secondaryHref}
                className="text-[11.5px] font-semibold tracking-[0.16em] text-[#fbf7f0] uppercase transition-colors hover:text-[#dfc07b]"
              >
                {current.secondaryLabel} →
              </Link>
            </div>
          </div>
        </div>

        {/* Grouped Bottom-Left Slide Controls (never collides with bottom-right Concierge button) */}
        <div className="absolute inset-x-0 bottom-5 z-20 mx-auto flex max-w-[1440px] items-center gap-5 px-5 sm:px-10">
          <div className="flex items-center gap-2" role="tablist" aria-label="Campaign slides">
            {CAMPAIGN_SLIDES.map((slide, idx) => {
              const isSelected = idx === active;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Show slide ${idx + 1}: ${slide.eyebrow}`}
                  onClick={() => setActive(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isSelected
                      ? "w-8 bg-[#dfc07b]"
                      : "w-2 bg-[#fbf7f0]/45 hover:bg-[#fbf7f0]/80"
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous campaign slide"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#fbf7f0]/15 text-xs text-[#fbf7f0] backdrop-blur-xs transition-colors hover:bg-[#dfc07b] hover:text-[#0f241d]"
            >
              ←
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next campaign slide"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#fbf7f0]/15 text-xs text-[#fbf7f0] backdrop-blur-xs transition-colors hover:bg-[#dfc07b] hover:text-[#0f241d]"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
