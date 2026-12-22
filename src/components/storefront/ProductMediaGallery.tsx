"use client";

import { useEffect, useRef, useState } from "react";
import { imgAttrs } from "../../wix/media";
import type { ProductVideo } from "../../wix/storefront/types";

type MediaMode = "photo" | "video" | "spin360";

interface ProductMediaGalleryProps {
  productName: string;
  gallery: string[];
  /** Variant or option choice image override when the user selects a finish. */
  variantImageUrl: string | null;
  videos: ProductVideo[];
  externalVideoUrl: string | null;
  ribbons: string[];
}

export default function ProductMediaGallery({
  productName,
  gallery,
  variantImageUrl,
  videos,
  externalVideoUrl,
  ribbons,
}: ProductMediaGalleryProps) {
  const allPhotos = (() => {
    const base = gallery.length ? [...gallery] : [];
    if (variantImageUrl && !base.includes(variantImageUrl)) {
      base.unshift(variantImageUrl);
    }
    return base;
  })();

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [mode, setMode] = useState<MediaMode>("photo");

  // Zoom state
  const [zoomActive, setZoomActive] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxZoomed, setLightboxZoomed] = useState(false);

  // 360 interactive view state
  const [spinAngle, setSpinAngle] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const draggingRef = useRef<{ active: boolean; startX: number; startAngle: number }>({
    active: false,
    startX: 0,
    startAngle: 0,
  });

  // Sync active thumbnail when variant choice changes its linked image.
  useEffect(() => {
    if (!variantImageUrl) return;
    const idx = allPhotos.indexOf(variantImageUrl);
    if (idx >= 0) {
      setSelectedIndex(idx);
      setMode("photo");
    }
  }, [variantImageUrl]); // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-rotate 360° view when in spin360 mode.
  useEffect(() => {
    if (mode !== "spin360" || !autoRotate) return;
    const id = window.setInterval(() => {
      setSpinAngle((prev) => (prev + 3) % 360);
    }, 55);
    return () => window.clearInterval(id);
  }, [mode, autoRotate]);

  // Escape closes lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight" && allPhotos.length > 1) {
        setSelectedIndex((i) => (i + 1) % allPhotos.length);
      }
      if (e.key === "ArrowLeft" && allPhotos.length > 1) {
        setSelectedIndex((i) => (i - 1 + allPhotos.length) % allPhotos.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, allPhotos.length]);

  const activePhoto = allPhotos[selectedIndex] ?? allPhotos[0] ?? "";
  const primaryVideoUrl = videos[0]?.url ?? externalVideoUrl;
  const hasVideo = Boolean(primaryVideoUrl);
  const has360 = allPhotos.length >= 1;

  // Frame chosen for current 360° rotation across available high-res views
  const spinFrameCount = Math.max(allPhotos.length, 1);
  const spinFrameIndex = Math.floor((spinAngle / 360) * spinFrameCount) % spinFrameCount;
  const spinImage = allPhotos[spinFrameIndex] ?? activePhoto;
  const normalizedYaw = ((spinAngle % 360) - 180) / 180; // -1..1 for subtle studio parallax

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setZoomOrigin({ x, y });
  };

  return (
    <div className="space-y-3">
      {/* Main Media Frame */}
      <div className="relative overflow-hidden border border-border/80 bg-secondary">
        {/* Top Mode Bar + Ribbons */}
        <div className="pointer-events-none absolute inset-x-3.5 top-3.5 z-20 flex flex-wrap items-start justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {ribbons.map((ribbon) => (
              <span
                key={ribbon}
                className="rounded-control bg-background/95 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-foreground uppercase shadow-xs backdrop-blur-xs"
              >
                {ribbon}
              </span>
            ))}
          </div>

          <div className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-border/80 bg-background/95 p-1 shadow-xs backdrop-blur-xs">
            <button
              type="button"
              onClick={() => setMode("photo")}
              className={`rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                mode === "photo"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              HD Photos{allPhotos.length > 1 ? ` (${selectedIndex + 1}/${allPhotos.length})` : ""}
            </button>
            {has360 && (
              <button
                type="button"
                onClick={() => setMode("spin360")}
                className={`rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                  mode === "spin360"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                360° View
              </button>
            )}
            {hasVideo && (
              <button
                type="button"
                onClick={() => setMode("video")}
                className={`rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                  mode === "video"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                ▶ Video
              </button>
            )}
          </div>
        </div>

        {/* Viewport Content */}
        {mode === "video" && primaryVideoUrl ? (
          <div className="flex aspect-square w-full items-center justify-center bg-black/95">
            {/\.(mp4|webm|mov)(\?|$)/i.test(primaryVideoUrl) || primaryVideoUrl.includes("wixstatic") ? (
              <video
                src={primaryVideoUrl}
                poster={videos[0]?.posterUrl ?? activePhoto}
                controls
                autoPlay
                playsInline
                loop
                className="h-full w-full object-contain"
              />
            ) : (
              <iframe
                src={primaryVideoUrl}
                title={`${productName} video`}
                className="h-full w-full border-0"
                allow="autoplay; fullscreen"
              />
            )}
          </div>
        ) : mode === "spin360" ? (
          <div
            className="relative flex aspect-square w-full cursor-grab select-none items-center justify-center overflow-hidden bg-secondary active:cursor-grabbing"
            onPointerDown={(e) => {
              setAutoRotate(false);
              draggingRef.current = { active: true, startX: e.clientX, startAngle: spinAngle };
            }}
            onPointerMove={(e) => {
              if (!draggingRef.current.active) return;
              const delta = e.clientX - draggingRef.current.startX;
              setSpinAngle((draggingRef.current.startAngle + Math.round(delta * 0.9) + 720) % 360);
            }}
            onPointerUp={() => {
              draggingRef.current.active = false;
            }}
            onPointerLeave={() => {
              draggingRef.current.active = false;
            }}
          >
            {spinImage ? (
              <img
                {...imgAttrs(spinImage, "(min-width: 768px) 55vw, 100vw")}
                alt={`${productName} 360 degree view`}
                draggable={false}
                style={{
                  transform: `perspective(1200px) rotateY(${normalizedYaw * 14}deg) scale(1.03)`,
                  transition: draggingRef.current.active ? "none" : "transform 120ms linear",
                }}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-xs tracking-widest text-muted-foreground uppercase">360° View</span>
            )}

            <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3 rounded-md border border-border/80 bg-background/95 px-3.5 py-2.5 shadow-xs backdrop-blur-xs">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-semibold tracking-[0.12em] text-[var(--color-gold)] uppercase">
                  360° Interactive
                </span>
                <span className="text-muted-foreground tabular-nums">{spinAngle}°</span>
              </div>
              <input
                type="range"
                aria-label="Rotate product 360 degrees"
                min={0}
                max={359}
                value={spinAngle}
                onChange={(e) => {
                  setAutoRotate(false);
                  setSpinAngle(Number(e.target.value));
                }}
                className="h-1.5 flex-1 cursor-pointer accent-[var(--color-gold)]"
              />
              <button
                type="button"
                onClick={() => setAutoRotate((v) => !v)}
                className="rounded-control border border-border px-2.5 py-1 text-[10px] font-semibold tracking-[0.1em] text-foreground uppercase hover:border-[var(--color-gold)]"
              >
                {autoRotate ? "Pause" : "Auto-Rotate"}
              </button>
            </div>
          </div>
        ) : (
          <div
            className="group relative flex max-h-[54vh] w-full cursor-zoom-in items-center justify-center overflow-hidden bg-secondary md:aspect-square md:max-h-none"
            onMouseEnter={() => setZoomActive(true)}
            onMouseLeave={() => setZoomActive(false)}
            onMouseMove={handleMouseMove}
            onClick={() => {
              if (activePhoto) {
                setLightboxZoomed(false);
                setLightboxOpen(true);
              }
            }}
          >
            {activePhoto ? (
              <img
                {...imgAttrs(activePhoto, "(min-width: 768px) 58vw, 100vw")}
                alt={productName}
                style={
                  zoomActive
                    ? {
                        transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                        transform: "scale(2.15)",
                      }
                    : undefined
                }
                className="h-full max-h-[54vh] w-full object-contain transition-transform duration-200 ease-out md:max-h-none md:object-cover"
              />
            ) : (
              <div className="flex aspect-square w-full items-center justify-center text-xs tracking-widest text-muted-foreground uppercase">
                Niara Jewels
              </div>
            )}

            {/* Left/Right quick arrows on hover */}
            {allPhotos.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedIndex((i) => (i - 1 + allPhotos.length) % allPhotos.length);
                  }}
                  className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-border/80 bg-background/90 p-2 text-foreground opacity-90 shadow-xs transition hover:bg-background md:opacity-0 md:group-hover:opacity-100"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedIndex((i) => (i + 1) % allPhotos.length);
                  }}
                  className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-border/80 bg-background/90 p-2 text-foreground opacity-90 shadow-xs transition hover:bg-background md:opacity-0 md:group-hover:opacity-100"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </>
            )}

            {activePhoto && (
              <div className="pointer-events-none absolute right-3.5 bottom-3.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background/92 px-3 py-1 text-[10px] font-medium tracking-[0.1em] text-foreground uppercase shadow-xs">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="11" y1="8" x2="11" y2="14" />
                  <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
                <span>Hover to Zoom · Click Fullscreen</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Thumbnail Navigation Strip */}
      {(allPhotos.length > 1 || hasVideo || has360) && (
        <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
          {allPhotos.map((url, idx) => {
            const isSelected = mode === "photo" && selectedIndex === idx;
            return (
              <button
                key={`${url}-${idx}`}
                type="button"
                onClick={() => {
                  setSelectedIndex(idx);
                  setMode("photo");
                }}
                aria-label={`View image ${idx + 1} of ${productName}`}
                className={`h-20 w-20 shrink-0 overflow-hidden border transition-all ${
                  isSelected
                    ? "border-primary ring-1 ring-primary"
                    : "border-border opacity-75 hover:opacity-100"
                }`}
              >
                <img
                  {...imgAttrs(url, "100px")}
                  alt={`${productName} thumbnail ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}

          {has360 && (
            <button
              type="button"
              onClick={() => setMode("spin360")}
              aria-label="Open 360 degree interactive product view"
              className={`flex h-20 w-20 shrink-0 flex-col items-center justify-center gap-1 border bg-secondary/70 text-[10px] font-semibold tracking-[0.12em] uppercase transition-all ${
                mode === "spin360"
                  ? "border-primary text-foreground ring-1 ring-primary"
                  : "border-border text-muted-foreground hover:border-[var(--color-gold)] hover:text-foreground"
              }`}
            >
              <span className="text-base leading-none text-[var(--color-gold)]">360°</span>
              <span>Spin View</span>
            </button>
          )}

          {hasVideo && (
            <button
              type="button"
              onClick={() => setMode("video")}
              aria-label="Watch product video"
              className={`flex h-20 w-20 shrink-0 flex-col items-center justify-center gap-1 border bg-secondary/70 text-[10px] font-semibold tracking-[0.12em] uppercase transition-all ${
                mode === "video"
                  ? "border-primary text-foreground ring-1 ring-primary"
                  : "border-border text-muted-foreground hover:border-[var(--color-gold)] hover:text-foreground"
              }`}
            >
              <span className="text-base leading-none text-[var(--color-gold)]">▶</span>
              <span>Video</span>
            </button>
          )}
        </div>
      )}

      {/* HD Lightbox Modal */}
      {lightboxOpen && activePhoto && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${productName} high resolution zoom`}
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="flex items-center justify-between text-white/90"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-xs font-medium tracking-[0.14em] uppercase">
              {productName} · Photo {selectedIndex + 1} of {allPhotos.length}
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setLightboxZoomed((z) => !z)}
                className="rounded-control border border-white/30 px-3 py-1.5 text-xs tracking-wider uppercase hover:bg-white/10"
              >
                {lightboxZoomed ? "1× Fit" : "2× Zoom"}
              </button>
              <button
                type="button"
                aria-label="Close zoom viewer"
                onClick={() => setLightboxOpen(false)}
                className="rounded-control border border-white/30 px-3 py-1.5 text-xs tracking-wider uppercase hover:bg-white/10"
              >
                Close ✕
              </button>
            </div>
          </div>

          <div
            className="relative flex flex-1 items-center justify-center overflow-auto py-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              {...imgAttrs(activePhoto, "1600px")}
              alt={`${productName} high resolution`}
              onClick={() => setLightboxZoomed((z) => !z)}
              className={`max-h-[82vh] rounded-xs object-contain transition-transform duration-300 ${
                lightboxZoomed ? "scale-175 cursor-zoom-out" : "cursor-zoom-in"
              }`}
            />
          </div>
        </div>
      )}
    </div>
  );
}
