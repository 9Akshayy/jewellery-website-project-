"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandLogo from "./BrandLogo";
import JewelryConciergeChat from "./JewelryConciergeChat";
import CartButton from "./storefront/CartButton";
import CartDrawer from "./storefront/CartDrawer";

const HEADER_NAV = [
  { label: "Shop All", href: "/shop" },
  { label: "New Arrivals", href: "/category/new-arrivals" },
  { label: "Earrings", href: "/category/earrings" },
  { label: "Necklaces", href: "/category/necklaces" },
  { label: "Rings", href: "/category/rings" },
  { label: "Bracelets", href: "/category/bracelets" },
  { label: "Mini Mangalsutras", href: "/category/mini-mangalsutras" },
  { label: "HIM", href: "/category/him" },
  { label: "Bestsellers", href: "/category/bestsellers" },
];

const MOBILE_NAV = [
  ...HEADER_NAV,
  { label: "Shop for Her", href: "/category/her" },
  { label: "Gifts Under ₹2,000", href: `/category/${encodeURIComponent("gifts-under-₹2000")}` },
];

function DesktopNavLinks({ activePath }: { activePath: string | null }) {
  return (
    <nav
      aria-label="Main navigation"
      className="hidden flex-1 items-center justify-center gap-4 xl:gap-6 lg:flex"
    >
      {HEADER_NAV.map((item) => {
        const active = activePath === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`relative whitespace-nowrap py-1 text-[11px] font-medium tracking-[0.13em] uppercase transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1.5px] after:origin-center after:bg-[var(--color-gold)] after:transition-transform after:duration-300 ${
              active
                ? "text-foreground after:scale-x-100"
                : "text-foreground/85 hover:text-foreground after:scale-x-0 hover:after:scale-x-100"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function DesktopNavWithActive() {
  const pathname = usePathname();
  return <DesktopNavLinks activePath={pathname} />;
}

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <div className="border-b border-border/70 bg-secondary text-foreground">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-2 text-[11px] tracking-[0.16em] uppercase sm:px-8">
          <span className="truncate font-medium text-foreground/85">
            Fine 18k Gold Vermeil &amp; Hallmarked 925 Sterling Silver
          </span>
          <Link
            href={`/category/${encodeURIComponent("gifts-under-₹2000")}`}
            className="hidden shrink-0 font-semibold text-[var(--color-gold)] underline-offset-4 hover:underline sm:inline"
          >
            Curated Gifts Under ₹2,000 →
          </Link>
        </div>
      </div>

      <header className="sticky top-0 z-30 border-b border-border/90 bg-background/95 shadow-[0_1px_0_0_rgba(182,141,64,0.08)] backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3.5 sm:px-8">
          <div className="flex items-center gap-3 lg:hidden">
            <button
              ref={menuBtnRef}
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              className="p-1.5 text-foreground transition-opacity hover:opacity-70"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="15" y2="18" />
              </svg>
            </button>
          </div>

          <BrandLogo />

          <Suspense fallback={<DesktopNavLinks activePath={null} />}>
            <DesktopNavWithActive />
          </Suspense>

          <div className="flex shrink-0 items-center gap-4">
            <span className="hidden h-4 w-px bg-border lg:block" aria-hidden="true" />
            <CartButton />
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-border bg-secondary/75 text-foreground">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-4 py-14 sm:px-8 md:grid-cols-12">
          <div className="space-y-4 md:col-span-4">
            <BrandLogo href="" showTagline />
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Architectural fine jewelry crafted in 2.5-micron 18k gold vermeil over hallmarked 925
              sterling silver alongside modern heritage mini mangalsutras and signature pieces for
              her and him.
            </p>
            <p className="text-xs tracking-[0.16em] text-[var(--color-gold)] uppercase">
              Hand-Finished in Small Batches
            </p>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h2 className="eyebrow">HER Collection</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/category/rings" className="hover:text-foreground">Rings</Link></li>
              <li><Link href="/category/earrings" className="hover:text-foreground">Earrings</Link></li>
              <li><Link href="/category/necklaces" className="hover:text-foreground">Chains &amp; Necklaces</Link></li>
              <li>
                <Link href="/category/mini-mangalsutras" className="inline-flex flex-wrap items-center gap-1.5 hover:text-foreground">
                  <span>Mini Mangalsutras – 18K Gold Plated</span>
                  <span className="rounded-full border border-[var(--color-gold)]/50 bg-[var(--color-gold-soft)] px-1.5 py-0.5 text-[9px] font-semibold tracking-[0.08em] text-[var(--color-gold)] uppercase">
                    Coming Soon
                  </span>
                </Link>
              </li>
              <li><Link href="/category/bracelets" className="hover:text-foreground">Bracelets</Link></li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-2">
            <h2 className="eyebrow">HIM Collection</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/category/him-chains" className="hover:text-foreground">Chains</Link></li>
              <li><Link href="/category/him-rings" className="hover:text-foreground">Rings</Link></li>
              <li><Link href="/category/him-ear-studs" className="hover:text-foreground">Ear Studs</Link></li>
              <li><Link href="/category/him-bracelets" className="hover:text-foreground">Bracelets</Link></li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h2 className="eyebrow">Curated Edits</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/category/her" className="hover:text-foreground">Shop for Her</Link></li>
              <li><Link href="/category/him" className="hover:text-foreground">Shop for Him</Link></li>
              <li><Link href="/category/new-arrivals" className="hover:text-foreground">New Arrivals</Link></li>
              <li><Link href="/category/bestsellers" className="hover:text-foreground">Bestsellers</Link></li>
              <li>
                <Link
                  href={`/category/${encodeURIComponent("gifts-under-₹2000")}`}
                  className="hover:text-foreground"
                >
                  Gifts Under ₹2,000
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border/80">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-5 text-xs text-muted-foreground sm:px-8">
            <span>© 2026 Niara Jewels. All rights reserved.</span>
            <span>Prices in INR (₹)</span>
          </div>
        </div>
      </footer>

      {menuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            onClick={() => setMenuOpen(false)}
          />
          <div className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col bg-background p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <BrandLogo href="" compact />
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => {
                  setMenuOpen(false);
                  menuBtnRef.current?.focus();
                }}
                className="p-1.5 text-muted-foreground hover:text-foreground"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <nav className="mt-6 flex flex-1 flex-col gap-1 overflow-y-auto">
              {MOBILE_NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-border/50 py-3 text-sm font-medium tracking-[0.1em] text-foreground uppercase hover:text-[var(--color-gold)]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}

      <JewelryConciergeChat />
      <CartDrawer />
    </>
  );
}
