import { fetchCategories, searchCatalog } from "../wix/storefront/catalog";
import type { Category, ProductSummary } from "../wix/storefront/types";

export const REMOVED_CATEGORY_SLUGS = new Set([
  "anklets",
  "lab-grown-diamonds",
]);

export const REMOVED_CATEGORY_NAMES = new Set([
  "anklets",
  "lab-grown diamonds",
]);

export function isVisibleStoreCategory(c: Pick<Category, "slug" | "name">): boolean {
  const slug = c.slug.toLowerCase();
  const name = c.name.toLowerCase();
  return (
    slug !== "all-products" &&
    !REMOVED_CATEGORY_SLUGS.has(slug) &&
    !REMOVED_CATEGORY_NAMES.has(name)
  );
}

export interface VirtualCollectionSpec {
  slug: string;
  name: string;
  eyebrow: string;
  description: string;
  imageUrl: string;
  breadcrumbs?: { id: string; name: string; slug: string }[];
  matchProducts: (categories: Category[]) => Promise<ProductSummary[]>;
}

export interface SubcategoryCardSpec {
  name: string;
  slug: string;
  href: string;
  subtitle: string;
  imageUrl: string;
  comingSoon?: boolean;
}

export const HER_SUBCATEGORIES: SubcategoryCardSpec[] = [
  {
    name: "Rings",
    slug: "rings",
    href: "/category/rings",
    subtitle: "Solitaires, eternity bands & stacks",
    imageUrl: "/sections/ring-solitaire.jpg",
  },
  {
    name: "Earrings",
    slug: "earrings",
    href: "/category/earrings",
    subtitle: "Sculptural hoops, drops & chandbalis",
    imageUrl: "/sections/earrings-jhumka.jpg",
  },
  {
    name: "Chains & Necklaces",
    slug: "necklaces",
    href: "/category/necklaces",
    subtitle: "Layered chains, lockets & pendants",
    imageUrl: "/sections/her-chains-necklaces.jpg",
  },
  {
    name: "Mini Mangalsutras – 18K Gold Plated",
    slug: "mini-mangalsutras",
    href: "/category/mini-mangalsutras",
    subtitle: "Modern 18k gold-plated heirloom links",
    imageUrl: "/sections/mini-mangalsutra.jpg",
  },
  {
    name: "Bracelets",
    slug: "bracelets",
    href: "/category/bracelets",
    subtitle: "Tennis links & hammered bangles",
    imageUrl: "/sections/her-bracelets.jpg",
  },
];

export const HIM_SUBCATEGORIES: SubcategoryCardSpec[] = [
  {
    name: "Chains",
    slug: "him-chains",
    href: "/category/him-chains",
    subtitle: "Rope, herringbone & medallion links",
    imageUrl: "/sections/necklace-emerald.jpg",
  },
  {
    name: "Rings",
    slug: "him-rings",
    href: "/category/him-rings",
    subtitle: "Brushed signets & comfort bands",
    imageUrl: "/sections/ring-stack.jpg",
  },
  {
    name: "Ear Studs",
    slug: "him-ear-studs",
    href: "/category/him-ear-studs",
    subtitle: "Minimalist bezel & solitaire studs",
    imageUrl:
      "https://static.wixstatic.com/media/ac8726_ba4c6f17308746d1aa5ee2dd01087deb~mv2.jpg",
  },
  {
    name: "Bracelets",
    slug: "him-bracelets",
    href: "/category/him-bracelets",
    subtitle: "Architectural cuffs & onyx chains",
    imageUrl: "/sections/bracelet-cuff.jpg",
  },
];

export const CURATED_GIFTING_SUBCATEGORIES: SubcategoryCardSpec[] = [
  {
    name: "Shop for Her",
    slug: "her",
    href: "/category/her",
    subtitle: "Luminous rings, earrings, chains & bracelets",
    imageUrl: "/sections/new-arrivals.jpg",
  },
  {
    name: "Shop for Him",
    slug: "him",
    href: "/category/him",
    subtitle: "Chains, signet rings, ear studs & cuffs",
    imageUrl: "/sections/bracelet-cuff.jpg",
  },
  {
    name: "New Arrivals",
    slug: "new-arrivals",
    href: "/category/new-arrivals",
    subtitle: "Latest small-batch atelier releases",
    imageUrl: "/sections/gifts-under-2000.jpg",
  },
];

export const COMING_SOON_COLLECTIONS: SubcategoryCardSpec[] = [
  {
    name: "Mini Mangalsutras – 18K Gold Plated",
    slug: "mini-mangalsutras",
    href: "/category/mini-mangalsutras",
    subtitle: "Delicate onyx & 18K gold-plated heirloom silhouettes",
    imageUrl: "/sections/mini-mangalsutra.jpg",
    comingSoon: true,
  },
  {
    name: "Heritage Layered Chains Capsule",
    slug: "necklaces",
    href: "/category/necklaces",
    subtitle: "Fine box, herringbone & medallion layering sets",
    imageUrl: "/sections/her-chains-necklaces.jpg",
    comingSoon: true,
  },
  {
    name: "Sculpted Evening Bracelets",
    slug: "bracelets",
    href: "/category/bracelets",
    subtitle: "Articulated tennis links & satin-hammered bangles",
    imageUrl: "/sections/her-bracelets.jpg",
    comingSoon: true,
  },
];

export const EXTRA_NAV_CATEGORIES: { name: string; slug: string }[] = [
  { name: "Shop for Her", slug: "her" },
  { name: "Shop for Him", slug: "him" },
  { name: "Curated Gifting", slug: "curated-gifting" },
  { name: "Coming Soon", slug: "coming-soon" },
  { name: "Mini Mangalsutras", slug: "mini-mangalsutras" },
];

/**
 * Editable "Shop by Bond" slider configuration.
 * Temporary labels provided for initial launch — update `name`, `caption`, or `href` here
 * once the client finalizes the wording without changing any slider component code.
 */
export interface ShopByBondItem {
  id: string;
  name: string;
  caption: string;
  href: string;
  imageUrl: string;
  shape: "arch" | "pill" | "soft";
}

export const SHOP_BY_BOND: ShopByBondItem[] = [
  {
    id: "mom",
    name: "Mom",
    caption: "Timeless pearl & heirloom drops",
    href: "/category/earrings",
    imageUrl: "/sections/bond-mom.jpg",
    shape: "arch",
  },
  {
    id: "dad",
    name: "Dad",
    caption: "Architectural chains & classics",
    href: "/category/him-chains",
    imageUrl: "/sections/bond-dad.jpg",
    shape: "pill",
  },
  {
    id: "bro",
    name: "Bro",
    caption: "Sculpted cuffs & daily bands",
    href: "/category/him-bracelets",
    imageUrl: "/sections/bracelet-cuff.jpg",
    shape: "soft",
  },
  {
    id: "sis",
    name: "Sis",
    caption: "Layered chains & luminous charms",
    href: "/category/necklaces",
    imageUrl: "/sections/bond-sis.jpg",
    shape: "arch",
  },
  {
    id: "friends",
    name: "Friends",
    caption: "Everyday hoops & bright keepsakes",
    href: `/category/${encodeURIComponent("gifts-under-₹2000")}`,
    imageUrl: "/sections/bond-friends.jpg",
    shape: "pill",
  },
  {
    id: "wife",
    name: "Wife",
    caption: "Modern heritage & solitaire grace",
    href: "/category/her",
    imageUrl: "/sections/hero-model-her.jpg",
    shape: "arch",
  },
  {
    id: "husband",
    name: "Husband",
    caption: "Signet rings & refined gold links",
    href: "/category/him",
    imageUrl: "/sections/hero-model-him.jpg",
    shape: "soft",
  },
];

async function fetchByCategoryNames(
  categories: Category[],
  names: string[],
  limitPerCat = 12
): Promise<ProductSummary[]> {
  const byName = new Map(categories.map((c) => [c.name.toLowerCase(), c]));
  const ids = names
    .map((n) => byName.get(n.toLowerCase())?.id)
    .filter((id): id is string => Boolean(id));
  const batches = await Promise.all(
    ids.map((categoryId) =>
      searchCatalog({ categoryId, limit: limitPerCat }).then((r) => r.products).catch(() => [])
    )
  );
  const seen = new Set<string>();
  const out: ProductSummary[] = [];
  for (const list of batches) {
    for (const item of list) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        out.push(item);
      }
    }
  }
  return out;
}

export const VIRTUAL_COLLECTIONS: Record<string, VirtualCollectionSpec> = {
  "mini-mangalsutras": {
    slug: "mini-mangalsutras",
    name: "Mini Mangalsutras – 18K Gold Plated",
    eyebrow: "Modern Heritage",
    description:
      "Contemporary fine-chain and onyx-beaded mini mangalsutras crafted in 18k gold plate for effortless everyday wear.",
    imageUrl: "/sections/mini-mangalsutra.jpg",
    matchProducts: async (categories) => {
      const [mRes, oRes, bracelets] = await Promise.all([
        searchCatalog({ search: "Mangalsutra", limit: 12 }).then((r) => r.products).catch(() => []),
        searchCatalog({ search: "Onyx", limit: 12 }).then((r) => r.products).catch(() => []),
        fetchByCategoryNames(categories, ["Necklaces", "Bracelets"], 6),
      ]);
      const merged = [...mRes, ...oRes, ...bracelets.filter((p) => /bar|bezel|solitaire|delicate|onyx/i.test(p.name))];
      const seen = new Set<string>();
      return merged.filter((p) => {
        if (seen.has(p.id)) return false;
        seen.add(p.id);
        return true;
      });
    },
  },
  her: {
    slug: "her",
    name: "Shop for Her",
    eyebrow: "Curated for Her",
    description:
      "Sculptural earrings, luminous necklaces, mini mangalsutras, bracelets, and solitaire rings crafted in 18k gold vermeil.",
    imageUrl: "/sections/new-arrivals.jpg",
    matchProducts: async (categories) =>
      fetchByCategoryNames(categories, ["Earrings", "Necklaces", "Rings", "Bracelets"], 8),
  },
  him: {
    slug: "him",
    name: "Shop for Him",
    eyebrow: "HIM Collection",
    description:
      "Architectural chains, brushed signet rings, minimalist ear studs, and sculptural cuffs engineered for everyday distinction.",
    imageUrl: "/sections/bracelet-cuff.jpg",
    matchProducts: async (categories) => {
      const all = await fetchByCategoryNames(categories, ["Rings", "Bracelets", "Necklaces", "Earrings"], 12);
      const curated = all.filter((p) =>
        /signet|dome|rope|medallion|emerald|onyx|cuff|box-chain|stud/i.test(p.name)
      );
      return curated.length > 0 ? curated : all.slice(0, 12);
    },
  },
  "him-chains": {
    slug: "him-chains",
    name: "HIM · Chains",
    eyebrow: "HIM Subcategory",
    description:
      "Refined rope chains, heritage medallions, and clean architectural pendants proportioned for him.",
    imageUrl: "/sections/necklace-emerald.jpg",
    breadcrumbs: [{ id: "him", name: "HIM", slug: "him" }],
    matchProducts: async (categories) => {
      const items = await fetchByCategoryNames(categories, ["Necklaces"], 12);
      const filtered = items.filter((p) => /rope|medallion|bar|emerald|herringbone/i.test(p.name));
      return filtered.length > 0 ? filtered : items.slice(0, 6);
    },
  },
  "him-rings": {
    slug: "him-rings",
    name: "HIM · Rings",
    eyebrow: "HIM Subcategory",
    description:
      "Satin-brushed cushion signets, comfort-fit dome bands, and clean architectural rings.",
    imageUrl: "/sections/ring-stack.jpg",
    breadcrumbs: [{ id: "him", name: "HIM", slug: "him" }],
    matchProducts: async (categories) => {
      const items = await fetchByCategoryNames(categories, ["Rings"], 12);
      const filtered = items.filter((p) => /signet|dome|band|stacking|cathedral/i.test(p.name));
      return filtered.length > 0 ? filtered : items.slice(0, 6);
    },
  },
  "him-ear-studs": {
    slug: "him-ear-studs",
    name: "HIM · Ear Studs",
    eyebrow: "HIM Subcategory",
    description:
      "Minimalist bezel-set studs, four-prong solitaires, and micro-pave huggies with secure screw-backs.",
    imageUrl:
      "https://static.wixstatic.com/media/ac8726_ba4c6f17308746d1aa5ee2dd01087deb~mv2.jpg",
    breadcrumbs: [{ id: "him", name: "HIM", slug: "him" }],
    matchProducts: async (categories) => {
      const items = await fetchByCategoryNames(categories, ["Earrings"], 12);
      const filtered = items.filter((p) => /stud|huggie|hoop/i.test(p.name));
      return filtered.length > 0 ? filtered : items.slice(0, 6);
    },
  },
  "him-bracelets": {
    slug: "him-bracelets",
    name: "HIM · Bracelets",
    eyebrow: "HIM Subcategory",
    description:
      "Hinged architectural cuffs, box-chain wristlets, and black onyx station bracelets.",
    imageUrl: "/sections/bracelet-cuff.jpg",
    breadcrumbs: [{ id: "him", name: "HIM", slug: "him" }],
    matchProducts: async (categories) => {
      const items = await fetchByCategoryNames(categories, ["Bracelets"], 12);
      return items.length > 0 ? items : [];
    },
  },
  "curated-gifting": {
    slug: "curated-gifting",
    name: "Curated Gifting",
    eyebrow: "Presented in Anti-Tarnish Velvet",
    description:
      "Thoughtfully chosen keepsakes for Her, for Him, and fresh New Arrivals — packaged in our signature champagne velvet box.",
    imageUrl: "/sections/gifts-under-2000.jpg",
    matchProducts: async (categories) => {
      const gifts = await fetchByCategoryNames(
        categories,
        ["Gifts Under ₹2,000", "New Arrivals", "Bestsellers"],
        8
      );
      if (gifts.length > 0) return gifts.slice(0, 12);
      return fetchByCategoryNames(categories, ["Earrings", "Necklaces", "Rings", "Bracelets"], 4);
    },
  },
  "coming-soon": {
    slug: "coming-soon",
    name: "Coming Soon",
    eyebrow: "Upcoming Atelier Releases",
    description:
      "Preview upcoming seasonal releases and limited-batch capsules arriving soon at Niara Jewels — including 18K gold-plated Mini Mangalsutras and layered fine silhouettes.",
    imageUrl: "/sections/mini-mangalsutra.jpg",
    matchProducts: async (categories) => {
      const [mRes, oRes, upcoming] = await Promise.all([
        searchCatalog({ search: "Mangalsutra", limit: 12 }).then((r) => r.products).catch(() => []),
        searchCatalog({ search: "Onyx", limit: 8 }).then((r) => r.products).catch(() => []),
        fetchByCategoryNames(categories, ["New Arrivals", "Necklaces", "Bracelets"], 6),
      ]);
      const seen = new Set<string>();
      return [...mRes, ...oRes, ...upcoming].filter((p) => {
        if (seen.has(p.id)) return false;
        seen.add(p.id);
        return true;
      }).slice(0, 12);
    },
  },
};

export async function getFilteredCategories(): Promise<Category[]> {
  const all = await fetchCategories().catch(() => []);
  return all.filter(isVisibleStoreCategory);
}
