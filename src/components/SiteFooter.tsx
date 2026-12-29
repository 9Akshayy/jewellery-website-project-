"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import BrandLogo from "./BrandLogo";

const SHOP_LINKS = [
  { label: "Shop All", href: "/shop" },
  { label: "Rings", href: "/category/rings" },
  { label: "Earrings", href: "/category/earrings" },
  { label: "Necklaces", href: "/category/necklaces" },
  { label: "Bracelets", href: "/category/bracelets" },
];

const CUSTOMER_CARE_LINKS = [
  { label: "Contact Us", href: "/customer-care/contact-us" },
  { label: "About Us", href: "/customer-care/about-us" },
  { label: "FAQs", href: "/customer-care/faqs" },
  { label: "Shipping & Delivery", href: "/customer-care/shipping-and-delivery" },
  { label: "Returns & Refunds", href: "/customer-care/returns-and-refunds" },
  { label: "Privacy Policy", href: "/customer-care/privacy-policy" },
  { label: "Terms & Conditions", href: "/customer-care/terms-and-conditions" },
];

// Replace with Niara Jewels' exact official profile URLs once finalized by the client.
const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: "Pinterest",
    href: "https://www.pinterest.com/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M9.5 18c.4-1.5 1.1-4.3 1.4-5.4-.3-.6-.4-1.5-.4-2.1 0-1.6.9-2.8 2.1-2.8 1 0 1.4.7 1.4 1.6 0 1-.6 2.4-.9 3.7-.3 1.1.5 2 1.6 2 1.9 0 3.2-2.4 3.2-5.3 0-2.2-1.5-3.8-4.2-3.8-3 0-4.9 2.2-4.9 4.7 0 .9.3 1.5.7 2" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </svg>
    ),
  },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function SiteFooter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubscribe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setStatus("error");
      setFeedback("Please enter your email address.");
      return;
    }

    if (!EMAIL_PATTERN.test(trimmed)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        message?: string;
        error?: string;
      };

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to subscribe right now. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Thank you for subscribing to Niara Jewels.");
      setEmail("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again in a moment.");
    }
  }

  return (
    <footer className="bg-[#0e1b2b] text-[#e9eef4]">
      <div className="mx-auto grid max-w-[1440px] gap-9 px-4 py-10 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-10 lg:py-12">
        {/* Brand Description & Social Media */}
        <div className="space-y-4 lg:col-span-3">
          <div className="inline-block rounded-2xl bg-[#f7f8fa] px-4 py-2">
            <BrandLogo href="" showTagline />
          </div>

          <p className="line-clamp-2 max-w-xs text-sm leading-relaxed text-[#c6d0dc]">
            Hallmarked 925 sterling silver jewellery crafted for timeless everyday grace and lasting shine.
          </p>

          <div className="flex flex-wrap items-center gap-2" aria-label="Social media">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow Niara Jewels on ${item.name}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#d5e0ec] transition-colors hover:border-[#cdd7e3] hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cdd7e3]"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Shop & Customer Care — Always Aligned Side by Side */}
        <div className="grid grid-cols-2 gap-6 sm:gap-10 lg:col-span-5">
          <nav aria-label="Shop" className="space-y-3">
            <h2 className="text-[11px] font-semibold tracking-[0.2em] text-[#cdd7e3] uppercase">
              Shop
            </h2>
            <ul className="space-y-1 text-sm text-[#c6d0dc]">
              {SHOP_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[32px] items-center transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Customer Care" className="space-y-3">
            <h2 className="text-[11px] font-semibold tracking-[0.2em] text-[#cdd7e3] uppercase">
              Customer Care
            </h2>
            <ul className="space-y-1 text-sm text-[#c6d0dc]">
              {CUSTOMER_CARE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[32px] items-center transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Newsletter Subscription */}
        <div className="space-y-3 lg:col-span-4">
          <h2 className="text-[11px] font-semibold tracking-[0.2em] text-[#cdd7e3] uppercase">
            Newsletter
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-[#c6d0dc]">
            Receive private previews of new 925 silver editions and styling notes.
          </p>

          <form onSubmit={handleSubscribe} noValidate className="space-y-2">
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") {
                    setStatus("idle");
                    setFeedback("");
                  }
                }}
                placeholder="Enter your email"
                aria-invalid={status === "error"}
                aria-describedby={feedback ? "footer-newsletter-feedback" : undefined}
                className="min-h-[44px] w-full min-w-0 flex-1 rounded-full border border-white/20 bg-white/8 px-4 text-sm text-white placeholder:text-[#aeb9c7] transition-colors focus:border-[#cdd7e3] focus:bg-white/12 focus:outline-none"
              />
              <button
                type="submit"
                disabled={status === "submitting"}
                className="min-h-[44px] shrink-0 rounded-full bg-[#e6edf5] px-6 text-[11.5px] font-bold tracking-[0.14em] text-[#0e1b2b] uppercase transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "submitting" ? "Joining…" : "Subscribe"}
              </button>
            </div>

            {feedback && (
              <p
                id="footer-newsletter-feedback"
                role={status === "error" ? "alert" : "status"}
                aria-live="polite"
                className={`text-xs leading-relaxed ${
                  status === "error" ? "text-[#fca5a5]" : "text-[#d1fae5]"
                }`}
              >
                {feedback}
              </p>
            )}
          </form>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-2 px-4 pt-4 pb-20 text-xs text-[#aeb9c7] sm:flex-row sm:items-center sm:px-8 sm:pr-48 sm:pb-4">
          <span>© 2026 Niara Jewels. All rights reserved.</span>
          <span>925 Sterling Silver · Prices in INR (₹)</span>
        </div>
      </div>
    </footer>
  );
}
