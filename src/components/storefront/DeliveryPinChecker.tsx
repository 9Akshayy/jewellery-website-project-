"use client";

import { useState } from "react";
import type { Availability, ProductVariant } from "../../wix/storefront/types";

interface DeliveryPinCheckerProps {
  availability: Availability;
  preorder: boolean;
  variant: ProductVariant | null;
  remaining: number | null;
}

interface PinEstimate {
  pin: string;
  cityLabel: string;
  windowText: string;
  codAvailable: boolean;
}

function resolvePinEstimate(pin: string): PinEstimate {
  const firstTwo = pin.slice(0, 2);
  const metroMap: Record<string, string> = {
    "40": "Mumbai & Thane Metro",
    "41": "Pune Region",
    "11": "New Delhi NCR",
    "12": "Gurugram / Faridabad NCR",
    "20": "Noida NCR",
    "56": "Bengaluru Metro",
    "50": "Hyderabad Metro",
    "60": "Chennai Metro",
    "70": "Kolkata Metro",
    "38": "Ahmedabad & Gandhinagar",
    "30": "Jaipur Region",
  };
  const metro = metroMap[firstTwo];
  if (metro) {
    return {
      pin,
      cityLabel: metro,
      windowText: "Express Insured Delivery in 2–4 business days (dispatches within 24 hrs)",
      codAvailable: true,
    };
  }
  return {
    pin,
    cityLabel: `PIN ${pin}`,
    windowText: "Standard Insured Delivery in 4–7 business days via BlueDart / Delhivery",
    codAvailable: true,
  };
}

export default function DeliveryPinChecker({
  availability,
  preorder,
  variant,
  remaining,
}: DeliveryPinCheckerProps) {
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState<string | null>(null);
  const [estimate, setEstimate] = useState<PinEstimate | null>(null);

  // Stock availability determination (live variant when resolved, else product summary)
  const stockBadge = (() => {
    if (variant) {
      if (!variant.inStock && variant.preorderEnabled) {
        return {
          label: "Pre-Order Available",
          dotClass: "bg-[var(--color-gold)]",
          boxClass: "border-[var(--color-gold)]/45 bg-[var(--color-gold-soft)]/60 text-foreground",
          detail: variant.preorderMessage || "Crafted to order · ships in 5–7 days",
        };
      }
      if (!variant.inStock) {
        return {
          label: "Out of Stock",
          dotClass: "bg-destructive",
          boxClass: "border-destructive/30 bg-destructive/5 text-destructive",
          detail: "Use Notify Me above to receive an instant restock alert",
        };
      }
      if (remaining !== null && remaining > 0 && remaining <= 5) {
        return {
          label: `Limited Stock · Only ${remaining} Left`,
          dotClass: "bg-amber-600",
          boxClass: "border-amber-500/40 bg-amber-50/80 text-amber-900",
          detail: "Small-batch craft — reserve yours before batch closes",
        };
      }
      return {
        label: "In Stock · Ready to Dispatch",
        dotClass: "bg-emerald-600",
        boxClass: "border-emerald-600/30 bg-emerald-50/70 text-emerald-950",
        detail: "Same-day or next-business-day insured dispatch",
      };
    }

    if (availability === "OUT_OF_STOCK" && preorder) {
      return {
        label: "Pre-Order Available",
        dotClass: "bg-[var(--color-gold)]",
        boxClass: "border-[var(--color-gold)]/45 bg-[var(--color-gold-soft)]/60 text-foreground",
        detail: "Made in small batches · ships cleanly with tracking",
      };
    }
    if (availability === "OUT_OF_STOCK") {
      return {
        label: "Out of Stock",
        dotClass: "bg-destructive",
        boxClass: "border-destructive/30 bg-destructive/5 text-destructive",
        detail: "Currently sold out across finishes",
      };
    }
    if (availability === "PARTIALLY_OUT_OF_STOCK") {
      return {
        label: "Limited Stock Across Sizes",
        dotClass: "bg-amber-600",
        boxClass: "border-amber-500/40 bg-amber-50/80 text-amber-900",
        detail: "Select a finish or size above to confirm availability",
      };
    }
    return {
      label: "In Stock · Ready to Dispatch",
      dotClass: "bg-emerald-600",
      boxClass: "border-emerald-600/30 bg-emerald-50/70 text-emerald-950",
      detail: "Dispatches from our atelier within 24–48 business hours",
    };
  })();

  const handleCheckPin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pinInput.replace(/\D/g, "").slice(0, 6);
    if (cleaned.length !== 6) {
      setPinError("Please enter a valid 6-digit Indian PIN code.");
      setEstimate(null);
      return;
    }
    setPinError(null);
    setEstimate(resolvePinEstimate(cleaned));
  };

  return (
    <div className="space-y-4 border border-border/80 bg-secondary/45 p-4">
      {/* Stock Status */}
      <div className={`flex flex-wrap items-center justify-between gap-2 border px-3 py-2 text-xs ${stockBadge.boxClass}`}>
        <span className="inline-flex items-center gap-2 font-semibold tracking-[0.06em] uppercase">
          <span className={`h-2 w-2 rounded-full ${stockBadge.dotClass}`} aria-hidden="true" />
          {stockBadge.label}
        </span>
        <span className="text-[11px] opacity-85">{stockBadge.detail}</span>
      </div>

      {/* Delivery & PIN Checker */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold tracking-[0.12em] text-foreground uppercase">
            Delivery &amp; PIN Availability
          </span>
          <span className="text-[11px] font-medium text-[var(--color-gold)]">
            Free Insured Shipping
          </span>
        </div>

        <form onSubmit={handleCheckPin} className="flex gap-2">
          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value.replace(/\D/g, "").slice(0, 6))}
            placeholder="Enter 6-digit PIN code (e.g. 400001)"
            aria-label="Enter 6-digit delivery PIN code"
            className="min-w-0 flex-1 rounded-control border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-[var(--color-gold)] focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-control border border-foreground bg-background px-4 py-2 text-xs font-semibold tracking-[0.12em] text-foreground uppercase transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Check
          </button>
        </form>

        {pinError && <p className="text-xs text-destructive">{pinError}</p>}

        {estimate ? (
          <div className="space-y-1 border-l-2 border-[var(--color-gold)] bg-background/85 px-3 py-2 text-xs">
            <p className="font-semibold text-foreground">
              Delivering to {estimate.cityLabel} ({estimate.pin})
            </p>
            <p className="text-muted-foreground">{estimate.windowText}</p>
            {estimate.codAvailable && (
              <p className="text-[11px] text-muted-foreground">
                UPI, Cards, NetBanking &amp; Cash on Delivery eligible · Complimentary Velvet Keepsake Box
              </p>
            )}
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            Estimated delivery: <strong className="font-medium text-foreground">3–6 business days</strong> across India · Dispatched in tamper-proof insured packaging.
          </p>
        )}
      </div>

      {/* Clear Return & Exchange Policy */}
      <div className="grid grid-cols-1 gap-2 border-t border-border/80 pt-3 text-xs sm:grid-cols-3">
        <div className="bg-background/80 p-2.5">
          <p className="font-semibold text-foreground">15-Day Returns</p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            Hassle-free returns &amp; complimentary ring size exchange
          </p>
        </div>
        <div className="bg-background/80 p-2.5">
          <p className="font-semibold text-foreground">925 Certified</p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            Hallmarked 925 sterling silver with 14K / 18K gold plating
          </p>
        </div>
        <div className="bg-background/80 p-2.5">
          <p className="font-semibold text-foreground">6-Month Warranty</p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            Plating care &amp; clasp protection included
          </p>
        </div>
      </div>
    </div>
  );
}
