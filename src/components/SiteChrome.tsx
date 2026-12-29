"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandLogo from "./BrandLogo";
import HeaderSearchBar from "./HeaderSearchBar";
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
    description: "Pure 925 sterling silver silhouettes crafted for her.",
    subcategories: [
      { label: "Rings", href: "/category/rings" },
      { label: "Earrings", href: "/category/earrings" },
      { label: "Chains & Necklaces", href: "/category/necklaces" },
      { label: "Mini Mangalsutras", href: "/category/mini-mangalsutras" },
      { label: "Bracelets", href: "/category/bracelets" },
    ],
  },
  {
    label: "Shop for Him",
    href: "/category/him",
    description: "925 silver chains, brushed signets, ear studs & cuffs.",
    subcategories: [
      { label: "Chains", href: "/category/him-chains" },
      { label: "Rings", href: "/category/him-rings" },
      { label: "Ear Studs", href: "/category/him-ear-studs" },
      { label: "Bracelets", href: "/category/him-bracelets" },
    ],
  },
  {
    label: "Gifts Under ₹1,999",
    href: "/category/gifts-under-1999",
    description: "Thoughtful 925 sterling silver keepsakes under ₹1,999.",
    subcategories: [
      { label: "Gifts Under ₹1,999", href: "/category/gifts-under-1999" },
      { label: "Shop for Her", href: "/category/her" },
      { label: "Shop for Him", href: "/category/him" },
    ],
  },
  {
    label: "Coming Soon",
    href: "/category/coming-soon",
    description: "Upcoming 925 sterling silver capsules & releases.",
    subcategories: [
      { label: "Moonlight Curb Chains", href: "/category/him-chains", note: "Soon" },
      { label: "Sculpted Teardrop Hoops", href: "/category/earrings", note: "Soon" },
      { label: "Minimalist Ring Stacks", href: "/category/rings", note: "Soon" },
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
      className="hidden items-center justify-center gap-5 lg:flex xl:gap-7"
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
              className={`inline-flex items-center gap-1 whitespace-nowrap py-2 text-[11.5px] tracking-[0.14em] uppercase no-underline transition-colors duration-200 ${
                isActive || isOpen
                  ? "font-semibold text-[var(--color-gold)]"
                  : "font-medium text-foreground/90 hover:text-[var(--color-gold)]"
              }`}
            >
              <span>{group.label}</span>
              <svg
                width="10"
                height="10"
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
                <div className="rounded-2xl bg-background p-4 shadow-[0_24px_54px_-18px_rgba(18,32,48,0.22)] ring-1 ring-border/75">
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
      {/* Midnight Sapphire-Slate Announcement Bar — Pure 925 Sterling Silver */}
      <div className="bg-[#0e1b2b] text-[#e9eef4]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-2 text-[11px] tracking-[0.16em] uppercase sm:px-8">
          <span className="truncate font-medium text-[#e9eef4]/92">
            Hallmarked 925 Sterling Silver Jewellery · Free Size Direct Purchase
          </span>
          <Link
            href="/category/gifts-under-1999"
            className="hidden shrink-0 font-semibold text-[#cdd7e3] underline-offset-4 hover:text-white hover:underline sm:inline"
          >
            Silver Gifts Under ₹1,999 →
          </Link>
        </div>
      </div>

      <header className="sticky top-0 z-30 border-b border-border/75 bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <div className="flex items-center gap-2 lg:hidden">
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

          <div className="flex shrink-0 items-center gap-3">
            <div className="hidden md:block">
              <HeaderSearchBar />
            </div>
            <CartButton />
          </div>
        </div>

        {/* Compact Mobile Search Bar below header on phones */}
        <div className="border-t border-border/50 px-4 py-2 md:hidden">
          <HeaderSearchBar mobile />
        </div>
      </header>

      <main className="flex-1">{children}</main>

      {/* Midnight Sapphire-Slate Footer */}
      <footer className="bg-[#0e1b2b] text-[#e9eef4]">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-4 py-14 sm:px-8 md:grid-cols-12">
          <div className="space-y-4 md:col-span-4">
            <div className="inline-block rounded-2xl bg-[#f7f8fa] px-4 py-2.5">
              <BrandLogo href="" showTagline />
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#c6d0dc]">
              Modern fine jewellery crafted exclusively in hallmarked 925 sterling silver —
              sculpted silhouettes for HIM, HER, and effortless gifting under ₹1,999.
            </p>
            <p className="text-xs tracking-[0.16em] text-[#cdd7e3] uppercase">
              925 Sterling Silver · Free Insured Delivery
            </p>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h2 className="text-[11px] font-semibold tracking-[0.2em] text-[#cdd7e3] uppercase">
              HER · Silver
            </h2>
            <ul className="space-y-2 text-sm text-[#c6d0dc]">
              <li><Link href="/category/rings" className="hover:text-white">Rings</Link></li>
              <li><Link href="/category/earrings" className="hover:text-white">Earrings</Link></li>
              <li><Link href="/category/necklaces" className="hover:text-white">Chains &amp; Necklaces</Link></li>
              <li><Link href="/category/mini-mangalsutras" className="hover:text-white">Mini Mangalsutras</Link></li>
              <li><Link href="/category/bracelets" className="hover:text-white">Bracelets</Link></li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-2">
            <h2 className="text-[11px] font-semibold tracking-[0.2em] text-[#cdd7e3] uppercase">
              HIM · Silver
            </h2>
            <ul className="space-y-2 text-sm text-[#c6d0dc]">
              <li><Link href="/category/him-chains" className="hover:text-white">Chains</Link></li>
              <li><Link href="/category/him-rings" className="hover:text-white">Rings</Link></li>
              <li><Link href="/category/him-ear-studs" className="hover:text-white">Ear Studs</Link></li>
              <li><Link href="/category/him-bracelets" className="hover:text-white">Bracelets</Link></li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h2 className="text-[11px] font-semibold tracking-[0.2em] text-[#cdd7e3] uppercase">
              Gifting &amp; Search
            </h2>
            <ul className="space-y-2 text-sm text-[#c6d0dc]">
              <li><Link href="/category/gifts-under-1999" className="hover:text-white">Gifts Under ₹1,999</Link></li>
              <li><Link href="/category/coming-soon" className="hover:text-white">Coming Soon</Link></li>
              <li><Link href="/search" className="hover:text-white">Search Silver Jewellery</Link></li>
              <li><Link href="/category/her" className="hover:text-white">Shop for Her</Link></li>
              <li><Link href="/category/him" className="hover:text-white">Shop for Him</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-5 text-xs text-[#aeb9c7] sm:px-8">
            <span>© 2026 Niara Jewels. All rights reserved.</span>
            <span>925 Sterling Silver · Prices in INR (₹)</span>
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
                href="/search"
                onClick={() => setMenuOpen(false)}
                className="mt-4 rounded-full bg-primary px-4 py-2.5 text-center text-xs font-semibold tracking-[0.14em] text-primary-foreground uppercase"
              >
                Search All Silver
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
