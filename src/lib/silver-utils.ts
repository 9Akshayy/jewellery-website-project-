import type { ProductSummary } from "../wix/storefront/types";

/** Detects size/length options that are automatically bypassed on silver jewellery products. */
export function isSizeOptionName(name: string): boolean {
  return /\b(size|ring\s*size|chain\s*length|length|wrist|fit|bangle\s*size)\b/i.test(name);
}

/** Blocked Wix image IDs explicitly requested to be removed across the entire website. */
const BLOCKED_IMAGE_PATTERN = /5f827d3fe88949b7bd6bbb62eeb35b02/i;

export function isBlockedImageUrl(url?: string | null): boolean {
  return Boolean(url && BLOCKED_IMAGE_PATTERN.test(url));
}

/**
 * Explicit allowlist of Wix catalog products whose hosted photographs are verified silver.
 * Currently empty because the 27 gold/rose-gold products and the duplicate tennis-bracelet
 * image (5f827d3fe88949b7bd6bbb62eeb35b02) were explicitly removed.
 * Add new Wix product slugs here once verified 925 silver photos are uploaded in Wix Admin.
 */
export const VERIFIED_SILVER_SLUGS = new Set<string>();

/**
 * Excludes explicitly gold, rose-gold, vermeil, diamond, and removed anklet/payal products,
 * plus any unverified legacy gold-photo Wix catalog entries.
 */
const EXCLUDED_NON_SILVER_REGEX =
  /\b(gold|vermeil|diamond|lab\s*diamond|rose\s*gold|yellow\s*gold|anklet|payal)\b/i;

export function isGoldOrDiamondProduct(
  p: Pick<ProductSummary, "name" | "slug">
): boolean {
  const hay = `${p.name} ${p.slug.replace(/-/g, " ")}`;
  return EXCLUDED_NON_SILVER_REGEX.test(hay);
}

export function isSilverProduct(
  p: Pick<ProductSummary, "name" | "slug">
): boolean {
  if (isGoldOrDiamondProduct(p)) return false;
  return VERIFIED_SILVER_SLUGS.has(p.slug.toLowerCase());
}

/** Detects filter choices that reference gold, vermeil, diamond, or non-silver plating names. */
export function isExcludedMetalChoice(name: string): boolean {
  return /\b(gold|vermeil|diamond|platinum|rhodium\s*white\s*gold|rose\s*gold|yellow\s*gold)\b/i.test(
    name
  );
}

/** Parses formatted INR strings like "₹1,990.00" or "₹1,590" into a numeric amount. */
export function parseInrPrice(priceStr: string): number {
  const cleaned = priceStr.replace(/[^0-9.]/g, "");
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : Number.POSITIVE_INFINITY;
}

export function isUnder1999(p: Pick<ProductSummary, "price">): boolean {
  return parseInrPrice(p.price) <= 1999;
}

/** Normalizes text for case-insensitive, punctuation-tolerant search matching. */
export function normalizeSearchText(input: string): string {
  return input
    .toLowerCase()
    .replace(/['’"`]/g, "")
    .replace(/[^a-z0-9₹\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Scores a product against a search query (fully case-insensitive: UPPERCASE, lowercase, MixedCase).
 * Returns 0 when irrelevant, higher numbers for stronger relevance.
 */
export function scoreProductMatch(
  p: Pick<ProductSummary, "name" | "slug" | "price" | "optionsSummary" | "ribbons">,
  rawQuery: string
): number {
  const q = normalizeSearchText(rawQuery);
  if (!q) return 1;

  const nameNorm = normalizeSearchText(p.name);
  const slugNorm = normalizeSearchText(p.slug);
  const metaNorm = normalizeSearchText(`${p.optionsSummary} ${p.ribbons.join(" ")} silver 925 sterling`);

  // Exact or prefix match on name gets highest priority
  if (nameNorm === q) return 1000;
  if (nameNorm.startsWith(q)) return 600;
  const qEsc = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  if (new RegExp(`\\b${qEsc}s?\\b`, "i").test(nameNorm)) return 450;

  const tokens = q.split(" ").filter(Boolean);
  let score = 0;
  let matchedTokens = 0;

  for (const token of tokens) {
    const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const wordRe = new RegExp(`\\b${escaped}s?\\b`, "i");
    const stem = token.length > 3 && token.endsWith("s") ? token.slice(0, -1) : token;
    const stemEscaped = stem.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const stemRe = new RegExp(`\\b${stemEscaped}s?\\b`, "i");

    if (wordRe.test(nameNorm) || stemRe.test(nameNorm)) {
      score += 140;
      matchedTokens += 1;
    } else if (wordRe.test(slugNorm) || stemRe.test(slugNorm)) {
      score += 100;
      matchedTokens += 1;
    } else if (wordRe.test(metaNorm) || stemRe.test(metaNorm)) {
      score += 55;
      matchedTokens += 1;
    }
  }

  // Require all tokens to match on word boundaries (prevents "herringbone" matching "ring")
  if (matchedTokens < tokens.length) {
    return 0;
  }

  // Boost silver jewellery items slightly in general queries
  if (score > 0 && isSilverProduct(p)) {
    score += 20;
  }

  return score;
}

/** Replaces legacy gold-vermeil / gold-plating copy with pure 925 sterling silver wording. */
export function sanitizeSilverText(text: string): string {
  return text
    .replace(/\b18\s*k\s+gold\s+vermeil\b/gi, "925 sterling silver")
    .replace(/\b14\s*k\s*\/\s*18\s*k\s+gold\s+plating\b/gi, "anti-tarnish sterling silver finish")
    .replace(/\b14\s*k\s*\/\s*18\s*k\s+gold[- ]plated\b/gi, "rhodium-finished 925 sterling silver")
    .replace(/\b(?:14|18|22|24)\s*k\s+(?:yellow\s+|rose\s+)?gold(?:\s+plat(?:ed|ing))?\b/gi, "925 sterling silver")
    .replace(/\bgold\s+vermeil\b/gi, "925 sterling silver")
    .replace(/\bchampagne\s+velvet\b/gi, "slate-blue velvet")
    .replace(/\blab[- ]grown\s+diamonds?\b/gi, "cubic zirconia");
}

/** Sanitizes legacy gold copy only inside HTML text nodes, preserving tags and attributes/URLs. */
export function sanitizeSilverHtml(html: string): string {
  return html
    .split(/(<[^>]*>)/g)
    .map((part) => (part.startsWith("<") ? part : sanitizeSilverText(part)))
    .join("");
}
