import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ShopView from "../../../components/storefront/ShopView";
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
  const decoded = decodeURIComponent(slug);
  const category = await fetchCategoryBySlug(decoded).catch(() => null);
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
  const decoded = decodeURIComponent(slug);
  let category: Category | null = null;
  let products: ProductSummary[] = [];
  let categories: Category[] = [];

  try {
    category = await fetchCategoryBySlug(decoded);
    if (category) {
      [products, categories] = await Promise.all([
        fetchProductsByCategory(category.id, { limit: 24 }),
        fetchCategories(),
      ]);
    }
  } catch {
    category = null;
  }

  if (!category) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-8 lg:py-10">
      <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/shop" className="hover:text-foreground">Shop</Link>
        {category.breadcrumbs.map((b) => (
          <span key={b.id} className="inline-flex items-center gap-2">
            <span aria-hidden="true">/</span>
            <Link href={`/category/${encodeURIComponent(b.slug)}`} className="hover:text-foreground">
              {b.name}
            </Link>
          </span>
        ))}
        <span aria-hidden="true">/</span>
        <span className="text-foreground">{category.name}</span>
      </nav>

      <div className="mb-8 grid items-center gap-6 border border-border/75 bg-secondary/50 p-6 sm:p-8 md:grid-cols-12">
        <div className="space-y-2 md:col-span-8">
          <p className="eyebrow">Curated Category</p>
          <h1 className="font-display text-4xl font-medium text-foreground sm:text-5xl">
            {category.name}
          </h1>
          {category.description && (
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {category.description}
            </p>
          )}
        </div>
        {category.imageUrl && (
          <div className="hidden overflow-hidden border border-border md:col-span-4 md:block">
            <img
              {...imgAttrs(category.imageUrl, "320px")}
              alt={category.name}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        )}
      </div>

      <ShopView
        initialProducts={products.length ? products : undefined}
        initialCategories={categories.length ? categories : undefined}
        initialCategoryId={category.id}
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
