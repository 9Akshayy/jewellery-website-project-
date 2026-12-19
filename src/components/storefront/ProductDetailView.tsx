"use client";

import { useState } from "react";
import Link from "next/link";
import { useProductDetail } from "../../hooks/storefront/useProductDetail";
import { imgAttrs } from "../../wix/media";
import type { ProductDetail } from "../../wix/storefront/types";
import OptionPicker from "./OptionPicker";

export default function ProductDetailView(props: {
  initial?: ProductDetail | null;
  slug?: string;
}) {
  const d = useProductDetail(props);
  const [selectedThumb, setSelectedThumb] = useState<string | null>(null);
  const [openSection, setOpenSection] = useState<number>(0);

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
  const gallery = p.gallery || [];
  const activeImage = d.imageUrl || selectedThumb || gallery[0] || "";

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-8 lg:py-12">
      {p.breadcrumbs.length > 0 && (
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-foreground">Home</Link>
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
      )}

      <div className="grid gap-10 md:grid-cols-12 lg:gap-14">
        {/* Gallery column: bounded height on mobile so price & buy stay above fold */}
        <div className="space-y-3 md:col-span-7">
          <div className="relative flex max-h-[45vh] w-full items-center justify-center overflow-hidden border border-border/75 bg-secondary md:aspect-square md:max-h-none">
            {activeImage ? (
              <img
                {...imgAttrs(activeImage, "(min-width: 768px) 55vw, 100vw")}
                alt={p.name}
                className="h-full max-h-[45vh] w-full object-contain md:max-h-none md:object-cover"
              />
            ) : (
              <div className="flex aspect-square w-full items-center justify-center text-xs tracking-widest text-muted-foreground uppercase">
                Niara Jewels
              </div>
            )}

            {p.ribbons.length > 0 && (
              <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-1.5">
                {p.ribbons.map((ribbon) => (
                  <span
                    key={ribbon}
                    className="rounded-control bg-background/94 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-foreground uppercase shadow-xs"
                  >
                    {ribbon}
                  </span>
                ))}
              </div>
            )}
          </div>

          {gallery.length > 1 && (
            <div className="flex gap-2.5 overflow-x-auto pb-1">
              {gallery.map((url, idx) => {
                const isSelected = activeImage === url;
                return (
                  <button
                    key={`${url}-${idx}`}
                    type="button"
                    onClick={() => setSelectedThumb(url)}
                    aria-label={`View image ${idx + 1} of ${p.name}`}
                    className={`h-20 w-20 shrink-0 overflow-hidden border transition-all ${
                      isSelected
                        ? "border-primary ring-1 ring-primary"
                        : "border-border opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img
                      {...imgAttrs(url, "80px")}
                      alt={`${p.name} thumbnail ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Sticky buy column */}
        <div className="md:col-span-5">
          <div className="space-y-6 md:sticky md:top-24">
            <div className="space-y-2.5 border-b border-border pb-5">
              <p className="eyebrow">Niara Jewels Atelier</p>
              <h1 className="font-display text-3xl leading-tight font-medium text-foreground sm:text-4xl">
                {p.name}
              </h1>

              <div className="flex flex-wrap items-baseline gap-3 pt-1 tabular-nums">
                <span className="text-xl font-semibold text-foreground">{d.price}</span>
                {d.compareAtPrice && (
                  <span className="text-sm text-muted-foreground">
                    was <span className="line-through">{d.compareAtPrice}</span>
                  </span>
                )}
                {d.pricePerUnit && (
                  <span className="text-xs text-muted-foreground">{d.pricePerUnit}</span>
                )}
              </div>

              {p.discountNames.length > 0 && (
                <p className="text-xs font-medium text-[var(--color-gold)]">
                  {p.discountNames.join(" · ")}
                </p>
              )}
            </div>

            <OptionPicker detail={d} showQuantity />

            {p.descriptionHtml && (
              <div className="border-t border-border pt-6">
                <h2 className="eyebrow mb-2.5">Design Notes</h2>
                <div
                  className="prose prose-sm max-w-none text-sm leading-relaxed text-muted-foreground"
                  dangerouslySetInnerHTML={{ __html: p.descriptionHtml }}
                />
              </div>
            )}

            {p.infoSections.length > 0 && (
              <div className="divide-y divide-border border-y border-border">
                {p.infoSections.map((sec, idx) => {
                  const isOpen = openSection === idx;
                  return (
                    <div key={sec.title}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenSection(isOpen ? -1 : idx)}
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
                          dangerouslySetInnerHTML={{ __html: sec.html }}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 bg-secondary/70 p-4 text-xs text-muted-foreground">
              <div>
                <p className="font-semibold text-foreground">Hallmarked Purity</p>
                <p className="mt-0.5">2.5-micron 18k vermeil &amp; solid 18k gold</p>
              </div>
              <div>
                <p className="font-semibold text-foreground">Keepsake Box</p>
                <p className="mt-0.5">Complimentary anti-tarnish velvet presentation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
