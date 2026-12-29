import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import type { Metadata } from "next";
import ShopView from "../../../components/storefront/ShopView";
import SubcategoryGrid from "../../../components/SubcategoryGrid";
import {
  COMING_SOON_COLLECTIONS,
  CURATED_GIFTING_SUBCATEGORIES,
  HER_SUBCATEGORIES,
  HIM_SUBCATEGORIES,
  REMOVED_CATEGORY_SLUGS,
  VIRTUAL_COLLECTIONS,
} from "../../../lib/curated-collections";
import { isSilverProduct } from "../../../lib/silver-utils";
import { imgAttrs } from "../../../wix/media";
import {
  fetchCategories,
  fetchCategoryBySlug,
  fetchProductsByCategory,
} from "../../../wix/storefront/catalog";
import type { Category, ProductSummary } from "../../../wix/storefront/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug).toLowerCase();
  if (REMOVED_CATEGORY_SLUGS.has(decoded)) {
    return { title: "Category Not Found" };
  }
  const virtual = VIRTUAL_COLLECTIONS[decoded];
  if (virtual) {
    return { title: virtual.name, description: virtual.description };
  }
  const category = await fetchCategoryBySlug(decodeURIComponent(slug)).catch(() => null);
  if (!category) {
    return { title: "Category Not Found" };
  }
  return {
    title: category.name,
    description:
      category.description ||
      `Explore ${category.name} handcrafted fine jewelry at Niara Jewels.`,
  };
}

async function CategoryLoader({ slug }: { slug: string }) {
  await connection();
  const decoded = decodeURIComponent(slug);
  const key = decoded.toLowerCase();

  if (REMOVED_CATEGORY_SLUGS.has(key)) {
    notFound();
  }

  let category: Category | null = null;
  let products: ProductSummary[] = [];
  let categories: Category[] = [];

  try {
    categories = await fetchCategories();
    category = await fetchCategoryBySlug(decoded);
    if (category) {
      const fetched = await fetchProductsByCategory(category.id, { limit: 48 });
      products = fetched.filter(isSilverProduct);
    }
  } catch {
    category = null;
  }

  const virtual = !category ? VIRTUAL_COLLECTIONS[key] : undefined;

  if (!category && !virtual) {
    notFound();
  }

  if (virtual) {
    products = await virtual.matchProducts(categories).catch(() => []);
  }

  const SILVER_CATEGORY_BANNERS: Record<string, string> = {
    rings: "/sections/silver-rings.jpg",
    earrings: "/sections/silver-her.jpg",
    necklaces: "/sections/silver-hero-2.jpg",
    bracelets: "/sections/silver-gifts.jpg",
    bestsellers: "/sections/silver-hero-1.jpg",
    "new-arrivals": "/sections/silver-coming-soon.jpg",
    "gifts-under-₹2000": "/sections/silver-gifts.jpg",
    "gifts-under-₹1999": "/sections/silver-gifts.jpg",
    "gifts-under-1999": "/sections/silver-gifts.jpg",
  };
  const displayTitle = category ? category.name : virtual!.name;
  const displayDesc = category ? category.description : virtual!.description;
  const displayImage =
    SILVER_CATEGORY_BANNERS[key] ?? (category ? "/sections/silver-hero-1.jpg" : virtual!.imageUrl);
  const displayEyebrow = virtual ? virtual.eyebrow : "Curated Category";
  const crumbs = category ? category.breadcrumbs : virtual!.breadcrumbs ?? [];
  const isHimSection = key === "him" || key.startsWith("him-");
  const isHerSection = key === "her";
  const isGiftingSection = key === "curated-gifting";
  const isComingSoonPage = key === "coming-soon";

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-8 lg:py-8">
      <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/shop" className="hover:text-foreground">Shop</Link>
        {crumbs.map((b) => (
          <span key={b.id} className="inline-flex items-center gap-2">
            <span aria-hidden="true">/</span>
            <Link href={`/category/${encodeURIComponent(b.slug)}`} className="hover:text-foreground">
              {b.name}
            </Link>
          </span>
        ))}
        <span aria-hidden="true">/</span>
        <span className="text-foreground">{displayTitle}</span>
      </nav>

      <div className="mb-5 grid items-center gap-5 rounded-2xl border border-border/80 bg-secondary/55 p-5 sm:p-6 md:grid-cols-12">
        <div className="space-y-2 md:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="eyebrow">{displayEyebrow}</p>
            {isComingSoonPage && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--color-gold)]/60 bg-background px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-[var(--color-gold)] uppercase">
                Upcoming Launch
              </span>
            )}
          </div>
          <h1 className="font-display text-4xl font-medium text-foreground sm:text-5xl">
            {displayTitle}
          </h1>
          {displayDesc && (
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {displayDesc}
            </p>
          )}
        </div>
        {displayImage && (
          <div className="hidden overflow-hidden rounded-xl border border-border md:col-span-5 md:block">
            {displayImage.startsWith("/") ? (
              <img
                src={displayImage}
                alt={displayTitle}
                className="aspect-[16/9] w-full object-cover"
              />
            ) : (
              <img
                {...imgAttrs(displayImage, "320px")}
                alt={displayTitle}
                className="aspect-[16/9] w-full object-cover"
              />
            )}
          </div>
        )}
      </div>

      {isHerSection && (
        <SubcategoryGrid
          items={HER_SUBCATEGORIES}
          eyebrowPrefix="HER "
          variant="compact"
        />
      )}

      {isHimSection && (
        <SubcategoryGrid
          items={HIM_SUBCATEGORIES}
          eyebrowPrefix="HIM "
          activeSlug={key}
          variant="compact"
        />
      )}

      {isGiftingSection && (
        <div className="mb-10">
          <SubcategoryGrid
            items={CURATED_GIFTING_SUBCATEGORIES}
            eyebrowPrefix="Curated Gifting "
          />
        </div>
      )}

      {isComingSoonPage && (
        <div className="mb-10">
          <SubcategoryGrid
            items={COMING_SOON_COLLECTIONS}
            eyebrowPrefix="Coming Soon "
          />
        </div>
      )}

      <ShopView
        initialProducts={products.length ? products : undefined}
        initialCategories={categories.length ? categories : undefined}
        initialCategoryId={category ? category.id : undefined}
        activeVirtualSlug={virtual ? virtual.slug : undefined}
      />
    </div>
  );
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8">
          <div className="mb-8 h-36 animate-pulse bg-secondary" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-square animate-pulse bg-secondary" />
            ))}
          </div>
        </div>
      }
    >
      <CategoryRouteResolver params={params} />
    </Suspense>
  );
}

async function CategoryRouteResolver({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <CategoryLoader slug={slug} />;
}
