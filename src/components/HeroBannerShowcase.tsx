"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface SilverSlide {
  id: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  imageUrl?: string;
  alt: string;
  imagePosition: string;
  scrimClass: string;
  isMystery?: boolean;
}

const SILVER_AD_SLIDES: SilverSlide[] = [
  {
    id: "silver-signature",
    eyebrow: "925 Sterling Silver · Exclusive Edit",
    headline: "Pure Silver, Crafted for Radiance",
    subtitle:
      "Sculpted chain necklaces, teardrop hoops, and gleaming cuffs in hallmarked 925 sterling silver.",
    ctaLabel: "Shop All Silver",
    ctaHref: "/search",
    imageUrl: "/sections/silver-hero-1.jpg",
    alt: "Indian fashion model in midnight-navy velvet wearing pure 925 sterling silver chain necklace, sculpted hoops, and cuff bracelet",
    imagePosition: "object-[72%_16%] sm:object-[center_14%]",
    scrimClass:
      "bg-gradient-to-r from-[#0c1826]/92 via-[#122234]/56 to-transparent",
  },
  {
    id: "silver-modern-layers",
    eyebrow: "Everyday Sterling Silver",
    headline: "Fluid Layers & Mirror Hoops",
    subtitle:
      "Layered snake and box chains paired with sleek silver huggies and brushed dome bands.",
    ctaLabel: "Explore Collection",
    ctaHref: "/category/her",
    imageUrl: "/sections/silver-hero-2.jpg",
    alt: "Indian female model in charcoal blazer wearing layered pure 925 sterling silver snake and box chains, huggie hoops, and silver rings",
    imagePosition: "object-[70%_14%] sm:object-[center_14%]",
    scrimClass:
      "bg-gradient-to-r from-[#122030]/92 via-[#182c42]/56 to-transparent",
  },
  {
    id: "silver-gifts-1999",
    eyebrow: "Thoughtful Silver Gifting",
    headline: "Gifts Under ₹1,999",
    subtitle:
      "Everyday hallmarked 925 silver keepsakes wrapped in our anti-tarnish slate-blue velvet box.",
    ctaLabel: "Shop Gifts Under ₹1,999",
    ctaHref: "/category/gifts-under-1999",
    imageUrl: "/sections/silver-gifts.jpg",
    alt: "Open slate-blue velvet gift box with pure 925 sterling silver hoop earrings, box-chain bracelet, and dome ring on marble",
    imagePosition: "object-center",
    scrimClass:
      "bg-gradient-to-r from-[#122030]/90 via-[#15283d]/55 to-transparent",
  },
  {
    id: "silver-coming-soon",
    eyebrow: "Niara · Grace Reimagined.",
    headline: "A little mystery.",
    subtitle: "Something beautiful is taking shape — be the first to know.",
    ctaLabel: "Be the First to Know",
    ctaHref: "/category/coming-soon",
    alt: "Soft ivory satin teaser backdrop for Niara Jewels upcoming collection",
    imagePosition: "object-center",
    scrimClass:
      "bg-[linear-gradient(128deg,#dfd7ce_0%,#f6f2ec_38%,#ebe3da_66%,#d5cbc0_100%)]",
    isMystery: true,
  },
];

/**
 * 50% + 50% Integrated Homepage Hero Layout — 100% 925 Sterling Silver Only:
 *   - Left 50%: Automatic sliding main advertising banner featuring models wearing silver jewellery.
 *   - Right 50%: HIM & HER clickable silver jewellery collection cards directly on the homepage.
 */
export default function HeroBannerShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % SILVER_AD_SLIDES.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = SILVER_AD_SLIDES[active];
  const goPrev = () =>
    setActive((prev) => (prev - 1 + SILVER_AD_SLIDES.length) % SILVER_AD_SLIDES.length);
  const goNext = () => setActive((prev) => (prev + 1) % SILVER_AD_SLIDES.length);

  return (
    <section
      aria-label="925 sterling silver advertising banner and HIM & HER collections"
      className="bg-background px-4 py-4 sm:px-8 lg:py-5"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
        {/* ─── SECTION 1 (50%): Automatic Main Silver Advertising Banner ─── */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative min-h-[390px] w-full min-w-0 overflow-hidden rounded-[2rem] bg-[#112031] text-[#f8fafc] shadow-[0_24px_54px_-28px_rgba(18,32,48,0.45)] sm:min-h-[450px] lg:h-[540px]"
        >
          {SILVER_AD_SLIDES.map((slide, idx) => {
            const isActive = idx === active;
            if (!slide.imageUrl) {
              return (
                <div
                  key={slide.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 bg-[linear-gradient(132deg,#122030_0%,#1c3148_46%,#2c435b_100%)] transition-opacity duration-1000 ease-out ${
                    isActive ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                >
                  <div className="absolute -right-12 -top-12 h-72 w-72 rounded-full border-[6px] border-[#e6edf5]/18" />
                  <div className="absolute bottom-8 right-12 h-44 w-44 rounded-full border border-dashed border-[#cdd7e3]/28" />
                </div>
              );
            }
            return (
              <img
                key={slide.id}
                src={slide.imageUrl}
                alt={slide.alt}
                loading={idx === 0 ? "eager" : "lazy"}
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ease-out ${slide.imagePosition} ${
                  isActive
                    ? "scale-[1.02] opacity-100"
                    : "pointer-events-none scale-100 opacity-0"
                }`}
              />
            );
          })}

          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 transition-all duration-700 ${
              current.isMystery ? "bg-transparent" : current.scrimClass
            }`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0c1826]/75 to-transparent"
          />

          {/* Slide Copy */}
          <div className="relative z-10 flex h-full min-h-[390px] flex-col justify-between p-6 sm:min-h-[450px] sm:p-9 lg:min-h-0 lg:p-11">
            <div className="max-w-md space-y-4 pt-2 sm:pt-4">
              <div className="flex items-center gap-2.5">
                <span className="h-px w-7 bg-[#cdd7e3]" aria-hidden="true" />
                <p className="text-[10.5px] font-bold tracking-[0.2em] text-[#d5e0ec] uppercase">
                  {current.eyebrow}
                </p>
              </div>

              <h1 className="font-display text-3xl leading-[1.05] font-normal tracking-[-0.015em] text-[#f8fafc] sm:text-5xl lg:text-[3.25rem]">
                {current.headline}
              </h1>

              <p className="max-w-sm text-xs leading-relaxed text-[#e2e8f0]/92 sm:text-sm">
                {current.subtitle}
              </p>

              <div className="pt-1">
                <Link
                  href={current.ctaHref}
                  className="inline-flex items-center rounded-full bg-[#e6edf5] px-6 py-2.5 text-[11px] font-bold tracking-[0.16em] text-[#112031] uppercase shadow-xs transition-colors hover:bg-white"
                >
                  {current.ctaLabel} →
                </Link>
              </div>
            </div>

            {/* Bottom-Left Slide Controls (never collides with Concierge button) */}
            <div className="flex items-center gap-4 pt-6">
              <div className="flex items-center gap-2" role="tablist" aria-label="Silver campaign slides">
                {SILVER_AD_SLIDES.map((slide, idx) => {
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
                          ? "w-7 bg-[#e6edf5]"
                          : "w-2 bg-[#f8fafc]/45 hover:bg-[#f8fafc]/80"
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous slide"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f8fafc]/15 text-xs text-[#f8fafc] backdrop-blur-xs transition-colors hover:bg-[#e6edf5] hover:text-[#112031]"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next slide"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f8fafc]/15 text-xs text-[#f8fafc] backdrop-blur-xs transition-colors hover:bg-[#e6edf5] hover:text-[#112031]"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ─── SECTION 2 (50%): HIM & HER Silver Jewellery Collections ─── */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:h-[540px] lg:gap-5">
          {/* HIM — Men's 925 Silver Jewellery */}
          <Link
            href="/category/him"
            className="group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-[2rem] bg-[#1e2c3b] p-6 text-[#f8fafc] shadow-[0_24px_54px_-28px_rgba(18,32,48,0.42)] sm:min-h-[340px] lg:h-full"
          >
            <img
              src="/sections/silver-him.jpg"
              alt="Male model wearing pure 925 sterling silver curb chain, signet ring, plain silver ear stud, and brushed cuff bracelet"
              loading="eager"
              className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0c1826]/92 via-[#0c1826]/45 to-transparent"
            />

            <span
              aria-hidden="true"
              className="absolute top-4 left-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#f8fafc]/92 text-sm font-semibold text-[#112031] shadow-xs backdrop-blur-xs"
            >
              ♂
            </span>

            <div className="relative z-10 space-y-1.5">
              <p className="text-[10px] font-bold tracking-[0.2em] text-[#cdd7e3] uppercase">
                925 Sterling Silver · Men
              </p>
              <h2 className="font-display text-3xl font-medium sm:text-4xl">HIM</h2>
              <p className="text-xs text-[#e2e8f0]/90">
                Chains · Rings · Ear Studs · Bracelets
              </p>
              <span className="mt-2 inline-flex items-center rounded-full bg-[#e6edf5] px-4 py-1.5 text-[10.5px] font-bold tracking-[0.14em] text-[#112031] uppercase transition-colors group-hover:bg-white">
                Explore HIM →
              </span>
            </div>
          </Link>

          {/* HER — Women's 925 Silver Jewellery */}
          <Link
            href="/category/her"
            className="group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-[2rem] bg-[#2a3847] p-6 text-[#f8fafc] shadow-[0_24px_54px_-28px_rgba(18,32,48,0.42)] sm:min-h-[340px] lg:h-full"
          >
            <img
              src="/sections/silver-her.jpg"
              alt="Female model wearing pure 925 sterling silver hoop earrings, crescent pendant chain, dome ring, and sleek silver bracelet"
              loading="eager"
              className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0c1826]/92 via-[#0c1826]/45 to-transparent"
            />

            <span
              aria-hidden="true"
              className="absolute top-4 left-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#f8fafc]/92 text-sm font-semibold text-[#112031] shadow-xs backdrop-blur-xs"
            >
              ♀
            </span>

            <div className="relative z-10 space-y-1.5">
              <p className="text-[10px] font-bold tracking-[0.2em] text-[#cdd7e3] uppercase">
                925 Sterling Silver · Women
              </p>
              <h2 className="font-display text-3xl font-medium sm:text-4xl">HER</h2>
              <p className="text-xs text-[#e2e8f0]/90">
                Rings · Earrings · Chains · Bracelets
              </p>
              <span className="mt-2 inline-flex items-center rounded-full bg-[#e6edf5] px-4 py-1.5 text-[10.5px] font-bold tracking-[0.14em] text-[#112031] uppercase transition-colors group-hover:bg-white">
                Explore HER →
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
