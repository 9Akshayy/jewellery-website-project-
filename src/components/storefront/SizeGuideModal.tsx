"use client";

import { useEffect, useState } from "react";
import type { JewelryKind } from "../../lib/pdp-metadata";

type TabId = "ring" | "bracelet" | "necklace" | "earring";

function defaultTab(kind: JewelryKind): TabId {
  if (kind === "bracelet") return "bracelet";
  if (kind === "necklace" || kind === "mangalsutra") return "necklace";
  if (kind === "earring") return "earring";
  return "ring";
}

const RING_ROWS = [
  { indian: "8", us: "4.5", diameter: "15.3 mm", circumference: "48.0 mm" },
  { indian: "10", us: "5.25", diameter: "15.9 mm", circumference: "50.0 mm" },
  { indian: "12", us: "6", diameter: "16.5 mm", circumference: "51.9 mm" },
  { indian: "14", us: "6.75", diameter: "17.2 mm", circumference: "54.0 mm" },
  { indian: "16", us: "7.5", diameter: "17.8 mm", circumference: "55.9 mm" },
  { indian: "18", us: "8.5", diameter: "18.5 mm", circumference: "58.1 mm" },
  { indian: "20", us: "9.5", diameter: "19.1 mm", circumference: "60.0 mm" },
];

export default function SizeGuideModal({
  open,
  onClose,
  jewelryKind,
}: {
  open: boolean;
  onClose: () => void;
  jewelryKind: JewelryKind;
}) {
  const [tab, setTab] = useState<TabId>(() => defaultTab(jewelryKind));
  const [fingerMm, setFingerMm] = useState(54);

  useEffect(() => {
    setTab(defaultTab(jewelryKind));
  }, [jewelryKind]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const suggestedRing =
    RING_ROWS.reduce((best, row) => {
      const c = parseFloat(row.circumference);
      const bestC = parseFloat(best.circumference);
      return Math.abs(c - fingerMm) < Math.abs(bestC - fingerMm) ? row : best;
    }, RING_ROWS[0]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Size Guide"
      onClick={onClose}
    >
      <div
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto border border-border bg-background p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
          <div>
            <p className="eyebrow">Niara Atelier Fit Reference</p>
            <h2 className="mt-1 font-display text-2xl font-medium text-foreground sm:text-3xl">
              Interactive Size Guide
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close size guide"
            className="rounded-control border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            Close ✕
          </button>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {(
            [
              { id: "ring", label: "Rings" },
              { id: "bracelet", label: "Bracelets & Cuffs" },
              { id: "necklace", label: "Chains & Necklaces" },
              { id: "earring", label: "Earrings" },
            ] as { id: TabId; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-control border px-3.5 py-1.5 text-xs font-medium tracking-[0.1em] uppercase transition-colors ${
                tab === item.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-foreground hover:border-[var(--color-gold)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === "ring" && (
          <div className="mt-6 space-y-5">
            {/* Interactive Circumference Finder */}
            <div className="border border-border bg-secondary/50 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-[0.12em] text-foreground uppercase">
                  Interactive Ring Size Finder
                </span>
                <span className="rounded-full bg-primary px-3 py-0.5 text-xs font-semibold text-primary-foreground">
                  Recommended: Indian Size {suggestedRing.indian} (US {suggestedRing.us})
                </span>
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">
                Wrap a strip of paper snugly around your finger base, measure the length in mm, and
                drag the slider below:
              </p>
              <div className="mt-3 flex items-center gap-4">
                <input
                  type="range"
                  aria-label="Finger circumference in millimetres"
                  min={47}
                  max={62}
                  step={0.5}
                  value={fingerMm}
                  onChange={(e) => setFingerMm(Number(e.target.value))}
                  className="h-1.5 flex-1 cursor-pointer accent-[var(--color-gold)]"
                />
                <span className="min-w-20 text-right text-sm font-semibold text-foreground tabular-nums">
                  {fingerMm} mm
                </span>
              </div>
            </div>

            <div className="overflow-x-auto border border-border">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="border-b border-border bg-secondary/70 text-[11px] uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-4 py-2.5">Indian Size</th>
                    <th className="px-4 py-2.5">US Size</th>
                    <th className="px-4 py-2.5">Inner Diameter</th>
                    <th className="px-4 py-2.5">Circumference</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {RING_ROWS.map((row) => (
                    <tr
                      key={row.indian}
                      className={
                        row.indian === suggestedRing.indian ? "bg-[var(--color-gold-soft)]/50 font-medium" : ""
                      }
                    >
                      <td className="px-4 py-2.5 text-foreground">{row.indian}</td>
                      <td className="px-4 py-2.5 text-muted-foreground">{row.us}</td>
                      <td className="px-4 py-2.5 text-muted-foreground tabular-nums">{row.diameter}</td>
                      <td className="px-4 py-2.5 text-muted-foreground tabular-nums">{row.circumference}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "bracelet" && (
          <div className="mt-6 space-y-4 text-sm text-muted-foreground">
            <p>
              Measure your wrist bone circumference with a flexible tape and add 1.5 cm for a comfortable
              drape. Most Niara chain bracelets feature a 2.5 cm adjustable extender.
            </p>
            <div className="overflow-x-auto border border-border">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="border-b border-border bg-secondary/70 text-[11px] uppercase tracking-wider">
                  <tr>
                    <th className="px-4 py-2.5">Size</th>
                    <th className="px-4 py-2.5">Wrist Size</th>
                    <th className="px-4 py-2.5">Bracelet Length / Diameter</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  <tr><td className="px-4 py-2.5 text-foreground">Small (2-2)</td><td className="px-4 py-2.5">14.0 – 15.2 cm</td><td className="px-4 py-2.5">16.5 cm · Ø 54 mm</td></tr>
                  <tr><td className="px-4 py-2.5 text-foreground">Medium (2-4)</td><td className="px-4 py-2.5">15.3 – 16.5 cm</td><td className="px-4 py-2.5">17.8 cm · Ø 57 mm</td></tr>
                  <tr><td className="px-4 py-2.5 text-foreground">Large (2-6)</td><td className="px-4 py-2.5">16.6 – 18.0 cm</td><td className="px-4 py-2.5">19.0 cm · Ø 60 mm</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "necklace" && (
          <div className="mt-6 space-y-4 text-sm text-muted-foreground">
            <p>
              Use the drop guide below to choose how your chain or Mini Mangalsutra sits along the
              collarbone. Every Niara necklace includes a 2-inch extender chain for layering.
            </p>
            <ul className="divide-y divide-border border border-border">
              <li className="flex justify-between px-4 py-3"><span className="font-medium text-foreground">14&quot; (35 cm) — Choker</span><span>Sits snugly around the base of the neck</span></li>
              <li className="flex justify-between px-4 py-3"><span className="font-medium text-foreground">16&quot; (40 cm) — Collarbone</span><span>Classic everyday Mini Mangalsutra &amp; pendant drop</span></li>
              <li className="flex justify-between px-4 py-3"><span className="font-medium text-foreground">18&quot; (45 cm) — Princess</span><span>Sits just below the collarbone · ideal for layering</span></li>
              <li className="flex justify-between px-4 py-3"><span className="font-medium text-foreground">20&quot;–22&quot; (50–55 cm)</span><span>Extended drop suited for HIM chains &amp; statement medallions</span></li>
            </ul>
          </div>
        )}

        {tab === "earring" && (
          <div className="mt-6 space-y-4 text-sm text-muted-foreground">
            <p>
              Every pair is balanced for featherlight all-day comfort over hallmarked 925 sterling silver posts.
            </p>
            <ul className="divide-y divide-border border border-border">
              <li className="flex justify-between px-4 py-3"><span className="font-medium text-foreground">Mini Studs &amp; Huggies</span><span>5 mm – 12 mm · hugs the earlobe</span></li>
              <li className="flex justify-between px-4 py-3"><span className="font-medium text-foreground">Signature Hoops</span><span>16 mm – 26 mm · everyday architectural frame</span></li>
              <li className="flex justify-between px-4 py-3"><span className="font-medium text-foreground">Drops &amp; Chandbalis</span><span>28 mm – 48 mm · festive shoulder-skimming drape</span></li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
