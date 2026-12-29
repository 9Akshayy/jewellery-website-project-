"use client";

import { useEffect, useState } from "react";
import type { Availability, ProductVariant } from "../../wix/storefront/types";

interface DeliveryPinCheckerProps {
  availability: Availability;
  preorder: boolean;
  variant: ProductVariant | null;
  remaining: number | null;
}

interface PincodeSuggestion {
  pincode: string;
  officeName: string;
  area: string;
  city: string;
  district: string;
  state: string;
  deliveryWindow: string;
  expressEligible: boolean;
  codAvailable: boolean;
}

export interface SavedDeliveryAddress {
  fullName: string;
  phone: string;
  houseFlat: string;
  streetLandmark: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  deliveryWindow: string;
}

export const DELIVERY_ADDRESS_STORAGE_KEY = "niara-delivery-address";

export default function DeliveryPinChecker({
  availability,
  preorder,
  variant,
  remaining,
}: DeliveryPinCheckerProps) {
  const [pinOrCityInput, setPinOrCityInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [pinError, setPinError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<PincodeSuggestion[]>([]);
  const [selected, setSelected] = useState<PincodeSuggestion | null>(null);

  // Full Address Entry State
  const [addressOpen, setAddressOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [houseFlat, setHouseFlat] = useState("");
  const [streetLandmark, setStreetLandmark] = useState("");
  const [savedNotice, setSavedNotice] = useState(false);

  // Hydrate previously saved delivery address from localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(DELIVERY_ADDRESS_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as SavedDeliveryAddress;
      if (parsed?.pincode) {
        setPinOrCityInput(parsed.pincode);
        setFullName(parsed.fullName ?? "");
        setPhone(parsed.phone ?? "");
        setHouseFlat(parsed.houseFlat ?? "");
        setStreetLandmark(parsed.streetLandmark ?? "");
        setSelected({
          pincode: parsed.pincode,
          officeName: parsed.area,
          area: parsed.area,
          city: parsed.city,
          district: parsed.city,
          state: parsed.state,
          deliveryWindow: parsed.deliveryWindow || "Insured Delivery in 3–6 business days",
          expressEligible: true,
          codAvailable: true,
        });
      }
    } catch {
      /* ignore corrupt storage */
    }
  }, []);

  const stockBadge = (() => {
    if (variant) {
      if (!variant.inStock && variant.preorderEnabled) {
        return {
          label: "Pre-Order Available",
          dotClass: "bg-[var(--color-gold)]",
          boxClass: "border-[var(--color-gold)]/45 bg-[var(--color-gold-soft)]/70 text-foreground",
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
          detail: "Small-batch 925 silver — reserve yours early",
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
        boxClass: "border-[var(--color-gold)]/45 bg-[var(--color-gold-soft)]/70 text-foreground",
        detail: "Made in small batches · ships with tracking",
      };
    }
    if (availability === "OUT_OF_STOCK") {
      return {
        label: "Out of Stock",
        dotClass: "bg-destructive",
        boxClass: "border-destructive/30 bg-destructive/5 text-destructive",
        detail: "Currently sold out",
      };
    }
    return {
      label: "In Stock · Ready to Dispatch",
      dotClass: "bg-emerald-600",
      boxClass: "border-emerald-600/30 bg-emerald-50/70 text-emerald-950",
      detail: "Dispatches from our atelier within 24–48 business hours",
    };
  })();

  const performLookup = async (rawValue: string) => {
    const trimmed = rawValue.trim();
    const digitsOnly = trimmed.replace(/\D/g, "");
    const isPin = digitsOnly.length === 6 && digitsOnly.length === trimmed.replace(/\s/g, "").length;

    if (trimmed.length < 2) {
      setPinError("Enter a 6-digit PIN code or city/locality name (e.g. 400001 or Pune).");
      return;
    }

    setLoading(true);
    setPinError(null);
    setSavedNotice(false);

    try {
      const param = isPin
        ? `pin=${encodeURIComponent(digitsOnly)}`
        : `q=${encodeURIComponent(trimmed)}`;
      const res = await fetch(`/api/pincode?${param}`);
      const data = (await res.json()) as {
        suggestions?: PincodeSuggestion[];
        error?: string;
      };
      if (!res.ok) {
        throw new Error(data.error || "Unable to fetch delivery details.");
      }
      const list = Array.isArray(data.suggestions) ? data.suggestions : [];
      if (list.length === 0) {
        setPinError("No matching locations found. Try a valid 6-digit Indian PIN code or city name.");
        setSuggestions([]);
        return;
      }
      setSuggestions(list);
      setSelected(list[0]);
      if (list.length === 1) {
        setAddressOpen(true);
      }
    } catch (e) {
      setPinError(e instanceof Error ? e.message : "Could not check delivery right now.");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) {
      setPinError("Please look up a valid PIN code first.");
      return;
    }
    const payload: SavedDeliveryAddress = {
      fullName: fullName.trim(),
      phone: phone.trim(),
      houseFlat: houseFlat.trim(),
      streetLandmark: streetLandmark.trim(),
      area: selected.area,
      city: selected.city,
      state: selected.state,
      pincode: selected.pincode,
      deliveryWindow: selected.deliveryWindow,
    };
    try {
      window.localStorage.setItem(DELIVERY_ADDRESS_STORAGE_KEY, JSON.stringify(payload));
      window.dispatchEvent(new Event("niara-address-updated"));
      setSavedNotice(true);
      setAddressOpen(false);
    } catch {
      setPinError("Unable to save address in browser storage.");
    }
  };

  return (
    <div className="space-y-4 rounded-2xl border border-border/80 bg-secondary/55 p-4">
      {/* Stock Status */}
      <div className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs ${stockBadge.boxClass}`}>
        <span className="inline-flex items-center gap-2 font-semibold tracking-[0.06em] uppercase">
          <span className={`h-2 w-2 rounded-full ${stockBadge.dotClass}`} aria-hidden="true" />
          {stockBadge.label}
        </span>
        <span className="text-[11px] opacity-85">{stockBadge.detail}</span>
      </div>

      {/* Location Search Box + Auto-Fetch Address by PIN */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold tracking-[0.12em] text-foreground uppercase">
            Delivery Location &amp; PIN Auto-Fill
          </span>
          <span className="text-[11px] font-medium text-[var(--color-gold)]">
            Free Insured Shipping
          </span>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void performLookup(pinOrCityInput);
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={pinOrCityInput}
            onChange={(e) => {
              const val = e.target.value;
              setPinOrCityInput(val);
              setSavedNotice(false);
              // Automatically trigger PIN lookup as soon as 6 digits are entered
              if (/^\d{6}$/.test(val.trim())) {
                void performLookup(val.trim());
              }
            }}
            placeholder="Search PIN code or city (e.g. 411045 or Mumbai)"
            aria-label="Search delivery PIN code or city"
            className="min-w-0 flex-1 rounded-full border border-border bg-background px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground/75 focus:border-[var(--color-gold)] focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-full bg-primary px-5 py-2 text-xs font-semibold tracking-[0.12em] text-primary-foreground uppercase transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Checking…" : "Search"}
          </button>
        </form>

        {pinError && <p className="text-xs text-destructive">{pinError}</p>}

        {/* Automatic Address Suggestions Dropdown/List */}
        {suggestions.length > 1 && (
          <div className="space-y-1.5 rounded-xl bg-background/90 p-2.5 ring-1 ring-border/70">
            <p className="px-1 text-[10.5px] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
              Select your area ({suggestions.length} suggestions found)
            </p>
            <div className="max-h-36 space-y-1 overflow-y-auto">
              {suggestions.map((s) => {
                const isActive = selected?.officeName === s.officeName && selected?.pincode === s.pincode;
                return (
                  <button
                    key={`${s.pincode}-${s.officeName}`}
                    type="button"
                    onClick={() => {
                      setSelected(s);
                      setPinOrCityInput(s.pincode);
                      setAddressOpen(true);
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-secondary text-foreground"
                    }`}
                  >
                    <span className="truncate font-medium">
                      {s.officeName}, {s.city}, {s.state}
                    </span>
                    <span className={`ml-2 shrink-0 tabular-nums ${isActive ? "text-primary-foreground/85" : "text-muted-foreground"}`}>
                      {s.pincode}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {selected ? (
          <div className="space-y-2 rounded-xl border-l-2 border-[var(--color-gold)] bg-background/90 px-3.5 py-2.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-semibold text-foreground">
                {selected.area}, {selected.city}, {selected.state} — {selected.pincode}
              </p>
              <button
                type="button"
                onClick={() => setAddressOpen((v) => !v)}
                className="text-[11px] font-semibold text-[var(--color-gold)] underline underline-offset-4"
              >
                {addressOpen ? "Hide Address Form" : houseFlat ? "Edit Saved Address" : "Add Full Address"}
              </button>
            </div>
            <p className="text-muted-foreground">{selected.deliveryWindow}</p>
            <p className="text-[11px] text-muted-foreground">
              UPI, Cards, NetBanking &amp; Cash on Delivery eligible · Anti-tarnish slate-blue velvet box
            </p>
            {savedNotice && (
              <p className="font-semibold text-emerald-700">
                ✓ Delivery address saved for checkout!
              </p>
            )}
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            Estimated delivery: <strong className="font-medium text-foreground">3–6 business days</strong> across India · Enter a 6-digit PIN code to auto-fill City &amp; State.
          </p>
        )}

        {/* Full Customer Address Entry Form (Auto-filled City, State & PIN) */}
        {addressOpen && selected && (
          <form onSubmit={handleSaveAddress} className="space-y-2.5 rounded-xl bg-background p-3.5 ring-1 ring-border">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-foreground uppercase">
              Complete Delivery Address (Auto-Filled from PIN {selected.pincode})
            </p>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full Name *"
                className="rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground"
              />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                placeholder="10-digit Mobile Number *"
                className="rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground"
              />
            </div>
            <input
              type="text"
              required
              value={houseFlat}
              onChange={(e) => setHouseFlat(e.target.value)}
              placeholder="House / Flat / Building No. *"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground"
            />
            <input
              type="text"
              value={streetLandmark}
              onChange={(e) => setStreetLandmark(e.target.value)}
              placeholder="Street / Colony / Landmark"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground"
            />
            <div className="grid gap-2.5 sm:grid-cols-3">
              <input
                type="text"
                readOnly
                value={selected.city}
                aria-label="City"
                className="rounded-lg border border-border bg-secondary/60 px-3 py-2 text-xs font-medium text-foreground"
              />
              <input
                type="text"
                readOnly
                value={selected.state}
                aria-label="State"
                className="rounded-lg border border-border bg-secondary/60 px-3 py-2 text-xs font-medium text-foreground"
              />
              <input
                type="text"
                readOnly
                value={selected.pincode}
                aria-label="PIN code"
                className="rounded-lg border border-border bg-secondary/60 px-3 py-2 text-xs font-medium text-foreground tabular-nums"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-primary py-2 text-[11px] font-semibold tracking-[0.14em] text-primary-foreground uppercase hover:opacity-90"
            >
              Save Address for Checkout
            </button>
          </form>
        )}
      </div>

      {/* Policies — Pure 925 Sterling Silver */}
      <div className="grid grid-cols-1 gap-2 border-t border-border/80 pt-3 text-xs sm:grid-cols-3">
        <div className="rounded-xl bg-background/85 p-2.5">
          <p className="font-semibold text-foreground">15-Day Returns</p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            Hassle-free returns &amp; instant exchanges
          </p>
        </div>
        <div className="rounded-xl bg-background/85 p-2.5">
          <p className="font-semibold text-foreground">925 Certified</p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            Hallmarked pure 925 sterling silver
          </p>
        </div>
        <div className="rounded-xl bg-background/85 p-2.5">
          <p className="font-semibold text-foreground">6-Month Care</p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            Anti-tarnish &amp; clasp protection
          </p>
        </div>
      </div>
    </div>
  );
}
