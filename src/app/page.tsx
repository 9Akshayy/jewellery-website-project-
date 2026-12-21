import { Suspense } from "react";
import Link from "next/link";
import HeroBannerShowcase from "../components/HeroBannerShowcase";
import ProductCard from "../components/ProductCard";
import SubcategoryGrid from "../components/SubcategoryGrid";
import {
  HER_SUBCATEGORIES,
  HIM_SUBCATEGORIES,
  VIRTUAL_COLLECTIONS,
} from "../lib/curated-collections";
import { imgAttrs } from "../wix/media";
import { fetchCategories, fetchProductsByCategory } from "../wix/storefront/catalog";
import type { Category, ProductSummary } from "../wix/storefront/types";

const ATELIER_IMAGE =
  "https://static.wixstatic.com/media/ac8726_21b9f64d2572477387ad65f95a6c9607~mv2.jpg";
const MINI_MANGALSUTRA_IMAGE = "/sections/mini-mangalsutra.jpg";

async function HomeLiveSections() {
  let categories: Category[] = [];
  try {
    categories = await fetchCategories();
  } catch {
    categories = [];
  }

  const byName = new Map(categories.map((c) => [c.name.toLowerCase(), c]));

  const earringsCat = byName.get("earrings");
  const necklacesCat = byName.get("necklaces");
  const ringsCat = byName.get("rings");
  const braceletsCat = byName.get("bracelets");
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

  const silhouetteCards = [
    {
      name: "Earrings",
      href: "/category/earrings",
      count: earringsCat?.productCount ?? 12,
      imageUrl: "/sections/earrings-jhumka.jpg",
    },
    {
      name: "Necklaces",
      href: "/category/necklaces",
      count: necklacesCat?.productCount ?? 10,
      imageUrl: "/sections/necklace-emerald.jpg",
    },
    {
      name: "Rings",
      href: "/category/rings",
      count: ringsCat?.productCount ?? 8,
      imageUrl: "/sections/ring-solitaire.jpg",
    },
    {
      name: "Bracelets",
      href: "/category/bracelets",
      count: braceletsCat?.productCount ?? 6,
      imageUrl: "/sections/bracelet-cuff.jpg",
    },
    {
      name: "Mini Mangalsutras",
      href: "/category/mini-mangalsutras",
      count: miniMangalsutras.length || null,
      tag: "Coming Soon",
      imageUrl: MINI_MANGALSUTRA_IMAGE,
    },
    {
      name: "HIM",
      href: "/category/him",
      count: HIM_SUBCATEGORIES.length,
      subtitle: "4 Subcategories",
      imageUrl: "/sections/ring-stack.jpg",
    },
  ];

  return (
    <>
      {/* 1. Browse by Silhouette (Earrings, Necklaces, Rings, Bracelets, Mini Mangalsutras, HIM) */}
      <section className="mx-auto max-w-[1440px] px-4 py-8 sm:px-8 lg:py-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
          <div>
            <p className="eyebrow">The House Assortment</p>
            <h2 className="mt-1 font-display text-3xl font-medium text-foreground sm:text-4xl">
              Browse by Silhouette
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs font-semibold tracking-[0.16em] text-foreground uppercase underline-offset-4 hover:text-[var(--color-gold)] hover:underline"
          >
            View all designs →
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {silhouetteCards.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="group relative flex flex-col overflow-hidden border border-border/80 bg-background p-2.5 transition-all duration-300 hover:border-[var(--color-gold)]/80 hover:shadow-[0_12px_30px_-20px_rgba(23,20,18,0.22)]"
            >
              <div className="aspect-square w-full overflow-hidden bg-secondary">
                <img
                  src={cat.imageUrl}
                  alt={`${cat.name} collection`}
                  loading="lazy"
                  className="h-full w-full object-cover brightness-105 transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-2 px-0.5 pb-1">
                <span className="font-display text-lg font-medium text-foreground group-hover:text-[var(--color-gold)]">
                  {cat.name}
                </span>
                {cat.tag ? (
                  <span className="text-[9.5px] font-semibold tracking-[0.08em] text-[var(--color-gold)] uppercase">
                    {cat.tag}
                  </span>
                ) : cat.subtitle ? (
                  <span className="text-[10px] font-medium text-muted-foreground uppercase">
                    4 edits
                  </span>
                ) : typeof cat.count === "number" ? (
                  <span className="text-[11px] font-medium text-muted-foreground tabular-nums">
                    {cat.count}
                  </span>
                ) : null}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ─── MIDDLE FEATURED TRIO: SHOP FOR HER · SHOP FOR HIM · GIFTS UNDER ₹2,000 ─── */}

      {/* 2A. HER – Women's Jewellery Categories */}
      <section className="border-y border-border/75 bg-secondary/45 py-10 lg:py-12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
            <div>
              <p className="eyebrow">HER · Women&apos;s Jewellery Categories</p>
              <h2 className="mt-1 font-display text-3xl font-medium text-foreground sm:text-4xl">
                Shop for Her
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
                Luminous 18k gold vermeil designs across Rings, Earrings, Chains &amp; Necklaces,
                Mini Mangalsutras – 18K Gold Plated (Coming Soon), and Bracelets.
              </p>
            </div>
            <Link
              href="/category/her"
              className="rounded-control bg-primary px-5 py-2.5 text-xs font-semibold tracking-[0.16em] text-primary-foreground uppercase transition-opacity hover:opacity-90"
            >
              Explore HER Collection →
            </Link>
          </div>

          <div className="mb-6 grid items-center gap-6 overflow-hidden border border-border/85 bg-background p-4 shadow-2xs sm:p-5 lg:grid-cols-12">
            <div className="overflow-hidden border border-border bg-secondary/35 p-1.5 lg:col-span-6">
              <img
                src="/sections/new-arrivals.jpg"
                alt="Shop for Her — 18k gold twisted hoops, pearl drop earrings, and solitaire pendant"
                loading="lazy"
                className="aspect-[16/9] w-full object-cover brightness-105"
              />
            </div>
            <div className="space-y-3 lg:col-span-6 lg:pl-4">
              <p className="eyebrow">Grace Reimagined · Curated Feminine Silhouettes</p>
              <h3 className="font-display text-2xl font-medium text-foreground sm:text-3xl">
                Fluid Gold Forms &amp; Modern Heirloom Pieces
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Crafted in warm 18k gold vermeil over hallmarked 925 sterling silver — from delicate
                stacking rings and architectural earrings to layered chains, dainty bracelets, and
                our upcoming 18K gold-plated Mini Mangalsutras capsule.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {HER_SUBCATEGORIES.map((sub) => (
                  <Link
                    key={sub.name}
                    href={sub.href}
                    className="inline-flex items-center gap-1.5 rounded-control border border-border bg-secondary/50 px-3 py-1 text-[11px] font-medium tracking-[0.08em] text-foreground uppercase transition-colors hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
                  >
                    <span>{sub.name}</span>
                    {sub.comingSoon && (
                      <span className="rounded-full bg-[var(--color-gold-soft)] px-1.5 py-0.5 text-[9px] font-semibold text-[var(--color-gold)]">
                        Coming Soon
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Dedicated 5 HER Subcategory Visual Cards */}
          <SubcategoryGrid items={HER_SUBCATEGORIES} eyebrowPrefix="HER " />

          {herProducts.length > 0 && (
            <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {herProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 2B. Shop for Him (HIM Category + 4 Subcategories: Chains, Rings, Ear Studs, Bracelets) */}
      <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 lg:py-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
          <div>
            <p className="eyebrow">HIM · Architectural Essentials</p>
            <h2 className="mt-1 font-display text-3xl font-medium text-foreground sm:text-4xl">
              Shop for Him
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
              Clean proportions and tactile weight across Chains, Rings, Ear Studs, and Bracelets.
            </p>
          </div>
          <Link
            href="/category/him"
            className="rounded-control border border-primary px-5 py-2.5 text-xs font-semibold tracking-[0.16em] text-foreground uppercase transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Explore HIM Collection →
          </Link>
        </div>

        {/* Dedicated 4 HIM Subcategories */}
        <SubcategoryGrid items={HIM_SUBCATEGORIES} eyebrowPrefix="HIM " />

        {himProducts.length > 0 && (
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {himProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* 2C. Gifts Under ₹2,000 */}
      {giftsUnder2k.length > 0 && (
        <section className="border-y border-border/75 bg-secondary/55 py-10 lg:py-12">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
            <div className="mb-6 grid items-center gap-6 overflow-hidden border border-border/85 bg-background p-4 shadow-2xs sm:p-6 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-5 lg:pr-4">
                <p className="eyebrow">Effortless Gifting · Velvet Keepsake Box</p>
                <h2 className="font-display text-3xl font-medium text-foreground sm:text-4xl">
                  Gifts Under ₹2,000
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Refined everyday keepsakes — bezel studs, delicate chain bracelets, and sleek
                  vermeil bands presented in anti-tarnish champagne velvet.
                </p>
                <div className="pt-1">
                  <Link
                    href={`/category/${encodeURIComponent("gifts-under-₹2000")}`}
                    className="inline-block rounded-control bg-primary px-6 py-2.5 text-xs font-semibold tracking-[0.16em] text-primary-foreground uppercase transition-opacity hover:opacity-90"
                  >
                    Shop Gifts Under ₹2,000 →
                  </Link>
                </div>
              </div>
              <div className="overflow-hidden border border-border bg-secondary/35 p-1.5 lg:col-span-7">
                <img
                  src="/sections/gifts-under-2000.jpg"
                  alt="Champagne velvet jewelry gift box with gold studs, fine chain, and sleek ring on travertine"
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover brightness-105"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {giftsUnder2k.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. Mini Mangalsutras Editorial Spotlight */}
      {miniMangalsutras.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 lg:py-12">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
            <div>
              <div className="flex items-center gap-2">
                <p className="eyebrow">Modern Heritage</p>
                <span className="inline-flex items-center rounded-full border border-[var(--color-gold)]/60 bg-[var(--color-gold-soft)] px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-[var(--color-gold)] uppercase">
                  Coming Soon
                </span>
              </div>
              <h2 className="mt-1 font-display text-3xl font-medium text-foreground sm:text-4xl">
                Mini Mangalsutras – 18K Gold Plated
              </h2>
            </div>
            <Link
              href="/category/mini-mangalsutras"
              className="text-xs font-semibold tracking-[0.16em] text-foreground uppercase underline-offset-4 hover:text-[var(--color-gold)] hover:underline"
            >
              Preview Capsule →
            </Link>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {miniMangalsutras.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* 4. New Arrivals & Bestsellers */}
      {newArrivals.length > 0 && (
        <section className="border-t border-border/75 bg-secondary/35 py-10 lg:py-12">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
              <div>
                <p className="eyebrow">Just Unboxed</p>
                <h2 className="mt-1 font-display text-3xl font-medium text-foreground sm:text-4xl">
                  New Arrivals
                </h2>
              </div>
              <Link
                href="/category/new-arrivals"
                className="text-xs font-semibold tracking-[0.16em] text-foreground uppercase underline-offset-4 hover:text-[var(--color-gold)] hover:underline"
              >
                Explore New Arrivals →
              </Link>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {newArrivals.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {bestsellers.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 lg:py-12">
          <div className="mb-6 grid items-center gap-6 overflow-hidden border border-border/80 bg-secondary/40 p-4 sm:p-6 lg:grid-cols-12">
            <div className="overflow-hidden border border-border bg-background p-1.5 lg:col-span-7">
              <img
                src="/sections/bestsellers.jpg"
                alt="Bestselling layered coin necklace, freshwater pearl chandbali earrings, and tennis bracelet"
                loading="lazy"
                className="aspect-[16/9] w-full object-cover brightness-105"
              />
            </div>
            <div className="space-y-3 lg:col-span-5 lg:pl-4">
              <p className="eyebrow">Signature Icons</p>
              <h2 className="font-display text-3xl font-medium text-foreground sm:text-4xl">
                Bestsellers
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                The house signatures returned to season after season — from statement pearl
                chandbalis and medallion chains to articulated tennis silhouettes.
              </p>
              <div className="pt-1">
                <Link
                  href="/category/bestsellers"
                  className="inline-block rounded-control bg-primary px-6 py-2.5 text-xs font-semibold tracking-[0.16em] text-primary-foreground uppercase transition-opacity hover:opacity-90"
                >
                  View all Bestsellers →
                </Link>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {bestsellers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

function HomeSectionsSkeleton() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="aspect-square animate-pulse bg-secondary" />
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div>
      {/* Full-Bleed Flagship Editorial Hero Banner */}
      <HeroBannerShowcase />

      {/* Crisp House Assortment Bar */}
      <section className="border-b border-border bg-secondary/45">
        <div className="mx-auto max-w-[1440px] px-4 py-4 sm:px-8">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { name: "Earrings", count: "12 →", href: "/category/earrings" },
              { name: "Necklaces", count: "10 →", href: "/category/necklaces" },
              { name: "Rings", count: "8 →", href: "/category/rings" },
              { name: "Bracelets", count: "6 →", href: "/category/bracelets" },
              { name: "Mini Mangalsutras", count: "Shop →", href: "/category/mini-mangalsutras" },
              { name: "HIM", count: "4 edits →", href: "/category/him" },
            ].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="group flex items-baseline justify-between border border-border/80 bg-background px-3.5 py-2.5 transition-colors hover:border-[var(--color-gold)]"
              >
                <span className="font-display text-base font-medium text-foreground group-hover:text-[var(--color-gold)]">
                  {item.name}
                </span>
                <span className="text-[11px] font-medium text-muted-foreground tabular-nums">
                  {item.count}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Suspense fallback={<HomeSectionsSkeleton />}>
        <HomeLiveSections />
      </Suspense>

      {/* Atelier Craft Story — Two-Photo Diptych */}
      <section className="border-t border-border bg-secondary/45">
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-4 py-10 sm:px-8 lg:grid-cols-12 lg:py-12">
          <div className="grid grid-cols-12 gap-3 lg:col-span-6">
            <div className="col-span-7 overflow-hidden border border-border bg-background p-1.5">
              <img
                {...imgAttrs(ATELIER_IMAGE, "(min-width: 1024px) 28vw, 60vw")}
                alt="Jeweler workbench with velvet ring tray, studs, and brass calipers"
                className="aspect-[4/3] h-full w-full object-cover brightness-105"
              />
            </div>
            <div className="col-span-5 overflow-hidden border border-border bg-background p-1.5">
              <img
                src="/sections/ring-stack.jpg"
                alt="Stacked 18k brushed gold signet ring and micro-pave eternity bands"
                loading="lazy"
                className="aspect-square h-full w-full object-cover brightness-105"
              />
            </div>
          </div>
          <div className="space-y-5 lg:col-span-6 lg:pl-6">
            <p className="eyebrow">The Niara Jewels Atelier</p>
            <h2 className="font-display text-3xl leading-tight font-medium text-foreground sm:text-4xl">
              Architectural Balance, Hand-Set in Small Batches
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              Every silhouette begins at our bench with tactile weight, fluid articulation, and
              skin-kind alloys. Whether stacking brushed signet rings, gifting a mini mangalsutra,
              or selecting a piece from our HIM edit, every order arrives in anti-tarnish velvet.
            </p>
            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-block rounded-control border border-primary px-7 py-3 text-xs font-semibold tracking-[0.16em] text-foreground uppercase transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                Browse All Categories
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
