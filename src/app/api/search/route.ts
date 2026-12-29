import { NextResponse } from "next/server";
import { searchCatalog } from "../../../wix/storefront/catalog";
import type { ProductSummary } from "../../../wix/storefront/types";
import { isSilverProduct, scoreProductMatch } from "../../../lib/silver-utils";

/**
 * 60-second in-memory catalog cache for instant, case-insensitive product search
 * and reduced redundant Wix API calls.
 */
let cachedAll: { items: ProductSummary[]; fetchedAt: number } | null = null;
const CACHE_TTL_MS = 60_000;

async function getAllProductsCached(): Promise<ProductSummary[]> {
  const now = Date.now();
  if (cachedAll && now - cachedAll.fetchedAt < CACHE_TTL_MS) {
    return cachedAll.items;
  }
  const { products } = await searchCatalog({ limit: 100 });
  cachedAll = { items: products, fetchedAt: now };
  return products;
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const query = (searchParams.get("q") ?? "").trim();
  const limit = Math.min(Math.max(Number(searchParams.get("limit")) || 24, 1), 60);
  const includeAll = searchParams.get("all") === "true";

  try {
    const all = await getAllProductsCached();
    const pool = includeAll ? all : all.filter(isSilverProduct);

    if (!query) {
      return NextResponse.json({
        query,
        total: pool.length,
        products: pool.slice(0, limit),
      });
    }

    // Strict case-insensitive relevance scoring (UPPERCASE, lowercase, MixedCase)
    const ranked = pool
      .map((product) => ({ product, score: scoreProductMatch(product, query) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score || a.product.name.localeCompare(b.product.name))
      .map((entry) => entry.product);

    return NextResponse.json({
      query,
      total: ranked.length,
      products: ranked.slice(0, limit),
    });
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "Unable to search products right now.",
        products: [],
      },
      { status: 500 }
    );
  }
}
