import { fetchCategories, searchCatalog } from "../wix/storefront/catalog";
import type { Category, ProductSummary } from "../wix/storefront/types";
import { isSilverProduct, isUnder1999 } from "./silver-utils";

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
    subtitle: "925 silver dome bands & minimalist stacks",
    imageUrl: "/sections/silver-rings.jpg",
  },
  {
    name: "Earrings",
    slug: "earrings",
    href: "/category/earrings",
    subtitle: "Sculpted silver hoops, studs & drops",
    imageUrl: "/sections/silver-her.jpg",
  },
  {
    name: "Chains & Necklaces",
    slug: "necklaces",
    href: "/category/necklaces",
    subtitle: "Layered snake, box & pendant chains",
    imageUrl: "/sections/silver-hero-2.jpg",
  },
  {
    name: "Mini Mangalsutras",
    slug: "mini-mangalsutras",
    href: "/category/mini-mangalsutras",
    subtitle: "Modern sterling silver heirloom links",
    imageUrl: "/sections/silver-coming-soon.jpg",
    comingSoon: true,
  },
  {
    name: "Bracelets",
    slug: "bracelets",
    href: "/category/bracelets",
    subtitle: "Fine silver links & polished cuffs",
    imageUrl: "/sections/silver-gifts.jpg",
  },
];

export const HIM_SUBCATEGORIES: SubcategoryCardSpec[] = [
  {
    name: "Chains",
    slug: "him-chains",
    href: "/category/him-chains",
    subtitle: "Chunky curb, box & layered silver links",
    imageUrl: "/sections/silver-him.jpg",
  },
  {
    name: "Rings",
    slug: "him-rings",
    href: "/category/him-rings",
    subtitle: "Brushed signets & matte silver bands",
    imageUrl: "/sections/silver-rings.jpg",
  },
  {
    name: "Ear Studs",
    slug: "him-ear-studs",
    href: "/category/him-ear-studs",
    subtitle: "Minimalist plain silver studs & huggies",
    imageUrl: "/sections/silver-hero-1.jpg",
  },
  {
    name: "Bracelets",
    slug: "him-bracelets",
    href: "/category/him-bracelets",
    subtitle: "Hinged brushed cuffs & link wristlets",
    imageUrl: "/sections/silver-coming-soon.jpg",
  },
];

export const CURATED_GIFTING_SUBCATEGORIES: SubcategoryCardSpec[] = [
  {
    name: "Gifts Under ₹1,999",
    slug: "gifts-under-1999",
    href: "/category/gifts-under-1999",
    subtitle: "Pure 925 silver keepsakes under ₹1,999",
    imageUrl: "/sections/silver-gifts.jpg",
  },
  {
    name: "Shop for Her",
    slug: "her",
    href: "/category/her",
    subtitle: "Silver hoops, chains, rings & bracelets",
    imageUrl: "/sections/silver-her.jpg",
  },
  {
    name: "Shop for Him",
    slug: "him",
    href: "/category/him",
    subtitle: "Silver curb chains, signets & cuffs",
    imageUrl: "/sections/silver-him.jpg",
  },
];

export const COMING_SOON_COLLECTIONS: SubcategoryCardSpec[] = [
  {
    name: "Moonlight Curb Chains",
    slug: "him-chains",
    href: "/category/him-chains",
    subtitle: "Heavyweight hallmarked 925 silver links",
    imageUrl: "/sections/silver-coming-soon.jpg",
    comingSoon: true,
  },
  {
    name: "Sculpted Teardrop Silver Hoops",
    slug: "earrings",
    href: "/category/earrings",
    subtitle: "Mirror-polished hollow-form statement hoops",
    imageUrl: "/sections/silver-hero-1.jpg",
    comingSoon: true,
  },
  {
    name: "Minimalist Silver Ring Stacks",
    slug: "rings",
    href: "/category/rings",
    subtitle: "Brushed & mirror dome bands in pure 925 silver",
    imageUrl: "/sections/silver-rings.jpg",
    comingSoon: true,
  },
];

export const EXTRA_NAV_CATEGORIES: { name: string; slug: string }[] = [
  { name: "Shop for Her", slug: "her" },
  { name: "Shop for Him", slug: "him" },
  { name: "Gifts Under ₹1,999", slug: "gifts-under-1999" },
  { name: "Coming Soon", slug: "coming-soon" },
];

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
    caption: "Luminous pearl & silver drops",
    href: "/category/earrings",
    imageUrl: "/sections/silver-her.jpg",
    shape: "arch",
  },
  {
    id: "dad",
    name: "Dad",
    caption: "Architectural 925 silver classics",
    href: "/category/him-chains",
    imageUrl: "/sections/silver-him.jpg",
    shape: "pill",
  },
  {
    id: "bro",
    name: "Bro",
    caption: "Brushed silver cuffs & bands",
    href: "/category/him-bracelets",
    imageUrl: "/sections/silver-coming-soon.jpg",
    shape: "soft",
  },
  {
    id: "sis",
    name: "Sis",
    caption: "Layered snake & box silver chains",
    href: "/category/necklaces",
    imageUrl: "/sections/silver-hero-2.jpg",
    shape: "arch",
  },
  {
    id: "friends",
    name: "Friends",
    caption: "Everyday silver gifts under ₹1,999",
    href: "/category/gifts-under-1999",
    imageUrl: "/sections/silver-gifts.jpg",
    shape: "pill",
  },
  {
    id: "wife",
    name: "Wife",
    caption: "Statement silver elegance",
    href: "/category/her",
    imageUrl: "/sections/silver-hero-1.jpg",
    shape: "arch",
  },
  {
    id: "husband",
    name: "Husband",
    caption: "Matte signets & sterling cuffs",
    href: "/category/him",
    imageUrl: "/sections/silver-rings.jpg",
    shape: "soft",
  },
];

async function fetchSilverCatalogPool(): Promise<ProductSummary[]> {
  try {
    const res = await searchCatalog({ limit: 100 });
    return res.products.filter(isSilverProduct);
  } catch {
    return [];
  }
}

async function fetchSilverByCategoryNames(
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
      searchCatalog({ categoryId, limit: limitPerCat })
        .then((r) => r.products.filter(isSilverProduct))
        .catch(() => [])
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

const giftsUnder1999Spec: VirtualCollectionSpec = {
  slug: "gifts-under-1999",
  name: "Gifts Under ₹1,999",
  eyebrow: "925 Sterling Silver Gifting",
  description:
    "Refined everyday hallmarked 925 sterling silver keepsakes priced under ₹1,999 — presented in our anti-tarnish slate-blue velvet gift box.",
  imageUrl: "/sections/silver-gifts.jpg",
  matchProducts: async () => {
    const pool = await fetchSilverCatalogPool();
    return pool.filter(isUnder1999);
  },
};

export const VIRTUAL_COLLECTIONS: Record<string, VirtualCollectionSpec> = {
  "gifts-under-1999": giftsUnder1999Spec,
  "gifts-under-₹1999": giftsUnder1999Spec,
  "gifts-under-₹2000": giftsUnder1999Spec,
  "mini-mangalsutras": {
    slug: "mini-mangalsutras",
    name: "Mini Mangalsutras – 925 Silver",
    eyebrow: "Modern Silver Heritage",
    description:
      "Contemporary fine-chain and onyx-beaded mini mangalsutras crafted in pure hallmarked 925 sterling silver for effortless daily wear.",
    imageUrl: "/sections/silver-coming-soon.jpg",
    matchProducts: async (categories) => {
      const items = await fetchSilverByCategoryNames(categories, ["Necklaces", "Bracelets"], 12);
      const curated = items.filter((p) => /mangalsutra|onyx|bar|bezel|delicate|pearl/i.test(p.name));
      return curated.length > 0 ? curated : items.slice(0, 8);
    },
  },
  her: {
    slug: "her",
    name: "HER – 925 Silver Collection",
    eyebrow: "Shop for Her · Pure 925 Silver",
    description:
      "Luminous sterling silver hoops, layered chains, sleek dome bands, bracelets, and pearl accents crafted exclusively for her.",
    imageUrl: "/sections/silver-her.jpg",
    matchProducts: async (categories) =>
      fetchSilverByCategoryNames(categories, ["Earrings", "Necklaces", "Rings", "Bracelets"], 10),
  },
  him: {
    slug: "him",
    name: "HIM – 925 Silver Collection",
    eyebrow: "Shop for Him · Pure 925 Silver",
    description:
      "Chunky curb chains, brushed sterling silver signets, minimalist ear studs, and hinged architectural cuffs crafted exclusively for him.",
    imageUrl: "/sections/silver-him.jpg",
    matchProducts: async (categories) => {
      const all = await fetchSilverByCategoryNames(categories, ["Rings", "Bracelets", "Necklaces", "Earrings"], 12);
      const curated = all.filter((p) =>
        /signet|dome|band|cuff|wristlet|medallion|emerald|bar|stud|huggie|hoop|stack/i.test(p.name)
      );
      return curated.length > 0 ? curated : all.slice(0, 12);
    },
  },
  "him-chains": {
    slug: "him-chains",
    name: "HIM · Silver Chains",
    eyebrow: "HIM 925 Silver Subcategory",
    description:
      "Refined sterling silver box chains, architectural bar pendants, and heritage medallions proportioned for him.",
    imageUrl: "/sections/silver-him.jpg",
    breadcrumbs: [{ id: "him", name: "HIM", slug: "him" }],
    matchProducts: async (categories) => {
      const items = await fetchSilverByCategoryNames(categories, ["Necklaces"], 12);
      return items.length > 0 ? items : [];
    },
  },
  "him-rings": {
    slug: "him-rings",
    name: "HIM · Silver Rings",
    eyebrow: "HIM 925 Silver Subcategory",
    description:
      "Brushed cushion signets, sleek dome bands, and clean architectural rings in pure 925 sterling silver — no size selection required.",
    imageUrl: "/sections/silver-rings.jpg",
    breadcrumbs: [{ id: "him", name: "HIM", slug: "him" }],
    matchProducts: async (categories) => {
      const items = await fetchSilverByCategoryNames(categories, ["Rings"], 12);
      return items.length > 0 ? items : [];
    },
  },
  "him-ear-studs": {
    slug: "him-ear-studs",
    name: "HIM · Silver Ear Studs",
    eyebrow: "HIM 925 Silver Subcategory",
    description:
      "Minimalist sterling silver studs and micro-pave huggies engineered for all-day comfort.",
    imageUrl: "/sections/silver-hero-1.jpg",
    breadcrumbs: [{ id: "him", name: "HIM", slug: "him" }],
    matchProducts: async (categories) => {
      const items = await fetchSilverByCategoryNames(categories, ["Earrings"], 12);
      const filtered = items.filter((p) => /stud|huggie|hoop|cuff/i.test(p.name));
      return filtered.length > 0 ? filtered : items.slice(0, 6);
    },
  },
  "him-bracelets": {
    slug: "him-bracelets",
    name: "HIM · Silver Bracelets",
    eyebrow: "HIM 925 Silver Subcategory",
    description:
      "Hinged architectural cuffs, box-chain wristlets, and link bracelets crafted in hallmarked 925 sterling silver.",
    imageUrl: "/sections/silver-coming-soon.jpg",
    breadcrumbs: [{ id: "him", name: "HIM", slug: "him" }],
    matchProducts: async (categories) =>
      fetchSilverByCategoryNames(categories, ["Bracelets"], 12),
  },
  "curated-gifting": {
    slug: "curated-gifting",
    name: "Curated Silver Gifting",
    eyebrow: "Presented in Anti-Tarnish Velvet",
    description:
      "Pure 925 sterling silver keepsakes for Her, for Him, and Gifts Under ₹1,999 — ready to gift in signature slate-blue velvet.",
    imageUrl: "/sections/silver-gifts.jpg",
    matchProducts: async () => {
      const pool = await fetchSilverCatalogPool();
      const under = pool.filter(isUnder1999);
      return under.length >= 4 ? under : pool.slice(0, 12);
    },
  },
  "coming-soon": {
    slug: "coming-soon",
    name: "Coming Soon – 925 Silver Releases",
    eyebrow: "Upcoming Atelier Capsules",
    description:
      "Preview upcoming pure 925 sterling silver releases — heavyweight curb chains, sculpted mirror hoops, and stacked silver bands arriving soon.",
    imageUrl: "/sections/silver-coming-soon.jpg",
    matchProducts: async () => {
      const pool = await fetchSilverCatalogPool();
      return pool.slice(0, 8);
    },
  },
};

export async function getFilteredCategories(): Promise<Category[]> {
  const all = await fetchCategories().catch(() => []);
  return all.filter(isVisibleStoreCategory);
}
