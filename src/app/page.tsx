import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import HeroBannerShowcase from "../components/HeroBannerShowcase";
import ProductCard from "../components/ProductCard";
import ShopByBondSlider from "../components/ShopByBondSlider";
import SubcategoryGrid from "../components/SubcategoryGrid";
import {
  COMING_SOON_COLLECTIONS,
  HER_SUBCATEGORIES,
  HIM_SUBCATEGORIES,
  VIRTUAL_COLLECTIONS,
} from "../lib/curated-collections";
import { fetchCategories } from "../wix/storefront/catalog";
import type { Category, ProductSummary } from "../wix/storefront/types";

async function HomeLiveSections() {
  await connection();

  let categories: Category[] = [];
  try {
    categories = await fetchCategories();
  } catch {
    categories = [];
  }

  const [
    giftsUnder1999,
    herProducts,
    himProducts,
    comingSoonProducts,
  ] = await Promise.all([
    VIRTUAL_COLLECTIONS["gifts-under-1999"].matchProducts(categories).then((l) => l.slice(0, 4)).catch(() => [] as ProductSummary[]),
    VIRTUAL_COLLECTIONS.her.matchProducts(categories).then((l) => l.slice(0, 4)).catch(() => [] as ProductSummary[]),
    VIRTUAL_COLLECTIONS.him.matchProducts(categories).then((l) => l.slice(0, 4)).catch(() => [] as ProductSummary[]),
    VIRTUAL_COLLECTIONS["coming-soon"].matchProducts(categories).then((l) => l.slice(0, 4)).catch(() => [] as ProductSummary[]),
  ]);

  const silhouetteMedallions = [
    { name: "Earrings", href: "/category/earrings", imageUrl: "/sections/silver-her.jpg" },
    { name: "Chains", href: "/category/necklaces", imageUrl: "/sections/silver-hero-2.jpg" },
    { name: "Rings", href: "/category/rings", imageUrl: "/sections/silver-rings.jpg" },
    { name: "Bracelets", href: "/category/bracelets", imageUrl: "/sections/silver-gifts.jpg" },
    { name: "HIM", href: "/category/him", imageUrl: "/sections/silver-him.jpg" },
    { name: "Coming Soon", href: "/category/coming-soon", imageUrl: "/sections/silver-coming-soon.jpg" },
  ];

  return (
    <>
      {/* 1. Circular Medallions — Pure 925 Silver Silhouettes Only (Zero Counts) */}
      <section aria-label="Browse silver categories" className="bg-background pt-6 pb-6 lg:pt-8 lg:pb-8">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="flex items-end justify-between gap-4 pb-6">
            <div>
              <p className="eyebrow">Pure 925 Sterling Silver</p>
              <h2 className="mt-1 font-display text-3xl font-medium text-foreground sm:text-4xl">
                Browse by Silhouette
              </h2>
            </div>
            <Link
              href="/search"
              className="text-xs font-semibold tracking-[0.16em] text-primary uppercase underline-offset-4 hover:text-[var(--color-gold)] hover:underline"
            >
              Search all silver →
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-x-4 gap-y-6 sm:grid-cols-6 sm:gap-x-6">
            {silhouetteMedallions.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                className="group flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="aspect-square w-full max-w-[138px] overflow-hidden rounded-full bg-secondary shadow-[0_14px_30px_-20px_rgba(18,32,48,0.28)] ring-2 ring-transparent transition-all duration-300 group-hover:ring-[var(--color-gold)]">
                  <img
                    src={cat.imageUrl}
                    alt={`${cat.name} 925 sterling silver collection`}
                    loading="lazy"
                    className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-108 ${
                      cat.name === "HIM" || cat.name === "Earrings" || cat.name === "Chains"
                        ? "object-top"
                        : "object-center"
                    }`}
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

      {/* 2. Dedicated Gifting Collection — Silver Gifts Under ₹1,999 */}
      <section aria-label="Silver gifts under 1999" className="bg-[var(--color-emerald-soft)]/70 py-8 lg:py-10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className={`${giftsUnder1999.length > 0 ? "mb-8 " : ""}grid items-center gap-6 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0e1b2b] via-[#172f49] to-[#243d57] p-6 text-[#f8fafc] shadow-[0_26px_56px_-28px_rgba(14,27,43,0.5)] sm:p-8 lg:grid-cols-12 lg:p-10`}>
            <div className="space-y-4 lg:col-span-5">
              <span className="inline-flex items-center rounded-full bg-[#e6edf5]/18 px-3.5 py-1 text-[10.5px] font-bold tracking-[0.2em] text-[#d5e0ec] uppercase">
                925 Silver Gifting Edit
              </span>
              <h2 className="font-display text-4xl leading-[1.05] font-normal sm:text-5xl">
                Gifts Under ₹1,999
              </h2>
              <p className="text-sm leading-relaxed text-[#d9e2ec] sm:text-base">
                Minimalist sterling silver hoops, delicate box-chain bracelets, and sleek dome
                bands presented in our anti-tarnish slate-blue velvet keepsake box.
              </p>
              <div className="pt-1">
                <Link
                  href="/category/gifts-under-1999"
                  className="inline-flex items-center rounded-full bg-[#e6edf5] px-7 py-3 text-[11.5px] font-bold tracking-[0.16em] text-[#0e1b2b] uppercase transition-colors hover:bg-white"
                >
                  Shop Gifts Under ₹1,999 →
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-[1.75rem] shadow-2xl">
                <img
                  src="/sections/silver-gifts.jpg"
                  alt="Slate-blue velvet gift box with pure 925 sterling silver hoop earrings, bracelet, and dome ring"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>

          {giftsUnder1999.length > 0 && (
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-7">
              {giftsUnder1999.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. HER — Women's Pure 925 Silver Collection */}
      <section className="bg-background py-9 lg:py-11">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">HER · 925 Sterling Silver</p>
              <h2 className="mt-1 font-display text-3xl font-medium text-foreground sm:text-4xl lg:text-[2.75rem]">
                Shop for Her
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground sm:text-base">
                Luminous pure silver rings, sculpted hoops, layered chains, mini mangalsutras, and
                polished bracelets — direct add to cart with zero size hassle.
              </p>
            </div>
            <Link
              href="/category/her"
              className="rounded-full bg-primary px-6 py-2.5 text-[11.5px] font-bold tracking-[0.16em] text-primary-foreground uppercase transition-opacity hover:opacity-90"
            >
              Explore HER Silver →
            </Link>
          </div>

          <SubcategoryGrid items={HER_SUBCATEGORIES} eyebrowPrefix="HER Silver " shape="arch" />

          {herProducts.length > 0 && (
            <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-7">
              {herProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. HIM — Men's Pure 925 Silver Collection */}
      <section className="bg-[var(--color-blush)]/85 py-9 lg:py-11">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">HIM · 925 Sterling Silver</p>
              <h2 className="mt-1 font-display text-3xl font-medium text-foreground sm:text-4xl lg:text-[2.75rem]">
                Shop for Him
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground sm:text-base">
                Architectural curb chains, satin-brushed signet rings, plain silver ear studs, and
                hinged cuffs in pure hallmarked silver.
              </p>
            </div>
            <Link
              href="/category/him"
              className="rounded-full bg-primary px-6 py-2.5 text-[11.5px] font-bold tracking-[0.16em] text-primary-foreground uppercase transition-opacity hover:opacity-90"
            >
              Explore HIM Silver →
            </Link>
          </div>

          <SubcategoryGrid items={HIM_SUBCATEGORIES} eyebrowPrefix="HIM Silver " shape="rounded" />

          {himProducts.length > 0 && (
            <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-7">
              {himProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. Shop by Bond — Horizontally Scrollable Pure Silver Gifting Slider */}
      <ShopByBondSlider />

      {/* 6. Dedicated Coming Soon — Upcoming 925 Silver Products & Collections */}
      <section aria-label="Coming Soon upcoming silver products" className="bg-[#0e1b2b] py-9 text-[#f8fafc] lg:py-11">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6edf5]/15 px-3.5 py-1 text-[10.5px] font-bold tracking-[0.2em] text-[#cdd7e3] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#cdd7e3]" aria-hidden="true" />
                Coming Soon · Upcoming Launches
              </span>
              <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl lg:text-[2.75rem]">
                Upcoming 925 Silver Capsules
              </h2>
              <p className="mt-1.5 max-w-xl text-sm text-[#c6d0dc] sm:text-base">
                Preview our next small-batch releases — heavyweight curb links, sculptural mirror
                hoops, and minimalist stacked bands arriving shortly.
              </p>
            </div>
            <Link
              href="/category/coming-soon"
              className="rounded-full bg-[#e6edf5] px-6 py-2.5 text-[11.5px] font-bold tracking-[0.16em] text-[#0e1b2b] uppercase transition-colors hover:bg-white"
            >
              Preview All Upcoming →
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {COMING_SOON_COLLECTIONS.map((col) => (
              <Link
                key={col.name}
                href={col.href}
                className="group relative flex flex-col overflow-hidden rounded-[2rem] bg-[#16293d] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={col.imageUrl}
                    alt={`${col.name} upcoming 925 sterling silver`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-[#0e1b2b]/88 px-3 py-1 text-[9.5px] font-bold tracking-[0.16em] text-[#d5e0ec] uppercase backdrop-blur-xs">
                    Coming Soon
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-2xl font-medium text-[#f8fafc] group-hover:text-[#cdd7e3]">
                    {col.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#c6d0dc]">{col.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>

          {comingSoonProducts.length > 0 && (
            <div className="mt-10 rounded-[2rem] bg-background p-6 text-foreground sm:p-8">
              <div className="mb-6 flex items-center justify-between gap-4">
                <h3 className="font-display text-2xl font-medium text-foreground">
                  Featured Sterling Silver Pieces
                </h3>
                <Link
                  href="/search"
                  className="text-xs font-semibold tracking-[0.14em] text-primary uppercase hover:underline"
                >
                  Browse All Silver →
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-7">
                {comingSoonProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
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
      {/* 50% Main Silver Advertising Slider + 50% HIM & HER Silver Collection */}
      <HeroBannerShowcase />

      <Suspense fallback={<HomeSectionsSkeleton />}>
        <HomeLiveSections />
      </Suspense>
    </div>
  );
}
