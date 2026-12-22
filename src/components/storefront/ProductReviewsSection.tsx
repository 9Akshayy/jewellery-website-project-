"use client";

import { useEffect, useMemo, useState } from "react";
import {
  getSeededReviewsForProduct,
  type CustomerReview,
} from "../../lib/pdp-metadata";

function StarRow({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-[var(--color-gold)]" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={star <= Math.round(rating) ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </span>
  );
}

/** Downscales uploaded customer photos in the browser to keep submissions fast and lightweight. */
async function resizeUploadToDataUrl(file: File): Promise<string> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read image"));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error("Invalid image file"));
    el.src = dataUrl;
  });

  const maxSide = 720;
  const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(img.width * scale));
  canvas.height = Math.max(1, Math.round(img.height * scale));
  const ctx = canvas.getContext("2d");
  ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.82);
}

export default function ProductReviewsSection({
  productId,
  productName,
  productImage,
  selectedVariantLabel,
}: {
  productId: string;
  productName: string;
  productImage: string;
  selectedVariantLabel?: string;
}) {
  const storageKey = `niara-reviews-${productId}`;
  const [reviews, setReviews] = useState<CustomerReview[]>(() =>
    getSeededReviewsForProduct(productId, productImage)
  );
  const [filter, setFilter] = useState<"all" | "verified" | "photos">("all");
  const [formOpen, setFormOpen] = useState(false);

  // Form fields
  const [author, setAuthor] = useState("");
  const [location, setLocation] = useState("");
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [photos, setPhotos] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedNote, setSubmittedNote] = useState(false);
  const [previewPhoto, setPreviewPhoto] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      let localCustom: CustomerReview[] = [];
      try {
        const raw = window.localStorage.getItem(storageKey);
        if (raw) localCustom = JSON.parse(raw) as CustomerReview[];
      } catch {
        localCustom = [];
      }

      try {
        const q = new URLSearchParams({ productId, ...(productImage ? { productImage } : {}) });
        const res = await fetch(`/api/reviews?${q.toString()}`);
        if (res.ok) {
          const data = (await res.json()) as { reviews?: CustomerReview[] };
          if (active && Array.isArray(data.reviews)) {
            const seen = new Set(data.reviews.map((r) => r.id));
            const merged = [...localCustom.filter((r) => !seen.has(r.id)), ...data.reviews];
            setReviews(merged);
            return;
          }
        }
      } catch {
        /* fallback to local + seeded */
      }

      if (active && localCustom.length) {
        setReviews([...localCustom, ...getSeededReviewsForProduct(productId, productImage)]);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [productId, productImage, storageKey]);

  const stats = useMemo(() => {
    const count = reviews.length || 1;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    const avg = (sum / count).toFixed(1);
    const dist = [5, 4, 3, 2, 1].map((stars) => {
      const c = reviews.filter((r) => Math.round(r.rating) === stars).length;
      return { stars, count: c, pct: Math.round((c / count) * 100) };
    });
    const allPhotos = reviews.flatMap((r) => r.photos);
    return { avg, count: reviews.length, dist, allPhotos };
  }, [reviews]);

  const filtered = useMemo(() => {
    if (filter === "verified") return reviews.filter((r) => r.verified);
    if (filter === "photos") return reviews.filter((r) => r.photos.length > 0);
    return reviews;
  }, [reviews, filter]);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []).slice(0, 3 - photos.length);
    if (!files.length) return;
    try {
      const encoded = await Promise.all(files.map(resizeUploadToDataUrl));
      setPhotos((prev) => [...prev, ...encoded].slice(0, 3));
      setFormError(null);
    } catch {
      setFormError("Could not process one of the selected images. Please upload JPG or PNG.");
    }
    e.target.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!author.trim() || !comment.trim()) {
      setFormError("Please enter your name and review experience.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId,
          author,
          location: location || "India",
          rating,
          title: title || "Beautiful Niara Craftsmanship",
          comment,
          variantLabel: selectedVariantLabel,
          photos,
        }),
      });
      const data = (await res.json()) as { review?: CustomerReview; error?: string };
      if (!res.ok || !data.review) {
        throw new Error(data.error || "Unable to submit review.");
      }

      const saved = data.review;
      setReviews((prev) => [saved, ...prev]);
      try {
        const existingLocalRaw = window.localStorage.getItem(storageKey);
        const existingLocal = existingLocalRaw ? (JSON.parse(existingLocalRaw) as CustomerReview[]) : [];
        window.localStorage.setItem(storageKey, JSON.stringify([saved, ...existingLocal].slice(0, 20)));
      } catch {
        /* ignore quota errors */
      }

      setAuthor("");
      setLocation("");
      setTitle("");
      setComment("");
      setPhotos([]);
      setRating(5);
      setFormOpen(false);
      setSubmittedNote(true);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Could not submit review.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="reviews" className="mx-auto max-w-[1440px] border-t border-border px-4 py-12 sm:px-8 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
        <div>
          <p className="eyebrow">Client Impressions</p>
          <h2 className="mt-1 font-display text-3xl font-medium text-foreground sm:text-4xl">
            Customer Reviews &amp; Ratings
          </h2>
        </div>
        <button
          type="button"
          onClick={() => {
            setFormOpen((v) => !v);
            setSubmittedNote(false);
          }}
          className="rounded-control bg-primary px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-primary-foreground uppercase transition-opacity hover:opacity-90"
        >
          {formOpen ? "Close Review Form" : "Write a Review"}
        </button>
      </div>

      {/* Rating Summary + Photo Strip */}
      <div className="mt-6 grid gap-6 border border-border/80 bg-secondary/45 p-5 sm:p-7 lg:grid-cols-12">
        <div className="flex flex-col justify-center gap-2 lg:col-span-4">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-5xl font-medium text-foreground tabular-nums">
              {stats.avg}
            </span>
            <div>
              <StarRow rating={Number(stats.avg)} size={16} />
              <p className="mt-1 text-xs text-muted-foreground">
                Based on {stats.count} customer {stats.count === 1 ? "review" : "reviews"} for{" "}
                <span className="text-foreground">{productName}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-2 lg:col-span-4">
          {stats.dist.map((row) => (
            <div key={row.stars} className="flex items-center gap-3 text-xs">
              <span className="w-10 text-muted-foreground tabular-nums">{row.stars} ★</span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-border/80">
                <div
                  className="h-full rounded-full bg-[var(--color-gold)]"
                  style={{ width: `${row.pct}%` }}
                />
              </div>
              <span className="w-8 text-right text-muted-foreground tabular-nums">{row.count}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-center lg:col-span-4">
          <p className="text-xs font-semibold tracking-[0.12em] text-foreground uppercase">
            Customer Gallery ({stats.allPhotos.length})
          </p>
          {stats.allPhotos.length > 0 ? (
            <div className="mt-2.5 flex flex-wrap gap-2">
              {stats.allPhotos.slice(0, 6).map((src, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setPreviewPhoto(src)}
                  className="h-16 w-16 overflow-hidden border border-border transition-transform hover:scale-105"
                >
                  <img src={src} alt={`Customer photo ${idx + 1}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-xs text-muted-foreground">
              Share a photo of your piece when leaving a review.
            </p>
          )}
        </div>
      </div>

      {submittedNote && (
        <div className="mt-4 border border-emerald-600/35 bg-emerald-50/80 px-4 py-3 text-xs font-medium text-emerald-950">
          Thank you for sharing your feedback! Your review is now live below.
        </div>
      )}

      {/* Write a Review Form */}
      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-4 border border-border bg-background p-5 shadow-xs sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
            <h3 className="font-display text-2xl font-medium text-foreground">
              Share Your Experience
            </h3>
            <div className="flex items-center gap-1.5">
              <span className="mr-1 text-xs font-medium text-muted-foreground">Your Rating:</span>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} stars`}
                  className="p-0.5 text-[var(--color-gold)] transition-transform hover:scale-110"
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill={star <= rating ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5 text-xs font-medium text-muted-foreground uppercase">
              Your Name *
              <input
                type="text"
                required
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g. Kavya Sharma"
                className="rounded-control border border-border bg-background px-3 py-2 text-sm normal-case text-foreground"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-xs font-medium text-muted-foreground uppercase">
              City
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Mumbai"
                className="rounded-control border border-border bg-background px-3 py-2 text-sm normal-case text-foreground"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5 text-xs font-medium text-muted-foreground uppercase">
            Review Headline
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Summarize your impression"
              className="rounded-control border border-border bg-background px-3 py-2 text-sm normal-case text-foreground"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-medium text-muted-foreground uppercase">
            Your Review *
            <textarea
              required
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share details on finish, shine, comfort, or packaging..."
              className="rounded-control border border-border bg-background px-3 py-2 text-sm normal-case text-foreground"
            />
          </label>

          {/* Upload Review Photos */}
          <div className="space-y-2">
            <span className="block text-xs font-medium text-muted-foreground uppercase">
              Upload Photos (Optional, up to 3)
            </span>
            <div className="flex flex-wrap items-center gap-3">
              {photos.length < 3 && (
                <label className="cursor-pointer rounded-control border border-dashed border-[var(--color-gold)] px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-[var(--color-gold-soft)]/50">
                  + Choose Photos
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handlePhotoUpload}
                    className="sr-only"
                  />
                </label>
              )}
              {photos.map((src, idx) => (
                <div key={idx} className="relative h-16 w-16 border border-border">
                  <img src={src} alt={`Upload preview ${idx + 1}`} className="h-full w-full object-cover" />
                  <button
                    type="button"
                    aria-label="Remove uploaded photo"
                    onClick={() => setPhotos((prev) => prev.filter((_, i) => i !== idx))}
                    className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          {formError && <p className="text-xs text-destructive">{formError}</p>}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="rounded-control border border-border px-4 py-2 text-xs font-medium text-muted-foreground uppercase hover:text-foreground"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-control bg-primary px-6 py-2 text-xs font-semibold tracking-[0.14em] text-primary-foreground uppercase disabled:opacity-50"
            >
              {submitting ? "Publishing…" : "Submit Review"}
            </button>
          </div>
        </form>
      )}

      {/* Filter Bar */}
      <div className="mt-6 flex flex-wrap gap-2">
        {(
          [
            { id: "all", label: `All Reviews (${reviews.length})` },
            { id: "verified", label: `Verified Buyers (${reviews.filter((r) => r.verified).length})` },
            { id: "photos", label: `With Photos (${reviews.filter((r) => r.photos.length > 0).length})` },
          ] as { id: "all" | "verified" | "photos"; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`rounded-control border px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] uppercase transition-colors ${
              filter === tab.id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-foreground hover:border-[var(--color-gold)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Reviews Grid */}
      <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((rev) => (
          <article key={rev.id} className="flex flex-col justify-between border border-border/80 bg-background p-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <StarRow rating={rev.rating} />
                <span className="text-[11px] text-muted-foreground tabular-nums">{rev.createdAt}</span>
              </div>
              <h3 className="mt-2.5 font-display text-xl font-medium text-foreground">
                {rev.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{rev.comment}</p>

              {rev.photos.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {rev.photos.map((photo, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setPreviewPhoto(photo)}
                      className="h-16 w-16 overflow-hidden border border-border transition-transform hover:scale-105"
                    >
                      <img src={photo} alt={`${rev.author} review photo`} className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3 text-xs">
              <div>
                <span className="font-semibold text-foreground">{rev.author}</span>
                {rev.location && <span className="text-muted-foreground"> · {rev.location}</span>}
                {rev.variantLabel && (
                  <p className="text-[11px] text-muted-foreground">Finish: {rev.variantLabel}</p>
                )}
              </div>
              {rev.verified && (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-600/30 bg-emerald-50/70 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-emerald-900 uppercase">
                  ✓ Verified Buyer
                </span>
              )}
            </div>
          </article>
        ))}
      </div>

      {previewPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewPhoto(null)}
        >
          <img src={previewPhoto} alt="Customer photo preview" className="max-h-[85vh] max-w-full object-contain" />
        </div>
      )}
    </section>
  );
}
