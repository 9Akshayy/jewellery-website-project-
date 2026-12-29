"use client";

import { useState } from "react";
import { ONE_TIME_PLAN, type UseProductDetail } from "../../hooks/storefront/useProductDetail";
import { isSilverProduct, isSizeOptionName } from "../../lib/silver-utils";
import { goToCheckout, setCartOpen } from "../../wix/storefront/cart-store";

export default function OptionPicker({
  detail: d,
  showQuantity = false,
  enableBuyNow = false,
  onOpenSizeGuide,
  onAdded,
}: {
  detail: UseProductDetail;
  /** The PDP shows a quantity stepper; a tile picker adds one. */
  showQuantity?: boolean;
  /** The PDP shows a direct Buy Now button alongside Add to Cart. */
  enableBuyNow?: boolean;
  /** Opens the interactive size guide modal beside size choices when relevant. */
  onOpenSizeGuide?: () => void;
  /** Called after a successful add (a tile picker closes itself here). */
  onAdded?: () => void;
}) {
  const [addedConfirm, setAddedConfirm] = useState(false);
  const [buyingNow, setBuyingNow] = useState(false);
  const [buyNowError, setBuyNowError] = useState<string | null>(null);

  if (!d.product) return null;
  const silverItem = isSilverProduct(d.product);

  // STRICT REQUIREMENT: Remove the size selection option from ALL silver products.
  // Underlying valid variant is auto-selected in product-detail-store.ts so Add to Cart works directly.
  const visibleOptionGroups = silverItem
    ? d.optionGroups.filter((g) => !isSizeOptionName(g.name))
    : d.optionGroups;

  const legend = "mb-1.5 text-xs font-medium uppercase tracking-wide text-muted-foreground";

  const handleAdd = async () => {
    setAddedConfirm(false);
    setBuyNowError(null);
    await d.add();
    setAddedConfirm(true);
    onAdded?.();
  };

  const handleBuyNow = async () => {
    setAddedConfirm(false);
    setBuyNowError(null);
    setBuyingNow(true);
    try {
      await d.add();
      await goToCheckout();
    } catch (e) {
      setBuyNowError(e instanceof Error ? e.message : "Unable to start instant checkout. Please open your cart to continue.");
      setBuyingNow(false);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      {visibleOptionGroups.map((g) => {
        const isSizeGroup = isSizeOptionName(g.name);
        return (
          <fieldset key={g.id}>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <legend className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {g.name}
              </legend>
              {isSizeGroup && onOpenSizeGuide && (
                <button
                  type="button"
                  onClick={onOpenSizeGuide}
                  className="text-[11px] font-semibold tracking-[0.08em] text-[var(--color-gold)] uppercase underline-offset-4 hover:underline"
                >
                  Interactive Size Guide →
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {g.choices.map((c) => {
                const unavailable = !c.inStock || !c.exists;
                return g.isColor && c.colorCode ? (
                  <button
                    key={c.choiceId}
                    type="button"
                    aria-label={c.name}
                    title={unavailable ? `${c.name} (unavailable)` : c.name}
                    aria-pressed={c.selected}
                    disabled={unavailable}
                    onClick={() => d.selectOption(g.id, c.choiceId)}
                    className={`h-8 w-8 rounded-full border-2 disabled:opacity-30 ${c.selected ? "border-foreground" : "border-border"}`}
                    style={{ backgroundColor: c.colorCode }}
                  />
                ) : (
                  <button
                    key={c.choiceId}
                    type="button"
                    aria-pressed={c.selected}
                    disabled={unavailable}
                    onClick={() => d.selectOption(g.id, c.choiceId)}
                    className={`rounded-control border px-3.5 py-1.5 text-sm disabled:line-through disabled:opacity-40 ${
                      c.selected ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-[var(--color-gold)]"
                    }`}
                  >
                    {c.name}
                  </button>
                );
              })}
            </div>
          </fieldset>
        );
      })}

      {silverItem && d.optionGroups.some((g) => isSizeOptionName(g.name)) && (
        <p className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[var(--color-emerald-soft)] px-3 py-1 text-[11px] font-medium text-primary">
          <span aria-hidden="true">✓</span>
          <span>Free-Fit 925 Silver Design — Direct Add to Cart (No size selection required)</span>
        </p>
      )}

      {d.product.modifiers.filter((m) => m.type === "choices").map((m) => (
        <fieldset key={m.key}>
          <legend className={legend}>
            {m.name}{m.mandatory ? " *" : ""}
          </legend>
          <div className="flex flex-wrap gap-1.5">
            {m.choices.map((c) => {
              const on = d.modifierValues[m.key] === c.key;
              return (
                <button
                  key={c.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => d.setModifier(m.key, on && !m.mandatory ? "" : c.key)}
                  className={`rounded-control border px-3 py-1 text-sm ${on ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}
                >
                  {c.name}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}
      {d.product.modifiers.filter((m) => m.type === "text").map((m) => {
        const value = d.modifierValues[m.key] ?? "";
        return (
          <label key={m.key} className={`flex flex-col gap-1.5 ${legend} mb-0`}>
            <span className="flex justify-between">
              <span>{m.title}{m.mandatory ? " *" : ""}</span>
              {m.maxChars && <span className="tabular-nums normal-case tracking-normal">{value.length}/{m.maxChars}</span>}
            </span>
            <textarea
              rows={2}
              value={value}
              maxLength={m.maxChars ?? undefined}
              onChange={(e) => d.setModifier(m.key, e.target.value)}
              className="rounded-md border border-border bg-background px-3 py-2 text-sm normal-case tracking-normal text-foreground"
            />
          </label>
        );
      })}
      {d.plans.length > 0 && (
        <fieldset>
          <legend className={legend}>Purchase option</legend>
          <div className="flex flex-col gap-1.5">
            {d.plans.map((p) => (
              <label key={p.id} className={`flex cursor-pointer items-start justify-between gap-3 rounded-md border px-3 py-2 text-sm ${p.selected ? "border-foreground" : "border-border"}`}>
                <span className="flex items-start gap-2">
                  <input type="radio" name="purchase-option" className="mt-1" checked={p.selected} onChange={() => d.selectPlan(p.id)} />
                  <span>
                    <span className="font-medium">{p.name}</span>
                    <span className="block text-xs text-muted-foreground">{p.terms}{p.description ? ` · ${p.description}` : ""}</span>
                  </span>
                </span>
                {p.price && <span className="whitespace-nowrap tabular-nums">{p.price}</span>}
              </label>
            ))}
            {d.product.allowOneTimePurchase && (
              <label className={`flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm ${d.subscriptionPlanId === ONE_TIME_PLAN ? "border-foreground" : "border-border"}`}>
                <input type="radio" name="purchase-option" checked={d.subscriptionPlanId === ONE_TIME_PLAN} onChange={() => d.selectPlan(ONE_TIME_PLAN)} />
                <span className="font-medium">One-time purchase</span>
                {d.variant && <span className="ml-auto tabular-nums">{d.variant.price}</span>}
              </label>
            )}
          </div>
        </fieldset>
      )}
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-stretch">
        {showQuantity && (
          <div className="flex items-center justify-between rounded-control border border-border sm:justify-start">
            <button
              type="button"
              aria-label="Decrease quantity"
              disabled={d.quantity <= 1}
              onClick={() => d.setQuantity(d.quantity - 1)}
              className="px-3.5 py-2.5 text-sm disabled:opacity-40"
            >
              −
            </button>
            <span className="min-w-8 text-center text-sm font-medium tabular-nums">{d.quantity}</span>
            <button
              type="button"
              aria-label="Increase quantity"
              disabled={d.quantity >= d.maxQuantity}
              onClick={() => d.setQuantity(d.quantity + 1)}
              className="px-3.5 py-2.5 text-sm disabled:opacity-40"
            >
              +
            </button>
          </div>
        )}
        <button
          type="button"
          disabled={!d.canAdd || d.adding || buyingNow}
          onClick={() => handleAdd().catch(() => {})}
          className="flex-1 rounded-control bg-primary px-5 py-3 text-xs font-semibold tracking-[0.14em] text-primary-foreground uppercase transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {d.adding ? "Adding…" : d.isPreorder ? "Pre-order" : "Add to Cart"}
        </button>
        {enableBuyNow && (
          <button
            type="button"
            disabled={!d.canAdd || d.adding || buyingNow}
            onClick={() => handleBuyNow().catch(() => {})}
            className="flex-1 rounded-control border border-[var(--color-gold)] bg-[var(--color-gold-soft)] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-foreground uppercase transition-colors hover:bg-[var(--color-gold)] hover:text-white disabled:opacity-50"
          >
            {buyingNow ? "Redirecting…" : "Buy Now"}
          </button>
        )}
      </div>

      {addedConfirm && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-600/35 bg-emerald-50/80 px-3.5 py-2.5 text-xs text-emerald-950"
        >
          <span className="font-medium">
            ✓ Added {d.quantity} × {d.product.name} to your shopping bag.
          </span>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="font-semibold underline underline-offset-4 hover:text-emerald-800"
          >
            View Bag &amp; Checkout →
          </button>
        </div>
      )}

      {d.remaining !== null && d.remaining > 0 && d.remaining <= 10 && d.canAdd && !d.isPreorder && (
        <p className="text-xs text-muted-foreground">Only {d.remaining} left in stock</p>
      )}
      {d.isPreorder && d.preorderMessage && <p className="text-xs text-muted-foreground">{d.preorderMessage}</p>}
      {d.blockedReason && !d.canAdd && <p className="text-xs text-muted-foreground">{d.blockedReason}</p>}
      {d.canNotify && <NotifyMe detail={d} />}
      {(d.error || buyNowError) && <p className="text-xs text-destructive">{d.error || buyNowError}</p>}
    </div>
  );
}

function NotifyMe({ detail: d }: { detail: UseProductDetail }) {
  const [email, setEmail] = useState("");
  if (d.notifyResult === "created") return <p className="text-xs text-muted-foreground">We&apos;ll email you when it&apos;s back in stock.</p>;
  if (d.notifyResult === "already-subscribed") return <p className="text-xs text-muted-foreground">You&apos;re already on the list for this item.</p>;
  return (
    <form
      className="flex flex-col gap-1.5"
      onSubmit={(e) => {
        e.preventDefault();
        d.notify(email).catch(() => {});
      }}
    >
      <label className="text-xs font-medium uppercase tracking-wide text-muted-foreground" htmlFor="notify-email">Notify me when it&apos;s back</label>
      <div className="flex gap-2">
        <input
          id="notify-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="min-w-0 flex-1 rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground"
        />
        <button type="submit" disabled={d.notifying} className="rounded-control border border-foreground px-4 py-2 text-sm font-medium disabled:opacity-50">
          {d.notifying ? "Saving…" : "Notify me"}
        </button>
      </div>
      {d.notifyError && <p className="text-xs text-destructive">{d.notifyError}</p>}
    </form>
  );
}
