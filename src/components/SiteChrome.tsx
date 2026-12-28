"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandLogo from "./BrandLogo";
import JewelryConciergeChat from "./JewelryConciergeChat";
import CartButton from "./storefront/CartButton";
import CartDrawer from "./storefront/CartDrawer";

interface PrimaryNavGroup {
  label: string;
  href: string;
  description: string;
  subcategories: { label: string; href: string; note?: string }[];
}

const PRIMARY_NAV: PrimaryNavGroup[] = [
  {
    label: "Shop for Her",
    href: "/category/her",
    description: "Luminous 18K gold vermeil silhouettes crafted for her.",
    subcategories: [
      { label: "Rings", href: "/category/rings" },
      { label: "Earrings", href: "/category/earrings" },
      { label: "Chains & Necklaces", href: "/category/necklaces" },
      { label: "Mini Mangalsutras – 18K Gold Plated", href: "/category/mini-mangalsutras" },
      { label: "Bracelets", href: "/category/bracelets" },
    ],
  },
  {
    label: "Shop for Him",
    href: "/category/him",
    description: "Architectural chains, signets, ear studs & cuffs.",
    subcategories: [
      { label: "Chains", href: "/category/him-chains" },
      { label: "Rings", href: "/category/him-rings" },
      { label: "Ear Studs", href: "/category/him-ear-studs" },
      { label: "Bracelets", href: "/category/him-bracelets" },
    ],
  },
  {
    label: "Curated Gifting",
    href: "/category/curated-gifting",
    description: "Keepsakes presented in anti-tarnish champagne velvet.",
    subcategories: [
      { label: "Shop for Her", href: "/category/her" },
      { label: "Shop for Him", href: "/category/him" },
      { label: "New Arrivals", href: "/category/new-arrivals" },
    ],
  },
  {
    label: "Coming Soon",
    href: "/category/coming-soon",
    description: "Upcoming collections & limited-batch atelier releases.",
    subcategories: [
      { label: "Mini Mangalsutras – 18K Gold Plated", href: "/category/mini-mangalsutras", note: "Upcoming Capsule" },
      { label: "Heritage Layered Chains Capsule", href: "/category/coming-soon", note: "Preview" },
      { label: "Sculpted Evening Bracelets", href: "/category/coming-soon", note: "Preview" },
    ],
  },
];

function DesktopNavLinks({ activePath }: { activePath: string | null }) {
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpenGroup(null);
  }, [activePath]);

  useEffect(() => {
    if (!openGroup) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenGroup(null);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenGroup(null);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [openGroup]);

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      className="hidden flex-1 items-center justify-center gap-7 lg:flex xl:gap-10"
    >
      {PRIMARY_NAV.map((group) => {
        const isActive =
          activePath === group.href ||
          group.subcategories.some((sub) => activePath === sub.href);
        const isOpen = openGroup === group.label;

        return (
          <div
            key={group.label}
            className="relative"
            onMouseEnter={() => setOpenGroup(group.label)}
            onMouseLeave={() => setOpenGroup(null)}
          >
            <Link
              href={group.href}
              aria-expanded={isOpen}
              onFocus={() => setOpenGroup(group.label)}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap py-2 text-[12px] tracking-[0.15em] uppercase no-underline transition-colors duration-200 ${
                isActive || isOpen
                  ? "font-semibold text-[var(--color-gold)]"
                  : "font-medium text-foreground/90 hover:text-[var(--color-gold)]"
              }`}
            >
              <span>{group.label}</span>
              <svg
                width="11"
                height="11"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
                className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </Link>

            {isOpen && (
              <div
                role="region"
                aria-label={`${group.label} subcategories`}
                className="absolute left-1/2 top-full z-40 w-72 -translate-x-1/2 pt-2"
              >
                <div className="rounded-2xl bg-background p-4 shadow-[0_24px_54px_-18px_rgba(22,54,44,0.22)] ring-1 ring-border/70">
                  <div className="border-b border-border/60 pb-2.5">
                    <Link
                      href={group.href}
                      onClick={() => setOpenGroup(null)}
                      className="flex items-center justify-between font-display text-lg font-medium text-foreground hover:text-[var(--color-gold)]"
                    >
                      <span>{group.label}</span>
                      <span className="font-sans text-xs text-[var(--color-gold)]">→</span>
                    </Link>
                    <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                      {group.description}
                    </p>
                  </div>

                  <ul className="mt-2.5 space-y-1">
                    {group.subcategories.map((sub) => (
                      <li key={`${group.label}-${sub.label}`}>
                        <Link
                          href={sub.href}
                          onClick={() => setOpenGroup(null)}
                          className="flex items-center justify-between rounded-xl px-2.5 py-1.5 text-xs font-medium tracking-[0.04em] text-foreground/90 transition-colors hover:bg-[var(--color-emerald-soft)] hover:text-primary"
                        >
                          <span>{sub.label}</span>
                          {sub.note && (
                            <span className="ml-2 shrink-0 text-[9.5px] tracking-[0.08em] text-[var(--color-gold)] uppercase">
                              {sub.note}
                            </span>
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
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
  const [expandedMobile, setExpandedMobile] = useState<string>("Shop for Her");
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
      {/* Rich Deep Emerald Announcement Bar with Champagne Gold Accent */}
      <div className="bg-[#112821] text-[#f5efe4]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-2 text-[11px] tracking-[0.16em] uppercase sm:px-8">
          <span className="truncate font-medium text-[#f5efe4]/90">
            Fine 18K Gold Vermeil &amp; Hallmarked 925 Sterling Silver
          </span>
          <Link
            href="/category/curated-gifting"
            className="hidden shrink-0 font-semibold text-[#dfc07b] underline-offset-4 hover:underline sm:inline"
          >
            Festive Secret Santa Gifting →
          </Link>
        </div>
      </div>

      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/94 backdrop-blur-md">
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

      {/* Deep Forest Emerald Footer with Warm Champagne Gold Typography */}
      <footer className="bg-[#112821] text-[#f5efe4]">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-4 py-14 sm:px-8 md:grid-cols-12">
          <div className="space-y-4 md:col-span-4">
            <div className="inline-block rounded-2xl bg-[#faf6f0] px-4 py-2.5">
              <BrandLogo href="" showTagline />
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#d9d2c4]">
              Architectural fine jewelry crafted in 2.5-micron 18k gold vermeil over hallmarked 925
              sterling silver alongside modern heritage mini mangalsutras and signature pieces for
              her and him.
            </p>
            <p className="text-xs tracking-[0.16em] text-[#dfc07b] uppercase">
              Hand-Finished in Small Batches
            </p>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h2 className="text-[11px] font-semibold tracking-[0.2em] text-[#dfc07b] uppercase">
              Shop for Her
            </h2>
            <ul className="space-y-2 text-sm text-[#d9d2c4]">
              <li><Link href="/category/rings" className="hover:text-[#dfc07b]">Rings</Link></li>
              <li><Link href="/category/earrings" className="hover:text-[#dfc07b]">Earrings</Link></li>
              <li><Link href="/category/necklaces" className="hover:text-[#dfc07b]">Chains &amp; Necklaces</Link></li>
              <li><Link href="/category/mini-mangalsutras" className="hover:text-[#dfc07b]">Mini Mangalsutras – 18K Gold Plated</Link></li>
              <li><Link href="/category/bracelets" className="hover:text-[#dfc07b]">Bracelets</Link></li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-2">
            <h2 className="text-[11px] font-semibold tracking-[0.2em] text-[#dfc07b] uppercase">
              Shop for Him
            </h2>
            <ul className="space-y-2 text-sm text-[#d9d2c4]">
              <li><Link href="/category/him-chains" className="hover:text-[#dfc07b]">Chains</Link></li>
              <li><Link href="/category/him-rings" className="hover:text-[#dfc07b]">Rings</Link></li>
              <li><Link href="/category/him-ear-studs" className="hover:text-[#dfc07b]">Ear Studs</Link></li>
              <li><Link href="/category/him-bracelets" className="hover:text-[#dfc07b]">Bracelets</Link></li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h2 className="text-[11px] font-semibold tracking-[0.2em] text-[#dfc07b] uppercase">
              Curated Gifting &amp; Launches
            </h2>
            <ul className="space-y-2 text-sm text-[#d9d2c4]">
              <li><Link href="/category/curated-gifting" className="hover:text-[#dfc07b]">Curated Gifting</Link></li>
              <li><Link href="/category/her" className="hover:text-[#dfc07b]">Shop for Her</Link></li>
              <li><Link href="/category/him" className="hover:text-[#dfc07b]">Shop for Him</Link></li>
              <li><Link href="/category/new-arrivals" className="hover:text-[#dfc07b]">New Arrivals</Link></li>
              <li><Link href="/category/coming-soon" className="font-medium text-[#fbf7f0] hover:text-[#dfc07b]">Coming Soon</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-5 text-xs text-[#c7c0b2] sm:px-8">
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
            <nav aria-label="Mobile navigation" className="mt-5 flex flex-1 flex-col overflow-y-auto">
              {PRIMARY_NAV.map((group) => {
                const isExpanded = expandedMobile === group.label;
                return (
                  <div key={group.label} className="border-b border-border/60 py-2">
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        href={group.href}
                        onClick={() => setMenuOpen(false)}
                        className="flex-1 py-2 text-sm font-semibold tracking-[0.12em] text-foreground uppercase hover:text-[var(--color-gold)]"
                      >
                        {group.label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-label={`Toggle ${group.label} subcategories`}
                        onClick={() => setExpandedMobile(isExpanded ? "" : group.label)}
                        className="px-2 py-1 text-base text-muted-foreground"
                      >
                        {isExpanded ? "−" : "+"}
                      </button>
                    </div>
                    {isExpanded && (
                      <ul className="mb-2 ml-2 space-y-1 border-l border-border pl-3">
                        {group.subcategories.map((sub) => (
                          <li key={`${group.label}-${sub.label}`}>
                            <Link
                              href={sub.href}
                              onClick={() => setMenuOpen(false)}
                              className="block py-1.5 text-xs font-medium tracking-[0.04em] text-muted-foreground hover:text-[var(--color-gold)]"
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
              <Link
                href="/shop"
                onClick={() => setMenuOpen(false)}
                className="mt-4 rounded-full bg-primary px-4 py-2.5 text-center text-xs font-semibold tracking-[0.14em] text-primary-foreground uppercase hover:bg-[var(--color-gold)] hover:text-[#112821]"
              >
                Explore All Designs
              </Link>
            </nav>
          </div>
        </div>
      )}

      <JewelryConciergeChat />
      <CartDrawer />
    </>
  );
}
