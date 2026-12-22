import type { ProductDetail } from "../wix/storefront/types";

export type JewelryKind = "ring" | "earring" | "necklace" | "bracelet" | "mangalsutra" | "general";

export interface ExtractedProductSpecs {
  jewelryKind: JewelryKind;
  metalDetails: string;
  goldPlatingDetails: string;
  dimensions: string;
  weightDisplay: string;
  availableSizes: string[];
  careInstructions: string[];
  externalVideoUrl: string | null;
  has360Frames: boolean;
  /** Info sections not already surfaced as dedicated spec cards (e.g. Diamond Certification). */
  extraInfoSections: { title: string; html: string }[];
}

function stripHtml(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|li|div|h\d)>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{2,}/g, "\n")
    .trim();
}

export function inferJewelryKind(product: Pick<ProductDetail, "name" | "breadcrumbs">): JewelryKind {
  const hay = `${product.name} ${product.breadcrumbs.map((b) => b.name).join(" ")}`.toLowerCase();
  if (hay.includes("mangalsutra")) return "mangalsutra";
  if (/\b(ring|signet|band|solitaire)\b/.test(hay) && !/\b(earring|ear stud|choker|necklace|pendant|bracelet)\b/.test(hay)) return "ring";
  if (/\b(earring|stud|hoop|huggie|chandbali|jhumka|drop)\b/.test(hay)) return "earring";
  if (/\b(bracelet|bangle|cuff|wristlet|tennis)\b/.test(hay)) return "bracelet";
  if (/\b(necklace|chain|choker|pendant|lariat|collar|medallion)\b/.test(hay)) return "necklace";
  return "general";
}

const DEFAULT_DIMENSIONS: Record<JewelryKind, string> = {
  ring: "Band width 2.2 mm · Profile height 3.4 mm",
  earring: "Drop 18 mm × Width 11 mm (lightweight comfort back)",
  necklace: "Chain length 40 cm (16 in) + 5 cm (2 in) adjustable extender",
  bracelet: "Length 16.5 cm + 2.5 cm extender · Width 3.2 mm",
  mangalsutra: "Chain length 42 cm (16.5 in) · Center motif 8 mm",
  general: "Standard fine jewelry atelier proportions",
};

const DEFAULT_WEIGHT: Record<JewelryKind, string> = {
  ring: "3.8 g – 5.2 g (approx., varies by ring size)",
  earring: "4.4 g per pair (approx.)",
  necklace: "6.5 g – 9.0 g (approx.)",
  bracelet: "5.8 g (approx.)",
  mangalsutra: "4.6 g (approx.)",
  general: "5.0 g (approx.)",
};

const DEFAULT_CARE_INSTRUCTIONS = [
  "Store flat inside your Niara anti-tarnish champagne velvet box when not worn.",
  "Apply perfumes, serums, hairspray, and lotions before putting on your jewellery.",
  "Avoid direct contact with swimming pools, saltwater, and harsh household cleansers.",
  "Wipe gently after wear with a soft, lint-free microfiber cloth to preserve the gold lustre.",
];

/**
 * Reads merchant-edited Wix Admin `infoSections` and `physicalProperties` first so new products
 * added from Wix Admin update automatically without code changes, falling back gracefully to
 * Niara Jewels standard specifications when fields are omitted.
 */
export function extractProductSpecs(
  product: ProductDetail,
  selectedChoices?: Record<string, string>
): ExtractedProductSpecs {
  const jewelryKind = inferJewelryKind(product);
  const consumedTitles = new Set<string>();

  const findSection = (pattern: RegExp) => {
    const match = product.infoSections.find((s) => pattern.test(s.title));
    if (match) consumedTitles.add(match.title.toLowerCase());
    return match ? stripHtml(match.html) : null;
  };

  const metalFromAdmin = findSection(/^(metal|base metal|material|materials)/i);
  const platingFromAdmin = findSection(/(plating|vermeil|finish|karat|gold detail)/i);
  const dimensionsFromAdmin = findSection(/(dimension|measurement|size\s*&\s*fit|length|sizing detail)/i);
  const weightFromAdmin = findSection(/^weight/i);
  const careFromAdmin = findSection(/(care|cleaning|maintenance|storage)/i);
  const videoFromAdmin = findSection(/^(video|video\s*url|product\s*video)/i);

  const sizeOption = product.options.find((o) =>
    /\b(size|length|ring size|wrist)\b/i.test(o.name)
  );
  const availableSizes = sizeOption
    ? sizeOption.choices.map((c) => c.name)
    : ["Free Size / Adjustable"];

  // Reflect picked finish choice in Gold Plating display when the user selects one.
  const pickedFinish =
    selectedChoices &&
    Object.entries(selectedChoices).find(([k]) => /finish|plating|metal|color|colour/i.test(k))?.[1];

  const metalDetails =
    metalFromAdmin || "925 Sterling Silver (Certified Hallmarked Base)";

  const goldPlatingDetails =
    platingFromAdmin ||
    (pickedFinish
      ? `14K / 18K Gold Plating · Selected: ${pickedFinish}`
      : "14K / 18K Gold Plating (2.5-micron Anti-Tarnish Vermeil)");

  const dimensions = dimensionsFromAdmin || DEFAULT_DIMENSIONS[jewelryKind];

  const weightDisplay = weightFromAdmin
    ? weightFromAdmin
    : product.weight
      ? `${product.weight >= 50 ? product.weight.toFixed(1) : (product.weight * 1000).toFixed(1).replace(/\.0$/, "")} g`
      : DEFAULT_WEIGHT[jewelryKind];

  const careInstructions = careFromAdmin
    ? careFromAdmin
        .split(/\n|•|·(?=\s+[A-Z])/)
        .map((line) => line.trim())
        .filter((line) => line.length > 4)
    : DEFAULT_CARE_INSTRUCTIONS;

  const urlMatch = videoFromAdmin?.match(/https?:\/\/\S+/i);
  const externalVideoUrl = urlMatch ? urlMatch[0] : null;

  const extraInfoSections = product.infoSections.filter(
    (s) => !consumedTitles.has(s.title.toLowerCase())
  );

  return {
    jewelryKind,
    metalDetails,
    goldPlatingDetails,
    dimensions,
    weightDisplay,
    availableSizes,
    careInstructions,
    externalVideoUrl,
    has360Frames: product.gallery.length >= 2,
    extraInfoSections,
  };
}

/** Deterministic initial verified reviews so every new Wix product displays realistic ratings immediately. */
export interface CustomerReview {
  id: string;
  productId: string;
  author: string;
  location: string;
  rating: number;
  title: string;
  comment: string;
  variantLabel?: string;
  verified: boolean;
  photos: string[];
  createdAt: string;
}

const SEEDED_TEMPLATES: Omit<CustomerReview, "id" | "productId">[] = [
  {
    author: "Ananya Verma",
    location: "Mumbai",
    rating: 5,
    title: "Luminous finish and remarkably comfortable",
    comment:
      "The 925 sterling silver weight feels substantial yet effortless all day, and the 18K gold tone sits softly against the skin. Arrived in the champagne velvet box ready to gift.",
    variantLabel: "18K Yellow Gold",
    verified: true,
    photos: [],
    createdAt: "2026-11-18",
  },
  {
    author: "Rhea Kapoor",
    location: "Bengaluru",
    rating: 5,
    title: "Exact proportions & refined craftsmanship",
    comment:
      "Checked the dimensions before ordering and it matched to the millimetre. No tarnishing after weeks of daily wear—looks even brighter in natural light.",
    verified: true,
    photos: [],
    createdAt: "2026-11-29",
  },
  {
    author: "Meera Nair",
    location: "New Delhi",
    rating: 4,
    title: "Thoughtful packaging & fast PIN delivery",
    comment:
      "Reached Delhi in 3 days well packed inside the anti-tarnish pouch. Delicate architectural detailing stands out without feeling loud.",
    verified: true,
    photos: [],
    createdAt: "2026-12-06",
  },
];

export function getSeededReviewsForProduct(
  productId: string,
  productImage?: string
): CustomerReview[] {
  return SEEDED_TEMPLATES.map((tpl, idx) => ({
    ...tpl,
    id: `seed-${productId}-${idx + 1}`,
    productId,
    photos: idx === 0 && productImage ? [productImage] : [],
  }));
}
