import { NextResponse } from "next/server";
import { fetchCategories, searchCatalog } from "../../../wix/storefront/catalog";
import type { Category, ProductSummary } from "../../../wix/storefront/types";

interface ConciergeLink {
  label: string;
  href: string;
}

const CATEGORY_PATTERNS: { key: string; regex: RegExp; label: string }[] = [
  { key: "lab-grown diamonds", regex: /\b(lab[- ]?grown|diamond|diamonds|igi|solitaire|emerald|pear)\b/i, label: "Lab-Grown Diamonds" },
  { key: "gifts under ₹2,000", regex: /\b(gift|gifts|budget|affordable|2000|2,000)\b/i, label: "Gifts Under ₹2,000" },
  { key: "new arrivals", regex: /\b(new|latest|arrivals|fresh|just unboxed)\b/i, label: "New Arrivals" },
  { key: "bestsellers", regex: /\b(best\s*seller|bestsellers|popular|iconic|signature|top)\b/i, label: "Bestsellers" },
  { key: "earrings", regex: /\b(earring|earrings|hoop|hoops|stud|studs|huggie|huggies|chandbali|jhumka|cuff)\b/i, label: "Earrings" },
  { key: "necklaces", regex: /\b(necklace|necklaces|pendant|chain|choker|lariat|collar|medallion|coin)\b/i, label: "Necklaces" },
  { key: "rings", regex: /\b(ring|rings|band|signet|eternity|stacking|promise)\b/i, label: "Rings" },
  { key: "bracelets", regex: /\b(bracelet|bracelets|bangle|wristlet|cuff|mangalsutra)\b/i, label: "Bracelets" },
  { key: "anklets", regex: /\b(anklet|anklets|payal|ankle)\b/i, label: "Anklets" },
];

const PRODUCT_KEYWORDS = [
  "pearl",
  "hoop",
  "chandbali",
  "jhumka",
  "stud",
  "huggie",
  "solitaire",
  "tennis",
  "choker",
  "medallion",
  "herringbone",
  "lariat",
  "signet",
  "eternity",
  "stacking",
  "mangalsutra",
  "onyx",
  "cuff",
  "emerald",
  "pear",
  "oval",
  "cathedral",
  "satellite",
  "star",
  "bar",
  "bezel",
];

function extractPriceBounds(text: string): { minPrice?: number; maxPrice?: number } {
  const between = text.match(/(?:between|from)\s*₹?\s*([\d,]+)\s*(?:and|to|-)\s*₹?\s*([\d,]+)/i);
  if (between) {
    const a = Number(between[1].replace(/,/g, ""));
    const b = Number(between[2].replace(/,/g, ""));
    if (Number.isFinite(a) && Number.isFinite(b)) {
      return { minPrice: Math.min(a, b), maxPrice: Math.max(a, b) };
    }
  }
  const under = text.match(/(?:under|below|less than|within|max|upto|up to|<=?)\s*₹?\s*([\d,]+)/i);
  if (under) {
    const max = Number(under[1].replace(/,/g, ""));
    if (Number.isFinite(max) && max > 0) return { maxPrice: max };
  }
  const above = text.match(/(?:above|over|more than|min|>=?)\s*₹?\s*([\d,]+)/i);
  if (above) {
    const min = Number(above[1].replace(/,/g, ""));
    if (Number.isFinite(min) && min >= 0) return { minPrice: min };
  }
  return {};
}

function faqReply(text: string): string | null {
  if (/\b(hello|hi|hey|namaste|good\s*(morning|afternoon|evening))\b/i.test(text) && text.trim().length < 28) {
    return "Welcome to Niara Jewels — Grace Reimagined. I can help you discover pieces across Earrings, Necklaces, Rings, Bracelets, Anklets, IGI-certified Lab-Grown Diamonds, or curated Gifts Under ₹2,000. What occasion or style are you shopping for?";
  }
  if (/\b(size|sizing|ring size|measure|fit)\b/i.test(text)) {
    return "Our rings are crafted in Indian standard sizes 10, 12, 14, 16, and 18 (with select styles supporting inner band engraving up to 18 characters). On any ring page, pick your finish and size before adding to cart.";
  }
  if (/\b(material|vermeil|gold|silver|tarnish|care|water|purity|hallmark)\b/i.test(text) && !/\b(18k|show|find|recommend|buy|price)\b/i.test(text)) {
    return "Our signature vermeil pieces feature 2.5 microns of 18k gold over hallmarked 925 sterling silver, while our Lab-Grown Diamond collection is crafted in solid 18k gold with IGI Type IIa certification. Each piece ships in an anti-tarnish champagne velvet box.";
  }
  if (/\b(shipping|delivery|checkout|pay|payment|order|return|exchange)\b/i.test(text)) {
    return "Every piece is shipped in a complimentary velvet keepsake box. You can add items with your preferred finish, size, or gift note directly to your bag and complete secure checkout from the Cart drawer.";
  }
  return null;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json().catch(() => ({}))) as { message?: unknown };
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!message) {
      return NextResponse.json(
        { error: "Please enter a question or style preference." },
        { status: 400 }
      );
    }

    if (message.length > 400) {
      return NextResponse.json(
        { error: "Please keep your message under 400 characters." },
        { status: 400 }
      );
    }

    const categories: Category[] = await fetchCategories().catch(() => []);
    const byName = new Map(categories.map((c) => [c.name.toLowerCase(), c]));

    const directFaq = faqReply(message);
    const matchedPattern = CATEGORY_PATTERNS.find((p) => p.regex.test(message));
    const matchedCategory = matchedPattern
      ? byName.get(matchedPattern.key.toLowerCase()) ?? null
      : null;

    const { minPrice, maxPrice } = extractPriceBounds(message);
    const matchedKeyword = PRODUCT_KEYWORDS.find((kw) =>
      new RegExp(`\\b${kw}s?\\b`, "i").test(message)
    );

    const sort = /\b(cheap|cheapest|lowest|budget|affordable)\b/i.test(message)
      ? ("priceAsc" as const)
      : /\b(luxury|expensive|highest|premium|statement)\b/i.test(message)
        ? ("priceHigh" as const)
        : ("featured" as const);

    let products: ProductSummary[] = [];

    if (!directFaq || matchedCategory || matchedKeyword || minPrice !== undefined || maxPrice !== undefined) {
      const firstTry = await searchCatalog({
        limit: 4,
        categoryId: matchedCategory?.id ?? undefined,
        minPrice,
        maxPrice,
        sort,
        search: matchedKeyword,
      }).catch(() => ({ products: [] as ProductSummary[] }));

      products = firstTry.products;

      // Broaden gracefully if combined category + keyword returned empty
      if (products.length === 0 && (matchedKeyword || matchedCategory)) {
        const fallbackTry = await searchCatalog({
          limit: 4,
          categoryId: matchedCategory?.id ?? undefined,
          minPrice,
          maxPrice,
          sort,
        }).catch(() => ({ products: [] as ProductSummary[] }));
        products = fallbackTry.products;
      }

      if (products.length === 0 && !directFaq) {
        const bestCat = byName.get("bestsellers");
        const bestTry = await searchCatalog({
          limit: 4,
          categoryId: bestCat?.id ?? undefined,
        }).catch(() => ({ products: [] as ProductSummary[] }));
        products = bestTry.products;
      }
    }

    const links: ConciergeLink[] = [];
    if (matchedCategory) {
      links.push({
        label: `View all ${matchedCategory.name}`,
        href: `/category/${encodeURIComponent(matchedCategory.slug)}`,
      });
    }
    if (links.length === 0) {
      links.push({ label: "Browse All 44 Designs", href: "/shop" });
      links.push({
        label: "Gifts Under ₹2,000",
        href: `/category/${encodeURIComponent("gifts-under-₹2000")}`,
      });
    }

    let reply = directFaq ?? "";
    if (!reply) {
      if (products.length > 0 && matchedCategory) {
        const budgetNote = maxPrice ? ` priced up to ₹${maxPrice.toLocaleString("en-IN")}` : "";
        reply = `Here are curated ${matchedCategory.name} designs${budgetNote} from the Niara Jewels collection:`;
      } else if (products.length > 0 && matchedKeyword) {
        reply = `Here are live pieces matching "${matchedKeyword}" from our catalog:`;
      } else if (products.length > 0 && maxPrice) {
        reply = `Here are pieces priced under ₹${maxPrice.toLocaleString("en-IN")} available right now:`;
      } else if (products.length > 0) {
        reply =
          "Here are signature selections from the Niara Jewels catalog — tap any piece to choose finishes, sizing, or add to bag:";
      } else {
        reply =
          "I couldn't find an exact match for that filter, though you can explore all 44 handcrafted designs across our catalog below.";
      }
    }

    return NextResponse.json({ reply, products, links });
  } catch {
    return NextResponse.json(
      { error: "Unable to reach the Niara Jewels catalog right now. Please try again." },
      { status: 500 }
    );
  }
}
