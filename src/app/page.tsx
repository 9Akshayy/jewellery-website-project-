import { Suspense } from "react";
import Link from "next/link";
import DiamondAmbientCanvas from "../components/DiamondAmbientCanvas";
import HeroBannerShowcase from "../components/HeroBannerShowcase";
import ProductCard from "../components/ProductCard";
import { imgAttrs } from "../wix/media";
import { fetchCategories, fetchProductsByCategory } from "../wix/storefront/catalog";
import type { Category, ProductSummary } from "../wix/storefront/types";

const LAB_MACRO_IMAGE =
  "https://static.wixstatic.com/media/ac8726_e7f8c745ada94f9f8f5d93ab97fc61fc~mv2.jpg";
const ATELIER_IMAGE =
  "https://static.wixstatic.com/media/ac8726_21b9f64d2572477387ad65f95a6c9607~mv2.jpg";

const PRIMARY_CATEGORY_ORDER = [
  "Earrings",
  "Necklaces",
  "Rings",
  "Bracelets",
  "Anklets",
  "Lab-Grown Diamonds",
];

const CATEGORY_STUDIO_IMAGE: Record<string, string> = {
  earrings: "/sections/earrings-jhumka.jpg",
  necklaces: "/sections/necklace-emerald.jpg",
  rings: "/sections/ring-solitaire.jpg",
  bracelets: "/sections/bracelet-cuff.jpg",
  anklets:
    "https://static.wixstatic.com/media/ac8726_b48a73fa6fe748a487386f4961c97995~mv2.jpg",
  "lab-grown diamonds":
    "https://static.wixstatic.com/media/ac8726_e7f8c745ada94f9f8f5d93ab97fc61fc~mv2.jpg",
};

async function HomeLiveSections() {
  let categories: Category[] = [];
  try {
    categories = await fetchCategories();
  } catch {
    categories = [];
  }

  const byName = new Map(categories.map((c) => [c.name.toLowerCase(), c]));
  const primaryCategories = PRIMARY_CATEGORY_ORDER.map((n) => byName.get(n.toLowerCase())).filter(
    (c): c is Category => Boolean(c)
  );

  const newArrivalsCat = byName.get("new arrivals");
  const bestsellersCat = byName.get("bestsellers");
  const giftsCat = byName.get("gifts under ₹2,000");
  const labDiamondsCat = byName.get("lab-grown diamonds");

  const [newArrivals, bestsellers, giftsUnder2k, labDiamonds] = await Promise.all([
    newArrivalsCat ? fetchProductsByCategory(newArrivalsCat.id, { limit: 4 }).catch(() => []) : Promise.resolve([] as ProductSummary[]),
    bestsellersCat ? fetchProductsByCategory(bestsellersCat.id, { limit: 4 }).catch(() => []) : Promise.resolve([] as ProductSummary[]),
    giftsCat ? fetchProductsByCategory(giftsCat.id, { limit: 4 }).catch(() => []) : Promise.resolve([] as ProductSummary[]),
    labDiamondsCat ? fetchProductsByCategory(labDiamondsCat.id, { limit: 4 }).catch(() => []) : Promise.resolve([] as ProductSummary[]),
  ]);

  return (
    <>
      {/* 1. Primary Categories Showcase — Distinct Studio Image per Category */}
      {primaryCategories.length > 0 && (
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
              View all 44 designs →
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {primaryCategories.map((cat) => {
              const sectionImage = CATEGORY_STUDIO_IMAGE[cat.name.toLowerCase()];
              return (
                <Link
                  key={cat.id}
                  href={`/category/${encodeURIComponent(cat.slug)}`}
                  className="group relative flex flex-col overflow-hidden border border-border/75 bg-background p-2.5 transition-all duration-300 hover:border-[var(--color-gold)]/70 hover:shadow-[0_12px_30px_-20px_rgba(23,20,18,0.28)]"
                >
                  <div className="aspect-square w-full overflow-hidden bg-secondary">
                    {sectionImage ? (
                      <img
                        src={sectionImage}
                        alt={`${cat.name} collection`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : cat.imageUrl ? (
                      <img
                        {...imgAttrs(cat.imageUrl, "(min-width: 1024px) 16vw, 50vw")}
                        alt={cat.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xs text-muted-foreground uppercase">
                        {cat.name}
                      </div>
                    )}
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-2 px-0.5 pb-1">
                    <span className="font-display text-lg font-medium text-foreground group-hover:text-[var(--color-gold)]">
                      {cat.name}
                    </span>
                    {typeof cat.productCount === "number" && (
                      <span className="text-[11px] font-medium text-muted-foreground tabular-nums">
                        {cat.productCount}
                      </span>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* 2. New Arrivals — Dedicated Editorial Campaign Banner + Live Grid */}
      {newArrivals.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-4 pb-10 sm:px-8 lg:pb-12">
          <div className="mb-6 grid items-center gap-6 overflow-hidden border border-border/80 bg-secondary/45 p-4 sm:p-6 lg:grid-cols-12">
            <div className="overflow-hidden border border-border bg-background p-1.5 lg:col-span-7">
              <img
                src="/sections/new-arrivals.jpg"
                alt="New arrivals 18k gold twisted hoops, baroque pearl drop earrings, and bezel solitaire pendant on travertine"
                loading="lazy"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
            <div className="space-y-3 lg:col-span-5 lg:pl-4">
              <p className="eyebrow">Just Unboxed · Season Edit</p>
              <h2 className="font-display text-3xl font-medium text-foreground sm:text-4xl">
                New Arrivals
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Fresh from the bench — fluid twisted vermeil hoops, baroque freshwater pearls, and
                mirror-cut diamond drops crafted for effortless daily layering.
              </p>
              <div className="pt-1">
                <Link
                  href="/category/new-arrivals"
                  className="inline-block rounded-control bg-primary px-6 py-2.5 text-xs font-semibold tracking-[0.16em] text-primary-foreground uppercase transition-opacity hover:opacity-90"
                >
                  Explore New Arrivals →
                </Link>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {newArrivals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* 3. Obsidian High-Jewelry Lab-Grown Diamonds Feature */}
      <section className="relative overflow-hidden bg-[var(--color-obsidian)] text-[var(--color-primary-foreground)]">
        <DiamondAmbientCanvas tone="dark" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-4 py-10 sm:px-8 lg:py-14">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.2em] text-[hsl(40_62%_70%)] uppercase">
                IGI-Certified Type IIa
              </p>
              <h2 className="font-display text-4xl leading-tight font-medium sm:text-5xl">
                Lab-Grown Diamonds, Cut for Prismatic Fire
              </h2>
              <p className="text-sm leading-relaxed text-white/75 sm:text-base">
                Optically, chemically, and physically identical to mined stones — grown in small
                batches and set in solid 18k white and yellow gold with independent IGI grading.
              </p>
              <div className="pt-2">
                <Link
                  href="/category/lab-grown-diamonds"
                  className="inline-block rounded-control border border-[hsl(40_62%_70%)] bg-[hsl(40_62%_70%)]/12 px-7 py-3 text-xs font-semibold tracking-[0.16em] text-[hsl(40_62%_82%)] uppercase transition-colors hover:bg-[hsl(40_62%_70%)] hover:text-[var(--color-obsidian)]"
                >
                  Shop Lab-Grown Diamonds
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden border border-white/15">
                <img
                  {...imgAttrs(LAB_MACRO_IMAGE, "(min-width: 1024px) 55vw, 100vw")}
                  alt="Emerald-cut and pear-cut lab-grown diamonds on dark obsidian stone"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>

          {labDiamonds.length > 0 && (
            <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {labDiamonds.map((p) => (
                <div key={p.id} className="text-foreground">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Gifts Under ₹2,000 — Dedicated Luxury Keepsake Box Editorial Feature */}
      {giftsUnder2k.length > 0 && (
        <section className="bg-secondary/70 py-10 lg:py-12">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
            <div className="mb-6 grid items-center gap-6 overflow-hidden border border-border/80 bg-background p-4 sm:p-6 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-5 lg:pr-4">
                <p className="eyebrow">Effortless Gifting · Velvet Keepsake Box</p>
                <h2 className="font-display text-3xl font-medium text-foreground sm:text-4xl">
                  Gifts Under ₹2,000
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Fifteen refined everyday keepsakes — bezel studs, satellite bracelets, and sleek
                  vermeil bands presented in anti-tarnish champagne velvet.
                </p>
                <div className="pt-1">
                  <Link
                    href={`/category/${encodeURIComponent("gifts-under-₹2000")}`}
                    className="inline-block rounded-control border border-primary px-6 py-2.5 text-xs font-semibold tracking-[0.16em] text-foreground uppercase transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    Shop all 15 gifts →
                  </Link>
                </div>
              </div>
              <div className="overflow-hidden border border-border bg-secondary/40 p-1.5 lg:col-span-7">
                <img
                  src="/sections/gifts-under-2000.jpg"
                  alt="Champagne velvet jewelry gift box with gold studs, satellite chain, and sleek ring on travertine"
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover"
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

      {/* 5. Bestsellers — Dedicated Heirloom Icons Editorial Feature */}
      {bestsellers.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 lg:py-12">
          <div className="mb-6 grid items-center gap-6 overflow-hidden border border-border/80 bg-secondary/40 p-4 sm:p-6 lg:grid-cols-12">
            <div className="overflow-hidden border border-border bg-background p-1.5 lg:col-span-7">
              <img
                src="/sections/bestsellers.jpg"
                alt="Bestselling layered coin necklace, freshwater pearl chandbali earrings, and diamond tennis bracelet"
                loading="lazy"
                className="aspect-[16/9] w-full object-cover"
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
              { name: "Earrings", count: 12, href: "/category/earrings" },
              { name: "Necklaces", count: 10, href: "/category/necklaces" },
              { name: "Rings", count: 8, href: "/category/rings" },
              { name: "Bracelets", count: 6, href: "/category/bracelets" },
              { name: "Anklets", count: 3, href: "/category/anklets" },
              { name: "Lab-Grown Diamonds", count: 5, href: "/category/lab-grown-diamonds" },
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
                  {item.count} →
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
                alt="Jeweler workbench with velvet ring tray, diamond studs, and brass calipers"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
            <div className="col-span-5 overflow-hidden border border-border bg-background p-1.5">
              <img
                src="/sections/ring-stack.jpg"
                alt="Stacked 18k brushed gold signet ring and micro-pave diamond eternity bands"
                loading="lazy"
                className="aspect-square h-full w-full object-cover"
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
              skin-kind alloys. Whether stacking brushed signet rings or gifting a cathedral
              solitaire, each piece arrives in an anti-tarnish velvet keepsake box.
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
