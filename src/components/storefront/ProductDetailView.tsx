"use client";

import { useState } from "react";
import Link from "next/link";
import { useProductDetail } from "../../hooks/storefront/useProductDetail";
import { extractProductSpecs } from "../../lib/pdp-metadata";
import {
  isSilverProduct,
  sanitizeSilverHtml,
  sanitizeSilverText,
} from "../../lib/silver-utils";
import type { ProductDetail, ProductSummary } from "../../wix/storefront/types";
import DeliveryPinChecker from "./DeliveryPinChecker";
import OptionPicker from "./OptionPicker";
import WishlistButton from "../WishlistButton";
import ProductMediaGallery from "./ProductMediaGallery";
import ProductRecommendations from "./ProductRecommendations";
import ProductReviewsSection from "./ProductReviewsSection";
import SizeGuideModal from "./SizeGuideModal";

export default function ProductDetailView(props: {
  initial?: ProductDetail | null;
  slug?: string;
  frequentlyBoughtWith?: ProductSummary[];
  youMayAlsoLike?: ProductSummary[];
}) {
  const d = useProductDetail({ initial: props.initial, slug: props.slug });
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string>("description");

  if (d.notFound) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-8">
        <p className="eyebrow">Piece Unavailable</p>
        <h1 className="mt-3 font-display text-4xl text-foreground">
          This design is no longer in the collection
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          It may have sold through or moved to an archived seasonal release.
        </p>
        <Link
          href="/shop"
          className="mt-7 inline-block rounded-control bg-primary px-7 py-3 text-xs font-semibold tracking-[0.16em] text-primary-foreground uppercase"
        >
          Return to Catalog
        </Link>
      </div>
    );
  }

  if (!d.product) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="aspect-square animate-pulse bg-secondary md:col-span-7" />
          <div className="space-y-4 md:col-span-5">
            <div className="h-4 w-1/3 animate-pulse bg-secondary" />
            <div className="h-10 w-3/4 animate-pulse bg-secondary" />
            <div className="h-6 w-1/4 animate-pulse bg-secondary" />
            <div className="h-32 w-full animate-pulse bg-secondary" />
          </div>
        </div>
      </div>
    );
  }

  const p = d.product;
  const specs = extractProductSpecs(p, d.variant?.choices);
  const silverItem = isSilverProduct(p);
  const activeFinishLabel = d.variant
    ? Object.values(d.variant.choices).join(" · ")
    : undefined;

  return (
    <div>
      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-8 lg:py-12">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/shop" className="hover:text-foreground">Shop</Link>
          {p.breadcrumbs.map((crumb) => (
            <span key={crumb.id} className="inline-flex items-center gap-2">
              <span aria-hidden="true">/</span>
              <Link href={`/category/${encodeURIComponent(crumb.slug)}`} className="hover:text-foreground">
                {crumb.name}
              </Link>
            </span>
          ))}
          <span aria-hidden="true">/</span>
          <span className="text-foreground">{p.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: HD Gallery + Thumbnails + Zoom + Optional Video + 360° Interactive View */}
          <div className="lg:col-span-7">
            <ProductMediaGallery
              productName={p.name}
              gallery={p.gallery}
              variantImageUrl={d.imageUrl}
              videos={p.videos}
              externalVideoUrl={specs.externalVideoUrl}
              ribbons={p.ribbons}
            />
          </div>

          {/* Right Column: Title, Price, Purchase Controls, Specs, PIN Delivery & Policies */}
          <div className="lg:col-span-5">
            <div className="space-y-6 lg:sticky lg:top-24">
              {/* Title + Rating + Price Header */}
              <div className="space-y-2.5 border-b border-border pb-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="eyebrow">Niara Jewels Atelier</p>
                  {p.sku && (
                    <span className="text-[11px] tracking-wider text-muted-foreground uppercase">
                      SKU: {p.sku}
                    </span>
                  )}
                </div>

                <h1 className="font-display text-3xl leading-tight font-medium text-foreground sm:text-4xl">
                  {p.name}
                </h1>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                  <div className="flex flex-wrap items-baseline gap-3 tabular-nums">
                    <span className="text-2xl font-semibold text-foreground">{d.price}</span>
                    {d.compareAtPrice && (
                      <span className="text-sm text-muted-foreground">
                        was <span className="line-through">{d.compareAtPrice}</span>
                      </span>
                    )}
                    {d.pricePerUnit && (
                      <span className="text-xs text-muted-foreground">{d.pricePerUnit}</span>
                    )}
                  </div>

                  <a
                    href="#reviews"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground hover:text-[var(--color-gold)]"
                  >
                    <span className="text-[var(--color-gold)]">★★★★★</span>
                    <span>4.7</span>
                    <span className="text-muted-foreground underline underline-offset-4">
                      Customer Reviews
                    </span>
                  </a>
                </div>

                {p.discountNames.length > 0 && (
                  <p className="text-xs font-medium text-[var(--color-gold)]">
                    {p.discountNames.join(" · ")}
                  </p>
                )}
              </div>

              {/* Option Picker (Size/Finish + Interactive Size Guide + Quantity + Add to Cart + Buy Now + Confirmation) */}
              <OptionPicker
                detail={d}
                showQuantity
                enableBuyNow
                onOpenSizeGuide={() => setSizeGuideOpen(true)}
              />

              <WishlistButton
                variant="pdp"
                product={{
                  id: p.id,
                  slug: p.slug,
                  name: p.name,
                  price: d.price,
                  imageUrl: p.gallery[0] ?? p.imageUrl ?? "",
                }}
              />

              {/* Essential Metal, Finish, Dimensions & Weight Specifications */}
              <div className="rounded-2xl border border-border/85 bg-background p-4 sm:p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-2.5">
                  <h2 className="eyebrow">Jewellery Specifications</h2>
                  {!silverItem && (
                    <button
                      type="button"
                      onClick={() => setSizeGuideOpen(true)}
                      className="text-[11px] font-semibold tracking-[0.1em] text-[var(--color-gold)] uppercase underline-offset-4 hover:underline"
                    >
                      Interactive Size Guide →
                    </button>
                  )}
                </div>

                <dl className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
                  <div>
                    <dt className="font-semibold tracking-[0.06em] text-foreground uppercase">
                      Metal Details
                    </dt>
                    <dd className="mt-0.5 text-muted-foreground">{specs.metalDetails}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold tracking-[0.06em] text-foreground uppercase">
                      Finish Details
                    </dt>
                    <dd className="mt-0.5 text-muted-foreground">
                      {silverItem
                        ? sanitizeSilverText(specs.goldPlatingDetails)
                        : specs.goldPlatingDetails}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold tracking-[0.06em] text-foreground uppercase">
                      Product Dimensions
                    </dt>
                    <dd className="mt-0.5 text-muted-foreground">{specs.dimensions}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold tracking-[0.06em] text-foreground uppercase">
                      Product Weight
                    </dt>
                    <dd className="mt-0.5 text-muted-foreground">{specs.weightDisplay}</dd>
                  </div>
                  {!silverItem && (
                    <div className="sm:col-span-2">
                      <dt className="font-semibold tracking-[0.06em] text-foreground uppercase">
                        Available Sizes
                      </dt>
                      <dd className="mt-1 flex flex-wrap gap-1.5">
                        {specs.availableSizes.map((size) => (
                          <span
                            key={size}
                            className="rounded-control border border-border bg-secondary/55 px-2.5 py-0.5 text-[11px] font-medium text-foreground"
                          >
                            {size}
                          </span>
                        ))}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              {/* Delivery, PIN Checker, Stock Availability & Returns */}
              <DeliveryPinChecker
                availability={p.availability}
                preorder={p.preorder}
                variant={d.variant}
                remaining={d.remaining}
              />

              {/* Detailed Description, Care Instructions & Dynamic Wix Admin Info Sections */}
              <div className="divide-y divide-border border-y border-border">
                {/* Detailed Description */}
                <div>
                  <button
                    type="button"
                    aria-expanded={openAccordion === "description"}
                    onClick={() =>
                      setOpenAccordion(openAccordion === "description" ? "" : "description")
                    }
                    className="flex w-full items-center justify-between py-3.5 text-left text-xs font-semibold tracking-[0.14em] text-foreground uppercase"
                  >
                    <span>Detailed Product Description</span>
                    <span className="text-base font-normal text-muted-foreground">
                      {openAccordion === "description" ? "−" : "+"}
                    </span>
                  </button>
                  {openAccordion === "description" && (
                    <div className="pb-4 text-sm leading-relaxed text-muted-foreground">
                      {p.descriptionHtml ? (
                        <div
                          className="prose prose-sm max-w-none text-muted-foreground"
                          dangerouslySetInnerHTML={{
                            __html: silverItem
                              ? sanitizeSilverHtml(p.descriptionHtml)
                              : p.descriptionHtml,
                          }}
                        />
                      ) : (
                        <p>
                          Hallmarked 925 sterling silver with a lasting mirror polish,
                          delivered inside our anti-tarnish slate-blue velvet presentation
                          box.
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Product Care Instructions */}
                <div>
                  <button
                    type="button"
                    aria-expanded={openAccordion === "care"}
                    onClick={() => setOpenAccordion(openAccordion === "care" ? "" : "care")}
                    className="flex w-full items-center justify-between py-3.5 text-left text-xs font-semibold tracking-[0.14em] text-foreground uppercase"
                  >
                    <span>Product Care Instructions</span>
                    <span className="text-base font-normal text-muted-foreground">
                      {openAccordion === "care" ? "−" : "+"}
                    </span>
                  </button>
                  {openAccordion === "care" && (
                    <ul className="list-disc space-y-1.5 pb-4 pl-5 text-sm leading-relaxed text-muted-foreground">
                      {specs.careInstructions.map((tip, idx) => (
                        <li key={idx}>{tip}</li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Extra Wix Admin Sections (e.g. Diamond Certification or custom merchant sections) */}
                {specs.extraInfoSections.map((sec) => {
                  const secKey = `extra-${sec.title}`;
                  const isOpen = openAccordion === secKey;
                  return (
                    <div key={sec.title}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenAccordion(isOpen ? "" : secKey)}
                        className="flex w-full items-center justify-between py-3.5 text-left text-xs font-semibold tracking-[0.14em] text-foreground uppercase"
                      >
                        <span>{sec.title}</span>
                        <span className="text-base font-normal text-muted-foreground">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                      {isOpen && (
                        <div
                          className="pb-4 text-sm leading-relaxed text-muted-foreground"
                          dangerouslySetInnerHTML={{
                            __html: silverItem
                              ? sanitizeSilverHtml(sec.html)
                              : sec.html,
                          }}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Frequently Bought Together + You May Also Like (with Quick View) */}
      <ProductRecommendations
        currentProduct={p}
        frequentlyBoughtWith={props.frequentlyBoughtWith ?? []}
        youMayAlsoLike={props.youMayAlsoLike ?? []}
      />

      {/* Customer Reviews & Ratings (with photo upload + verified buyer badges) */}
      <ProductReviewsSection
        productId={p.id}
        productName={p.name}
        productImage={p.gallery[0] ?? p.imageUrl ?? ""}
        selectedVariantLabel={activeFinishLabel}
      />

      {/* Interactive Size Guide Modal */}
      <SizeGuideModal
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        jewelryKind={specs.jewelryKind}
      />
    </div>
  );
}
