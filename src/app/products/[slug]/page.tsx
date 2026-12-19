import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductDetailView from "../../../components/storefront/ProductDetailView";
import { fetchProductBySlug } from "../../../wix/storefront/catalog";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);
  const product = await fetchProductBySlug(decoded).catch(() => null);
  if (!product) {
    return { title: "Piece Not Found" };
  }
  return {
    title: product.name,
    description: `${product.name} — ${product.price}. Handcrafted fine jewelry at Niara Jewels.`,
  };
}

async function ProductLoader({ slug }: { slug: string }) {
  const decoded = decodeURIComponent(slug);
  const product = await fetchProductBySlug(decoded).catch(() => null);
  if (!product) {
    notFound();
  }
  return <ProductDetailView initial={product} />;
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
