import { Suspense } from "react";
import Link from "next/link";
import HeroBannerShowcase from "../components/HeroBannerShowcase";
import ProductCard from "../components/ProductCard";
import ShopByBondSlider from "../components/ShopByBondSlider";
import ShopHimHerSplitBanner from "../components/ShopHimHerSplitBanner";
import SubcategoryGrid from "../components/SubcategoryGrid";
import {
  HER_SUBCATEGORIES,
  HIM_SUBCATEGORIES,
  VIRTUAL_COLLECTIONS,
} from "../lib/curated-collections";
import { fetchCategories, fetchProductsByCategory } from "../wix/storefront/catalog";
import type { Category, ProductSummary } from "../wix/storefront/types";

const GIFTS_HREF = `/category/${encodeURIComponent("gifts-under-₹2000")}`;

async function HomeLiveSections() {
  let categories: Category[] = [];
  try {
    categories = await fetchCategories();
  } catch {
    categories = [];
  }

  const byName = new Map(categories.map((c) => [c.name.toLowerCase(), c]));
  const newArrivalsCat = byName.get("new arrivals");
  const bestsellersCat = byName.get("bestsellers");
  const giftsCat = byName.get("gifts under ₹2,000");

  const [
    herProducts,
    himProducts,
    giftsUnder2k,
    newArrivals,
    bestsellers,
    miniMangalsutras,
  ] = await Promise.all([
    VIRTUAL_COLLECTIONS.her.matchProducts(categories).then((l) => l.slice(0, 4)).catch(() => [] as ProductSummary[]),
    VIRTUAL_COLLECTIONS.him.matchProducts(categories).then((l) => l.slice(0, 4)).catch(() => [] as ProductSummary[]),
    giftsCat ? fetchProductsByCategory(giftsCat.id, { limit: 4 }).catch(() => []) : Promise.resolve([] as ProductSummary[]),
    newArrivalsCat ? fetchProductsByCategory(newArrivalsCat.id, { limit: 4 }).catch(() => []) : Promise.resolve([] as ProductSummary[]),
    bestsellersCat ? fetchProductsByCategory(bestsellersCat.id, { limit: 4 }).catch(() => []) : Promise.resolve([] as ProductSummary[]),
    VIRTUAL_COLLECTIONS["mini-mangalsutras"].matchProducts(categories).then((l) => l.slice(0, 4)).catch(() => [] as ProductSummary[]),
  ]);

  const silhouetteMedallions = [
    { name: "Earrings", href: "/category/earrings", imageUrl: "/sections/earrings-jhumka.jpg" },
    { name: "Necklaces", href: "/category/necklaces", imageUrl: "/sections/necklace-emerald.jpg" },
    { name: "Rings", href: "/category/rings", imageUrl: "/sections/ring-solitaire.jpg" },
    { name: "Bracelets", href: "/category/bracelets", imageUrl: "/sections/bracelet-cuff.jpg" },
    { name: "Mini Mangalsutras", href: "/category/mini-mangalsutras", imageUrl: "/sections/mini-mangalsutra.jpg" },
    { name: "HIM", href: "/category/him", imageUrl: "/sections/ring-stack.jpg" },
  ];

  return (
    <>
      {/* 1. Circular Medallion Category Strip — Names Only, Zero Square Boxes, Zero Counts */}
      <section aria-label="Browse categories" className="bg-background pt-12 pb-6 lg:pt-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="flex items-end justify-between gap-4 pb-6">
            <div>
              <p className="eyebrow">The House Assortment</p>
              <h2 className="mt-1 font-display text-3xl font-medium text-foreground sm:text-4xl">
                Browse by Silhouette
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs font-semibold tracking-[0.16em] text-primary uppercase underline-offset-4 hover:text-[var(--color-gold)] hover:underline"
            >
              View all designs →
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-x-4 gap-y-6 sm:grid-cols-6 sm:gap-x-6">
            {silhouetteMedallions.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                className="group flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="aspect-square w-full max-w-[138px] overflow-hidden rounded-full bg-secondary shadow-[0_14px_30px_-20px_rgba(22,54,44,0.32)] ring-2 ring-transparent transition-all duration-300 group-hover:ring-[var(--color-gold)]">
                  <img
                    src={cat.imageUrl}
                    alt={`${cat.name} collection`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                  />
                </div>
                <span className="mt-3 font-display text-base font-medium text-foreground transition-colors group-hover:text-[var(--color-gold)] sm:text-lg">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 1B. Uploaded Flagship Split Campaign: Shop for Him & Shop for Her */}
      <ShopHimHerSplitBanner />

      {/* 2. Signature Category Mosaic: Best Sellers · Fresh Drops · Rings (Varied Organic Shapes) */}
      <section aria-label="Featured edits" className="bg-[var(--color-emerald-soft)]/55 py-14 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="mb-8 max-w-2xl">
            <p className="eyebrow">Signature Curations</p>
            <h2 className="mt-1 font-display text-3xl font-medium text-foreground sm:text-4xl lg:text-[2.75rem]">
              Best Sellers, Fresh Drops &amp; Rings
            </h2>
          </div>

          <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-7">
            {/* Fresh Drops — Tall Roman Arch */}
            <Link
              href="/category/new-arrivals"
              className="group relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-t-full rounded-b-3xl bg-[#26342e] p-7 text-[#fbf7f0] shadow-[0_22px_50px_-28px_rgba(22,54,44,0.45)] lg:col-span-4 lg:min-h-[450px]"
            >
              <img
                src="/sections/new-arrivals.jpg"
                alt="Fresh Drops — new 18k gold twisted hoops, pearl drops, and floating pendant"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-106"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f241d]/90 via-[#0f241d]/28 to-transparent"
              />
              <div className="relative z-10 text-center">
                <p className="text-[10.5px] font-bold tracking-[0.2em] text-[#dfc07b] uppercase">
                  Just Unboxed
                </p>
                <h3 className="mt-1 font-display text-3xl font-medium sm:text-4xl">
                  Fresh Drops
                </h3>
                <span className="mt-3 inline-flex items-center rounded-full bg-[#fbf7f0]/95 px-5 py-2 text-[11px] font-bold tracking-[0.15em] text-[#112821] uppercase transition-colors group-hover:bg-[#dfc07b]">
                  Discover New →
                </span>
              </div>
            </Link>

            {/* Right Stack: Expansive Best Sellers (Rounded Landscape) + Sculptural Rings (Pill) */}
            <div className="flex flex-col gap-6 lg:col-span-8 lg:gap-7">
              {/* Best Sellers — Wide Asymmetric Rounded Showcase */}
              <Link
                href="/category/bestsellers"
                className="group relative flex min-h-[250px] flex-1 flex-col justify-end overflow-hidden rounded-[2.25rem] bg-[#162620] p-7 text-[#fbf7f0] shadow-[0_22px_50px_-28px_rgba(22,54,44,0.45)] sm:p-9"
              >
                <img
                  src="/sections/bestsellers.jpg"
                  alt="Best Sellers — layered medallion chains, pearl chandbalis, and tennis bracelet"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-104"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0e211b]/88 via-[#0e211b]/45 to-transparent"
                />
                <div className="relative z-10 max-w-md space-y-2">
                  <p className="text-[10.5px] font-bold tracking-[0.2em] text-[#dfc07b] uppercase">
                    Most Loved House Icons
                  </p>
                  <h3 className="font-display text-3xl font-medium sm:text-5xl">
                    Best Sellers
                  </h3>
                  <p className="text-sm text-[#f2ece1]/90">
                    Enduring silhouettes adored season after season — chandbalis, layered coins, and
                    sculpted tennis sparkle.
                  </p>
                  <span className="mt-2 inline-flex items-center rounded-full bg-[#dfc07b] px-5 py-2 text-[11px] font-bold tracking-[0.15em] text-[#112821] uppercase transition-colors group-hover:bg-[#f2dca4]">
                    Shop Best Sellers →
                  </span>
                </div>
              </Link>

              {/* Rings — Sleek Capsule / Oval Contrast Feature */}
              <Link
                href="/category/rings"
                className="group relative grid items-center gap-6 overflow-hidden rounded-[2.25rem] rounded-tr-[5rem] bg-[#f4e8dc] p-6 transition-all duration-300 hover:shadow-[0_18px_40px_-24px_rgba(22,54,44,0.28)] sm:grid-cols-12 sm:p-7"
              >
                <div className="space-y-2.5 sm:col-span-6 sm:pl-2">
                  <p className="eyebrow">Solitaires · Eternity · Signets</p>
                  <h3 className="font-display text-3xl font-medium text-foreground sm:text-4xl">
                    Rings
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Sculpted bands, oval solitaires, and everyday stackers crafted to catch light
                    from every angle.
                  </p>
                  <span className="mt-1 inline-flex items-center rounded-full bg-primary px-5 py-2 text-[11px] font-bold tracking-[0.15em] text-primary-foreground uppercase transition-colors group-hover:bg-[var(--color-gold)] group-hover:text-[#112821]">
                    Explore Rings →
                  </span>
                </div>
                <div className="overflow-hidden rounded-[4rem] bg-secondary sm:col-span-6">
                  <img
                    src="/sections/ring-solitaire.jpg"
                    alt="18k gold oval solitaire ring resting on sunlit travertine"
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-106"
                  />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Dedicated Horizontally Scrollable Slider: Shop by Bond */}
      <ShopByBondSlider />

      {/* 3B. Luxury Model Editorial Campaigns: Earrings · Necklace · Rings · Everyday Luxury */}
      <section aria-label="Luxury jewellery model campaigns" className="bg-background py-10 lg:py-14">
        <div className="mx-auto max-w-[1440px] space-y-6 px-4 sm:px-8 lg:space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Atelier Lookbook</p>
              <h2 className="mt-1 font-display text-3xl font-medium text-foreground sm:text-4xl lg:text-[2.75rem]">
                Worn With Grace
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs font-semibold tracking-[0.16em] text-primary uppercase underline-offset-4 hover:text-[var(--color-gold)] hover:underline"
            >
              Shop Full Lookbook →
            </Link>
          </div>

          {/* Row A: Earring Collection (Close-up Profile) + Rings Collection (Editorial Hands) */}
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-7">
            {/* Earring Collection */}
            <Link
              href="/category/earrings"
              className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-[2rem] bg-[#36332c] p-7 text-[#fbf7f0] shadow-[0_24px_50px_-28px_rgba(22,54,44,0.4)] sm:min-h-[400px]"
            >
              <img
                src="/sections/campaign-earrings-model.jpg"
                alt="Close-up Indian fashion model wearing 18k gold filigree pearl chandbali drop earrings"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1a1814]/88 via-[#1a1814]/25 to-transparent"
              />
              <div className="relative z-10 max-w-sm space-y-2">
                <p className="text-[10.5px] font-bold tracking-[0.2em] text-[#dfc07b] uppercase">
                  Earring Collection
                </p>
                <h3 className="font-display text-3xl font-medium sm:text-4xl">
                  Sculptural Drops &amp; Chandbalis
                </h3>
                <span className="mt-2 inline-flex items-center rounded-full bg-[#fbf7f0]/95 px-5 py-2 text-[11px] font-bold tracking-[0.15em] text-[#112821] uppercase transition-colors group-hover:bg-[#dfc07b]">
                  Shop Earrings →
                </span>
              </div>
            </Link>

            {/* Rings Collection */}
            <Link
              href="/category/rings"
              className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-[2rem] rounded-tl-[5rem] bg-[#112821] p-7 text-[#fbf7f0] shadow-[0_24px_50px_-28px_rgba(22,54,44,0.4)] sm:min-h-[400px]"
            >
              <img
                src="/sections/campaign-rings-model.jpg"
                alt="Close-up of Indian model hands against emerald silk wearing oval diamond solitaire and eternity band stack"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d211b]/90 via-[#0d211b]/28 to-transparent"
              />
              <div className="relative z-10 max-w-sm space-y-2">
                <p className="text-[10.5px] font-bold tracking-[0.2em] text-[#dfc07b] uppercase">
                  Rings Collection
                </p>
                <h3 className="font-display text-3xl font-medium sm:text-4xl">
                  Statement Solitaires &amp; Stacks
                </h3>
                <span className="mt-2 inline-flex items-center rounded-full bg-[#dfc07b] px-5 py-2 text-[11px] font-bold tracking-[0.15em] text-[#0f241d] uppercase transition-colors group-hover:bg-[#f2dca4]">
                  Shop Rings →
                </span>
              </div>
            </Link>
          </div>

          {/* Row B: Necklace Collection Full-Width Editorial Campaign */}
          <Link
            href="/category/necklaces"
            className="group relative flex min-h-[340px] flex-col justify-center overflow-hidden rounded-[2.25rem] bg-[#261f1a] p-7 text-[#fbf7f0] shadow-[0_26px_56px_-30px_rgba(22,54,44,0.45)] sm:min-h-[440px] sm:p-11 lg:min-h-[500px] lg:p-14"
          >
            <img
              src="/sections/campaign-necklace-model.jpg"
              alt="Elegant Indian model in champagne satin wearing layered 18k gold chains with bezel diamond and pearl pendants"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-[72%_52%] transition-transform duration-700 group-hover:scale-103 lg:object-[right_52%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1d1712]/90 via-[#221b15]/50 to-transparent"
            />
            <div className="relative z-10 max-w-md space-y-3">
              <p className="text-[10.5px] font-bold tracking-[0.2em] text-[#dfc07b] uppercase">
                Necklace Collection
              </p>
              <h3 className="font-display text-3xl leading-[1.06] font-normal sm:text-5xl">
                Layered Chains &amp; Luminous Pearls
              </h3>
              <p className="text-sm leading-relaxed text-[#f2ece1]/90">
                Effortless everyday elegance — box, cable, and herringbone links accented by
                bezel solitaires.
              </p>
              <span className="mt-2 inline-flex items-center rounded-full bg-[#dfc07b] px-6 py-2.5 text-[11px] font-bold tracking-[0.15em] text-[#112821] uppercase transition-colors group-hover:bg-[#f2dca4]">
                Explore Necklaces →
              </span>
            </div>
          </Link>

          {/* Row C: Festive Collection (Two Models) + Everyday Luxury Split */}
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-7">
            <Link
              href="/category/bestsellers"
              className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-[2rem] bg-[#14221d] p-7 text-[#fbf7f0] shadow-[0_24px_50px_-28px_rgba(22,54,44,0.45)] lg:col-span-7 lg:min-h-[410px]"
            >
              <img
                src="/sections/campaign-festive-models.jpg"
                alt="Two glamorous Indian models in sapphire and gold festive sarees wearing Niara chandbalis, layered necklaces, and tennis bracelets"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-[70%_14%] transition-transform duration-700 group-hover:scale-104"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0e1f1a]/92 via-[#0e1f1a]/38 to-transparent"
              />
              <div className="relative z-10 max-w-sm space-y-2">
                <p className="text-[10.5px] font-bold tracking-[0.2em] text-[#dfc07b] uppercase">
                  Festive Collection
                </p>
                <h3 className="font-display text-3xl font-medium sm:text-4xl">
                  Heirloom Glow for Grand Evenings
                </h3>
                <span className="mt-2 inline-flex items-center rounded-full bg-[#dfc07b] px-5 py-2 text-[11px] font-bold tracking-[0.15em] text-[#112821] uppercase transition-colors group-hover:bg-[#f2dca4]">
                  Shop Festive Edit →
                </span>
              </div>
            </Link>

            <Link
              href="/category/new-arrivals"
              className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-t-full rounded-b-[2rem] bg-[#e5d9c8] p-7 text-[#fbf7f0] shadow-[0_24px_50px_-28px_rgba(22,54,44,0.35)] lg:col-span-5 lg:min-h-[410px]"
            >
              <img
                src="/sections/campaign-everyday-model.jpg"
                alt="Chic Indian fashion model in ivory linen blazer wearing minimalist gold twisted hoops, floating pendant, tennis bracelet, and bangle"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-[center_14%] transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#182620]/88 via-[#182620]/25 to-transparent"
              />
              <div className="relative z-10 text-center">
                <p className="text-[10.5px] font-bold tracking-[0.2em] text-[#dfc07b] uppercase">
                  Everyday Luxury
                </p>
                <h3 className="mt-1 font-display text-3xl font-medium">
                  Minimal Gold Essentials
                </h3>
                <span className="mt-3 inline-flex items-center rounded-full bg-[#fbf7f0]/95 px-5 py-2 text-[11px] font-bold tracking-[0.15em] text-[#112821] uppercase transition-colors group-hover:bg-[#dfc07b]">
                  Shop Everyday →
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Promotional Banner — Secret Santa · Festive Gifting Edit (Rich Emerald & Sapphire Contrast) */}
      <section aria-label="Secret Santa festive gifting promotion" className="bg-background px-4 py-6 sm:px-8 lg:py-10">
        <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#0e2620] via-[#153930] to-[#132b3d] text-[#fbf7f0] shadow-[0_28px_60px_-28px_rgba(14,38,32,0.55)]">
          {/* Subtle Warm Gold Shimmer Accent */}
          <div aria-hidden="true" className="animate-gold-shimmer pointer-events-none absolute inset-0" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#dfc07b]/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-[#2c6d8c]/25 blur-3xl"
          />

          <div className="relative z-10 grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:gap-10 lg:p-14">
            <div className="space-y-4 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#dfc07b]/18 px-4 py-1.5 text-[10.5px] font-bold tracking-[0.2em] text-[#dfc07b] uppercase">
                <span aria-hidden="true">✦</span>
                <span>Secret Santa · Festive Gifting Edit</span>
              </div>

              <h2 className="font-display text-4xl leading-[1.06] font-normal italic sm:text-5xl lg:text-[3.5rem]">
                Wrapped in Emerald &amp; Gold
              </h2>

              <p className="max-w-lg text-sm leading-relaxed text-[#e6dfd1]/92 sm:text-base">
                Surprise someone special with radiant keepsakes nestled in anti-tarnish champagne
                velvet — curated for Secret Santa exchanges, celebrations, and unforgettable
                unboxings under ₹2,000.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={GIFTS_HREF}
                  className="inline-flex items-center rounded-full bg-[#dfc07b] px-7 py-3 text-[11.5px] font-bold tracking-[0.16em] text-[#0e2620] uppercase shadow-sm transition-colors hover:bg-[#f2dca4]"
                >
                  Shop Gifts Under ₹2,000
                </Link>
                <Link
                  href="/category/curated-gifting"
                  className="text-[11.5px] font-semibold tracking-[0.16em] text-[#fbf7f0] uppercase underline-offset-4 transition-colors hover:text-[#dfc07b] hover:underline"
                >
                  Explore Curated Gifting →
                </Link>
              </div>
            </div>

            {/* Creative Layered Organic Photo Composition */}
            <div className="relative flex items-center justify-center lg:col-span-6">
              <div className="grid w-full max-w-lg grid-cols-12 items-center gap-3 sm:gap-4">
                <div className="col-span-7 overflow-hidden rounded-t-full rounded-b-3xl shadow-2xl">
                  <img
                    src="/sections/gifts-under-2000.jpg"
                    alt="Champagne velvet gift box holding sparkling gold studs and fine chain"
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
                  <div className="overflow-hidden rounded-[2rem] shadow-xl">
                    <img
                      src="/sections/promo-choker.jpg"
                      alt="18k gold diamond tennis choker on bust"
                      loading="lazy"
                      className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <div className="overflow-hidden rounded-full shadow-xl">
                    <img
                      src="/sections/bond-onyx-bar.jpg"
                      alt="Modern onyx bead and diamond bar bracelet"
                      loading="lazy"
                      className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Shop for Her — Blush Travertine Surface + Arch Subcategories + Borderless Products */}
      <section className="mt-8 bg-[var(--color-blush)]/75 py-14 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">HER · Women&apos;s Jewellery</p>
              <h2 className="mt-1 font-display text-3xl font-medium text-foreground sm:text-4xl lg:text-[2.75rem]">
                Shop for Her
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground sm:text-base">
                Fluid 18K gold vermeil silhouettes across Rings, Earrings, Chains &amp; Necklaces,
                Mini Mangalsutras – 18K Gold Plated, and Bracelets.
              </p>
            </div>
            <Link
              href="/category/her"
              className="rounded-full bg-primary px-6 py-2.5 text-[11.5px] font-bold tracking-[0.16em] text-primary-foreground uppercase transition-colors hover:bg-[var(--color-gold)] hover:text-[#112821]"
            >
              Explore HER Collection →
            </Link>
          </div>

          <SubcategoryGrid items={HER_SUBCATEGORIES} eyebrowPrefix="HER " shape="arch" />

          {herProducts.length > 0 && (
            <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-7">
              {herProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6. Shop for Him — Sage Emerald Mist Surface + Soft Rounded Subcategories + Borderless Products */}
      <section className="bg-[var(--color-emerald-soft)]/80 py-14 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">HIM · Architectural Essentials</p>
              <h2 className="mt-1 font-display text-3xl font-medium text-foreground sm:text-4xl lg:text-[2.75rem]">
                Shop for Him
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground sm:text-base">
                Clean proportions and tactile weight across Chains, Rings, Ear Studs, and Bracelets.
              </p>
            </div>
            <Link
              href="/category/him"
              className="rounded-full bg-primary px-6 py-2.5 text-[11.5px] font-bold tracking-[0.16em] text-primary-foreground uppercase transition-colors hover:bg-[var(--color-gold)] hover:text-[#112821]"
            >
              Explore HIM Collection →
            </Link>
          </div>

          <SubcategoryGrid items={HIM_SUBCATEGORIES} eyebrowPrefix="HIM " shape="rounded" />

          {himProducts.length > 0 && (
            <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-7">
              {himProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 7. Mini Mangalsutras – 18K Gold Plated Spotlight (Seamless Ivory Band) */}
      {miniMangalsutras.length > 0 && (
        <section className="bg-background py-14 lg:py-16">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Modern Heritage</p>
                <h2 className="mt-1 font-display text-3xl font-medium text-foreground sm:text-4xl">
                  Mini Mangalsutras – 18K Gold Plated
                </h2>
              </div>
              <Link
                href="/category/mini-mangalsutras"
                className="text-xs font-semibold tracking-[0.16em] text-primary uppercase underline-offset-4 hover:text-[var(--color-gold)] hover:underline"
              >
                Explore Capsule →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-7">
              {miniMangalsutras.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Gifts Under ₹2,000 Curated Row (Warm Champagne Secondary Band) */}
      {giftsUnder2k.length > 0 && (
        <section className="bg-secondary/60 py-14 lg:py-16">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Everyday Luxury · Velvet Keepsake Box</p>
                <h2 className="mt-1 font-display text-3xl font-medium text-foreground sm:text-4xl">
                  Gifts Under ₹2,000
                </h2>
              </div>
              <Link
                href={GIFTS_HREF}
                className="text-xs font-semibold tracking-[0.16em] text-primary uppercase underline-offset-4 hover:text-[var(--color-gold)] hover:underline"
              >
                View All Gifts →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-7">
              {giftsUnder2k.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. New Arrivals & Bestsellers Seamless Rows */}
      {newArrivals.length > 0 && (
        <section className="bg-background py-14 lg:py-16">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Just Arrived</p>
                <h2 className="mt-1 font-display text-3xl font-medium text-foreground sm:text-4xl">
                  New Arrivals
                </h2>
              </div>
              <Link
                href="/category/new-arrivals"
                className="text-xs font-semibold tracking-[0.16em] text-primary uppercase underline-offset-4 hover:text-[var(--color-gold)] hover:underline"
              >
                Explore New Arrivals →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-7">
              {newArrivals.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {bestsellers.length > 0 && (
        <section className="bg-[var(--color-emerald-soft)]/50 py-14 lg:py-16">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Signature Icons</p>
                <h2 className="mt-1 font-display text-3xl font-medium text-foreground sm:text-4xl">
                  Bestsellers
                </h2>
              </div>
              <Link
                href="/category/bestsellers"
                className="text-xs font-semibold tracking-[0.16em] text-primary uppercase underline-offset-4 hover:text-[var(--color-gold)] hover:underline"
              >
                View All Bestsellers →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-7">
              {bestsellers.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function HomeSectionsSkeleton() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8">
      <div className="grid grid-cols-3 gap-6 sm:grid-cols-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="mx-auto aspect-square w-full max-w-[138px] animate-pulse rounded-full bg-secondary" />
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div>
      {/* Seamless Full-Bleed Editorial Hero Banner Slideshow */}
      <HeroBannerShowcase />

      <Suspense fallback={<HomeSectionsSkeleton />}>
        <HomeLiveSections />
      </Suspense>

      {/* Atelier Craft Story — Organic Oval + Rounded Diptych */}
      <section className="bg-[var(--color-blush)]/65 py-14 lg:py-16">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 sm:px-8 lg:grid-cols-12">
          <div className="grid grid-cols-12 items-center gap-4 lg:col-span-6">
            <div className="col-span-7 overflow-hidden rounded-[2.25rem] shadow-[0_18px_40px_-24px_rgba(22,54,44,0.3)]">
              <img
                src="/sections/atelier-craft.jpg"
                alt="Jeweler workbench with velvet ring tray, studs, and brass calipers"
                loading="lazy"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
            <div className="col-span-5 overflow-hidden rounded-t-full rounded-b-3xl shadow-[0_18px_40px_-24px_rgba(22,54,44,0.3)]">
              <img
                src="/sections/solitaire-pendant.jpg"
                alt="18k gold solitaire pendant resting on carved stone pedestal"
                loading="lazy"
                className="aspect-[4/5] h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="space-y-5 lg:col-span-6 lg:pl-8">
            <p className="eyebrow">The Niara Jewels Atelier</p>
            <h2 className="font-display text-3xl leading-tight font-medium text-foreground sm:text-4xl lg:text-[2.65rem]">
              Architectural Balance, Hand-Set in Small Batches
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              Every silhouette begins at our bench with tactile weight, fluid articulation, and
              hallmarked 925 sterling silver plated in radiant 18K gold. Whether gifting a modern
              mini mangalsutra, celebrating a bond, or choosing a piece for him, every order arrives
              in anti-tarnish champagne velvet.
            </p>
            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center rounded-full bg-primary px-8 py-3 text-xs font-bold tracking-[0.16em] text-primary-foreground uppercase transition-colors hover:bg-[var(--color-gold)] hover:text-[#112821]"
              >
                Browse All Categories →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
