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

const GIFTS_HREF = `/category/${encodeURIComponent("gifts-under-₹2000")}`;

const CAMPAIGN_SLIDES: CampaignSlide[] = [
  {
    id: "signature-edit",
    chapter: "Signature Edit",
    eyebrow: "NIARA JEWELS – GRACE REIMAGINED",
    headline: "Sculptural 18k Gold Vermeil Fine Jewellery",
    subtitle:
      "Architectural hoops, heirloom pearl chandbalis, modern mini mangalsutras, and timeless silhouettes crafted in small batches.",
    ctaLabel: "Explore the Collection",
    ctaHref: "/shop",
    secondaryLabel: "Gifts Under ₹2,000",
    secondaryHref: GIFTS_HREF,
    imageUrl:
      "https://static.wixstatic.com/media/ac8726_848161f7f57f4ab1a8ea5fa534890cfc~mv2.jpg",
    alt: "18k brushed gold hoops, floating pendant, and solitaire ring resting on honed travertine",
  },
  {
    id: "shop-for-her",
    chapter: "Shop for Her",
    eyebrow: "MODERN HERITAGE · FOR HER",
    headline: "Fluid Silhouettes & Mini Mangalsutras",
    subtitle:
      "Contemporary twisted hoops, baroque pearl drops, layered chains, and delicate onyx mini mangalsutras for daily radiance.",
    ctaLabel: "Explore the Collection",
    ctaHref: "/category/her",
    secondaryLabel: "Gifts Under ₹2,000",
    secondaryHref: GIFTS_HREF,
    imageUrl: "/sections/new-arrivals.jpg",
    alt: "18k gold twisted hoops, baroque pearl drop earrings, and solitaire pendant on limestone",
  },
  {
    id: "him-collection",
    chapter: "Him Collection",
    eyebrow: "ARCHITECTURAL ESSENTIALS · FOR HIM",
    headline: "Chains, Signet Rings, Ear Studs & Bracelets",
    subtitle:
      "Refined rope chains, brushed cushion signets, minimalist bezel ear studs, and sculptural cuffs proportioned for him.",
    ctaLabel: "Explore the Collection",
    ctaHref: "/category/him",
    secondaryLabel: "Gifts Under ₹2,000",
    secondaryHref: GIFTS_HREF,
    imageUrl: "/sections/bestsellers.jpg",
    alt: "Layered gold medallion chains, sculptural jewelry, and tennis bracelet on bright marble steps",
  },
  {
    id: "curated-gifting",
    chapter: "Curated Gifting",
    eyebrow: "PRESENTED IN ANTI-TARNISH VELVET",
    headline: "Thoughtful Keepsakes Under ₹2,000",
    subtitle:
      "Refined bezel studs, fine chains, and everyday gold bands nestled inside our signature champagne velvet keepsake box.",
    ctaLabel: "Explore the Collection",
    ctaHref: "/category/curated-gifting",
    secondaryLabel: "Gifts Under ₹2,000",
    secondaryHref: GIFTS_HREF,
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
      aria-label="Featured jewelry campaigns and shopping categories"
      className="overflow-x-hidden border-b border-border/75 bg-secondary/35"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-3.5 sm:px-8 lg:py-4">
        {/* Dual Above-the-Fold Opening Showcase: First Promotional Banner + Second Shopping Categories */}
        <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-12 lg:gap-4">
          {/* ─── FIRST SECTION: Compact NIARA JEWELS Promotional Banner Slideshow ─── */}
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="relative w-full min-w-0 overflow-hidden border border-border/75 bg-[#2b241d] text-[var(--color-primary-foreground)] shadow-[0_14px_38px_-24px_rgba(23,20,18,0.38)] lg:col-span-7"
          >
            <div className="relative flex min-h-[300px] flex-col justify-between sm:min-h-[340px] lg:h-[490px] xl:h-[510px]">
              {/* Cross-fading Banner Photography */}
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
                        ? "scale-[1.02] opacity-100"
                        : "pointer-events-none scale-100 opacity-0"
                    }`}
                  />
                );
              })}

              {/* Soft Luminous Scrims for Crisp Readability */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1a1511]/82 via-[#1a1511]/46 to-[#1a1511]/12"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1a1511]/80 via-[#1a1511]/30 to-transparent"
              />

              {/* Highlighted Top Section */}
              <div className="relative z-10 p-5 sm:p-7 lg:p-9">
                <div className="max-w-lg space-y-3 sm:space-y-4">
                  <div className="flex items-center gap-2.5">
                    <span className="h-px w-7 bg-[hsl(40_68%_78%)]" aria-hidden="true" />
                    <p className="text-[10.5px] font-bold tracking-[0.2em] text-[hsl(40_74%_86%)] uppercase sm:text-[11px]">
                      {current.eyebrow}
                    </p>
                  </div>

                  <h1 className="font-display text-[1.9rem] leading-[1.06] font-normal tracking-[-0.015em] text-[#fffdf9] drop-shadow-xs sm:text-[2.6rem] lg:text-[2.85rem] xl:text-[3.1rem]">
                    {current.headline}
                  </h1>

                  <p className="max-w-md text-[13px] leading-relaxed text-white/90 sm:text-sm">
                    {current.subtitle}
                  </p>
                </div>
              </div>

              {/* Bottom Actions + Compact Chapter Switcher (No Underline, Bold Emphasis) */}
              <div className="relative z-10 space-y-4 px-5 pb-4 pt-2 sm:px-7 sm:pb-5 lg:px-9 lg:pb-6">
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href={current.ctaHref}
                    className="rounded-control bg-[#fffdf9] px-5 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-[#171412] uppercase shadow-sm transition-colors hover:bg-[hsl(40_62%_86%)] sm:px-6 sm:py-3"
                  >
                    {current.ctaLabel}
                  </Link>
                  <Link
                    href={current.secondaryHref}
                    className="text-[11px] font-semibold tracking-[0.14em] text-[#fffdf9] uppercase no-underline transition-colors hover:text-[hsl(40_74%_86%)] sm:text-xs"
                  >
                    {current.secondaryLabel} →
                  </Link>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-white/25 pt-3">
                  <div className="grid flex-1 grid-cols-2 items-center gap-x-3 gap-y-1.5 sm:grid-cols-4 sm:gap-x-4">
                    {CAMPAIGN_SLIDES.map((slide, idx) => {
                      const isSelected = idx === active;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          aria-label={`View banner ${slide.chapter}`}
                          aria-current={isSelected ? "true" : undefined}
                          onClick={() => setActive(idx)}
                          className="py-0.5 text-left no-underline transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[hsl(40_68%_78%)]"
                        >
                          <span
                            className={`block truncate text-[10.5px] font-bold leading-snug tracking-[0.12em] uppercase no-underline transition-colors sm:text-[11px] ${
                              isSelected
                                ? "text-[hsl(40_76%_86%)]"
                                : "text-white/80 hover:text-white"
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
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-white/35 text-xs text-white/90 transition-colors hover:border-[hsl(40_68%_78%)] hover:text-[hsl(40_76%_86%)]"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next campaign slide"
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-white/35 text-xs text-white/90 transition-colors hover:border-[hsl(40_68%_78%)] hover:text-[hsl(40_76%_86%)]"
                    >
                      →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ─── SECOND SECTION: Three Shopping Categories (Always Visible Alongside Banner) ─── */}
          <div className="w-full min-w-0 lg:col-span-5">
            {/* Mobile: horizontal snap-swipe track; Tablet: 3-column row; Desktop: 2-col model portraits over wide Gifts Under ₹2,000 */}
            <div className="flex w-full max-w-full snap-x snap-mandatory gap-3 overflow-x-auto pb-1.5 sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0 lg:h-[490px] lg:grid-cols-2 lg:grid-rows-[minmax(0,1fr)_172px] lg:gap-4 xl:h-[510px] xl:grid-rows-[minmax(0,1fr)_184px]">
              {/* Category 1: Shop for Him */}
              <Link
                href="/category/him"
                className="group relative flex h-[230px] w-[72vw] max-w-[270px] shrink-0 snap-start flex-col justify-end overflow-hidden border border-border/80 bg-secondary shadow-[0_12px_30px_-22px_rgba(23,20,18,0.32)] transition-all duration-300 hover:border-[var(--color-gold)] sm:h-[220px] sm:w-auto sm:max-w-none lg:h-full"
              >
                <img
                  src="/sections/hero-model-him.jpg"
                  alt="Male model wearing 18k gold rope chain, solitaire ear stud, brushed signet ring, and cuff bracelet"
                  loading="eager"
                  className="absolute inset-0 h-full w-full object-cover object-top brightness-[1.03] transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#171310]/82 via-[#171310]/38 to-transparent"
                />

                <span
                  aria-hidden="true"
                  className="absolute top-3 left-3 flex h-7 w-7 items-center justify-center rounded-full border border-white/55 bg-background/92 text-sm font-semibold text-foreground shadow-xs backdrop-blur-xs"
                >
                  ♂
                </span>

                <div className="relative z-10 p-3.5 sm:p-4">
                  <p className="text-[9.5px] font-semibold tracking-[0.16em] text-[hsl(40_74%_86%)] uppercase">
                    Chains · Rings · Studs · Bracelets
                  </p>
                  <div className="mt-0.5 flex items-baseline justify-between gap-2">
                    <span className="font-display text-xl font-medium text-[#fffdf9] sm:text-[1.35rem]">
                      Shop for Him
                    </span>
                    <span className="text-xs font-semibold text-[hsl(40_74%_86%)] transition-transform group-hover:translate-x-0.5">
                      ♂ →
                    </span>
                  </div>
                </div>
              </Link>

              {/* Category 2: Shop for Her */}
              <Link
                href="/category/her"
                className="group relative flex h-[230px] w-[72vw] max-w-[270px] shrink-0 snap-start flex-col justify-end overflow-hidden border border-border/80 bg-secondary shadow-[0_12px_30px_-22px_rgba(23,20,18,0.32)] transition-all duration-300 hover:border-[var(--color-gold)] sm:h-[220px] sm:w-auto sm:max-w-none lg:h-full"
              >
                <img
                  src="/sections/hero-model-her.jpg"
                  alt="Female model wearing 18k gold hoop drop earrings, layered pendant necklace, bangle, and solitaire ring"
                  loading="eager"
                  className="absolute inset-0 h-full w-full object-cover object-top brightness-[1.03] transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#171310]/82 via-[#171310]/38 to-transparent"
                />

                <span
                  aria-hidden="true"
                  className="absolute top-3 left-3 flex h-7 w-7 items-center justify-center rounded-full border border-white/55 bg-background/92 text-sm font-semibold text-foreground shadow-xs backdrop-blur-xs"
                >
                  ♀
                </span>

                <div className="relative z-10 p-3.5 sm:p-4">
                  <p className="text-[9.5px] font-semibold tracking-[0.16em] text-[hsl(40_74%_86%)] uppercase">
                    Rings · Earrings · Chains · Bracelets
                  </p>
                  <div className="mt-0.5 flex items-baseline justify-between gap-2">
                    <span className="font-display text-xl font-medium text-[#fffdf9] sm:text-[1.35rem]">
                      Shop for Her
                    </span>
                    <span className="text-xs font-semibold text-[hsl(40_74%_86%)] transition-transform group-hover:translate-x-0.5">
                      ♀ →
                    </span>
                  </div>
                </div>
              </Link>

              {/* Category 3: Gifts Under ₹2,000 */}
              <Link
                href={GIFTS_HREF}
                className="group relative flex h-[230px] w-[76vw] max-w-[290px] shrink-0 snap-start flex-col justify-end overflow-hidden border border-border/85 bg-secondary shadow-[0_12px_30px_-22px_rgba(23,20,18,0.32)] transition-all duration-300 hover:border-[var(--color-gold)] sm:h-[220px] sm:w-auto sm:max-w-none lg:col-span-2 lg:h-full"
              >
                <img
                  src="/sections/gifts-under-2000.jpg"
                  alt="Luxury champagne velvet jewelry gift box with 18k gold studs, fine chain, and sleek band"
                  loading="eager"
                  className="absolute inset-0 h-full w-full object-cover object-center brightness-105 transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1a1511]/82 via-[#1a1511]/28 to-transparent lg:bg-gradient-to-r lg:from-[#1a1511]/80 lg:via-[#1a1511]/38 lg:to-transparent"
                />

                <div className="relative z-10 flex w-full flex-col justify-end gap-1 p-3.5 sm:p-4 lg:flex-row lg:items-end lg:justify-between lg:p-5">
                  <div>
                    <span className="inline-flex items-center rounded-full border border-[hsl(40_68%_78%)]/60 bg-[#1a1511]/55 px-2.5 py-0.5 text-[9.5px] font-bold tracking-[0.14em] text-[hsl(40_76%_86%)] uppercase backdrop-blur-xs">
                      Gifts Under ₹2K
                    </span>
                    <p className="mt-1.5 font-display text-xl leading-tight font-medium text-[#fffdf9] sm:text-2xl">
                      Gifts Under ₹2,000
                    </p>
                    <p className="mt-0.5 hidden text-[11px] text-white/85 lg:block">
                      Everyday keepsakes in anti-tarnish champagne velvet boxes
                    </p>
                  </div>
                  <span className="mt-1 inline-flex w-fit shrink-0 items-center rounded-control bg-[#fffdf9] px-3.5 py-1.5 text-[10.5px] font-semibold tracking-[0.14em] text-[#171412] uppercase shadow-xs transition-colors group-hover:bg-[hsl(40_62%_86%)] lg:mt-0">
                    Shop Gifts →
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
