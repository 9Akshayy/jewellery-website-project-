import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import type { Metadata } from "next";
import ProductDetailView from "../../../components/storefront/ProductDetailView";
import { isSilverProduct } from "../../../lib/silver-utils";
import {
  fetchProductBySlug,
  fetchProducts,
  fetchProductsByCategory,
} from "../../../wix/storefront/catalog";
import type { ProductDetail, ProductSummary } from "../../../wix/storefront/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);
  const product = await fetchProductBySlug(decoded).catch(() => null);
  if (!product || !isSilverProduct(product)) {
    return { title: "Piece Not Found" };
  }
  return {
    title: product.name,
    description: `${product.name} — ${product.price}. Pure 925 Sterling Silver jewellery at Niara Jewels.`,
  };
}

/** Filters out current piece, anklets, and non-silver items from recommendations. */
function filterRecommendations(items: ProductSummary[], currentId: string): ProductSummary[] {
  const seen = new Set<string>([currentId]);
  const out: ProductSummary[] = [];
  for (const item of items) {
    if (seen.has(item.id)) continue;
    if (!isSilverProduct(item)) continue;
    seen.add(item.id);
    out.push(item);
  }
  return out;
}

async function fetchRecommendations(product: ProductDetail) {
  const primaryCatId = product.categoryIds[0];
  const [sameCat, generalCatalog] = await Promise.all([
    primaryCatId
      ? fetchProductsByCategory(primaryCatId, { limit: 12 }).catch(() => [] as ProductSummary[])
      : Promise.resolve([] as ProductSummary[]),
    fetchProducts({ limit: 20 }).catch(() => [] as ProductSummary[]),
  ]);

  const youMayAlsoLike = filterRecommendations(
    [...sameCat, ...generalCatalog],
    product.id
  ).slice(0, 4);

  // Frequently Bought Together prioritizes complementary categories (different from primary category)
  const likeIds = new Set(youMayAlsoLike.map((p) => p.id));
  const complementary = filterRecommendations(generalCatalog, product.id).filter(
    (item) => !likeIds.has(item.id)
  );
  const frequentlyBoughtWith = (complementary.length >= 2
    ? complementary
    : filterRecommendations([...generalCatalog, ...sameCat], product.id)
  ).slice(0, 2);

  return { frequentlyBoughtWith, youMayAlsoLike };
}

async function ProductLoader({ slug }: { slug: string }) {
  await connection();
  const decoded = decodeURIComponent(slug);
  const product = await fetchProductBySlug(decoded).catch(() => null);
  if (!product || !isSilverProduct(product)) {
    notFound();
  }
  const { frequentlyBoughtWith, youMayAlsoLike } = await fetchRecommendations(product);

  return (
    <ProductDetailView
      initial={product}
      frequentlyBoughtWith={frequentlyBoughtWith}
      youMayAlsoLike={youMayAlsoLike}
    />
  );
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="aspect-square animate-pulse bg-secondary md:col-span-7" />
            <div className="space-y-4 md:col-span-5">
              <div className="h-6 w-1/3 animate-pulse bg-secondary" />
              <div className="h-12 w-3/4 animate-pulse bg-secondary" />
              <div className="h-32 animate-pulse bg-secondary" />
            </div>
          </div>
        </div>
      }
    >
      <ProductRouteResolver params={params} />
    </Suspense>
  );
}

async function ProductRouteResolver({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProductLoader slug={slug} />;
}
