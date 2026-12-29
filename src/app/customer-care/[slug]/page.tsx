import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

interface CarePageEntry {
  eyebrow: string;
  title: string;
  lead: string;
  sections: { heading: string; body: string[] }[];
}

const CARE_PAGES: Record<string, CarePageEntry> = {
  "contact-us": {
    eyebrow: "Customer Care",
    title: "Contact Us",
    lead: "Need help choosing a 925 sterling silver piece, checking delivery timelines, or managing an order? Our concierge team is here to assist.",
    sections: [
      {
        heading: "Instant Assistance",
        body: [
          "Use the Niara Jewels Concierge chat button at the bottom-right corner of any page for quick answers on silver purity, gifting under ₹1,999, and order guidance.",
          "To verify delivery timelines for your exact area, enter your 6-digit Indian PIN code on any product page.",
        ],
      },
      {
        heading: "Direct Support Hours",
        body: [
          "Our atelier care desk responds Monday through Saturday, 10:00 AM – 6:30 PM IST (excluding national holidays).",
        ],
      },
    ],
  },
  "about-us": {
    eyebrow: "Our Atelier",
    title: "About Us",
    lead: "Niara Jewels — Grace Reimagined. Contemporary fine jewellery crafted exclusively in hallmarked 925 sterling silver.",
    sections: [
      {
        heading: "Crafted in Pure 925 Silver",
        body: [
          "Every piece in our collection is sculpted for effortless daily wear, balanced weight, and lasting mirror lustre — presented inside our anti-tarnish slate-blue velvet keepsake box.",
          "We design streamlined, free-fit silver silhouettes so you can add favourites straight to your cart without sizing guesswork.",
        ],
      },
    ],
  },
  faqs: {
    eyebrow: "Help Center",
    title: "Frequently Asked Questions",
    lead: "Quick answers to the most common questions about our pure 925 sterling silver jewellery, care, and delivery.",
    sections: [
      {
        heading: "Is all Niara jewellery pure 925 sterling silver?",
        body: [
          "Yes. Our collection focuses exclusively on hallmarked 925 sterling silver finished for enduring brilliance and comfortable skin-friendly wear.",
        ],
      },
      {
        heading: "Do I need to select a size before ordering?",
        body: [
          "No. Our silver designs are offered as free-fit pieces for direct Add to Cart and Buy Now checkout.",
        ],
      },
      {
        heading: "How should I care for my silver jewellery?",
        body: [
          "Store each piece flat inside your Niara anti-tarnish slate-blue velvet box when not worn, apply perfumes or lotions beforehand, and buff lightly with a soft lint-free silver cloth.",
        ],
      },
    ],
  },
  "shipping-and-delivery": {
    eyebrow: "Customer Care",
    title: "Shipping & Delivery",
    lead: "Insured pan-India shipping packed securely inside our anti-tarnish slate-blue velvet keepsake box.",
    sections: [
      {
        heading: "Dispatch & Transit Times",
        body: [
          "Orders are typically dispatched within 24–48 business hours. Metro and tier-1 PIN codes generally arrive within 2–4 business days; other Indian locations arrive within 4–7 business days.",
          "Enter your 6-digit PIN code or city on any product page to auto-fill your address and view area-specific delivery estimates.",
        ],
      },
    ],
  },
  "returns-and-refunds": {
    eyebrow: "Customer Care",
    title: "Returns & Refunds",
    lead: "Clear, hassle-free support if your order arrives damaged, incomplete, or isn't quite right.",
    sections: [
      {
        heading: "Eligibility & Process",
        body: [
          "Unworn pieces in original condition with intact tags and the Niara velvet keepsake box are eligible for return or exchange requests within 7 days of delivery.",
          "Approved refunds are issued back to your original payment method after quality inspection at our atelier.",
        ],
      },
    ],
  },
  "privacy-policy": {
    eyebrow: "Legal",
    title: "Privacy Policy",
    lead: "We respect your privacy and collect only the information needed to fulfil your order and deliver the experience you request.",
    sections: [
      {
        heading: "Information We Use",
        body: [
          "Saved delivery addresses entered in our PIN code checker are stored locally in your browser (localStorage) for checkout convenience and can be updated anytime.",
          "Email addresses submitted through our newsletter form are used strictly to share Niara Jewels collection updates and release announcements.",
        ],
      },
    ],
  },
  "terms-and-conditions": {
    eyebrow: "Legal",
    title: "Terms & Conditions",
    lead: "Standard terms governing purchases, pricing, and use of the Niara Jewels online storefront.",
    sections: [
      {
        heading: "Pricing & Availability",
        body: [
          "All prices are listed in Indian Rupees (INR / ₹). Product availability, pricing, and seasonal capsule releases may be updated without prior notice.",
          "By completing a purchase, you confirm that shipping and billing details provided at checkout are accurate.",
        ],
      },
    ],
  },
};

const CUSTOMER_CARE_LINKS = [
  { label: "Contact Us", href: "/customer-care/contact-us" },
  { label: "About Us", href: "/customer-care/about-us" },
  { label: "FAQs", href: "/customer-care/faqs" },
  { label: "Shipping & Delivery", href: "/customer-care/shipping-and-delivery" },
  { label: "Returns & Refunds", href: "/customer-care/returns-and-refunds" },
  { label: "Privacy Policy", href: "/customer-care/privacy-policy" },
  { label: "Terms & Conditions", href: "/customer-care/terms-and-conditions" },
];

export function generateStaticParams() {
  return Object.keys(CARE_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = CARE_PAGES[slug.toLowerCase()];
  if (!entry) return { title: "Page Not Found" };
  return {
    title: entry.title,
    description: entry.lead,
  };
}

export default async function CustomerCarePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = CARE_PAGES[slug.toLowerCase()];
  if (!entry) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-[1040px] px-4 py-12 sm:px-8 lg:py-16">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span aria-hidden="true">/</span>
        <span>Customer Care</span>
        <span aria-hidden="true">/</span>
        <span className="text-foreground">{entry.title}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <p className="eyebrow mb-3">Customer Care</p>
          <ul className="space-y-1 border-l border-border pl-4 text-sm">
            {CUSTOMER_CARE_LINKS.map((item) => {
              const active = item.href.endsWith(`/${slug.toLowerCase()}`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block py-1.5 transition-colors ${
                      active
                        ? "font-semibold text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </aside>

        <article className="space-y-7 lg:col-span-8">
          <header className="space-y-3 border-b border-border pb-6">
            <p className="eyebrow">{entry.eyebrow}</p>
            <h1 className="font-display text-4xl font-medium text-foreground sm:text-5xl">
              {entry.title}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {entry.lead}
            </p>
          </header>

          <div className="space-y-6">
            {entry.sections.map((section) => (
              <section key={section.heading} className="space-y-2.5">
                <h2 className="font-display text-2xl font-medium text-foreground">
                  {section.heading}
                </h2>
                {section.body.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="pt-4">
            <Link
              href="/shop"
              className="inline-flex min-h-[44px] items-center rounded-full bg-primary px-7 py-2.5 text-xs font-semibold tracking-[0.14em] text-primary-foreground uppercase transition-opacity hover:opacity-90"
            >
              Explore 925 Silver Collection →
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
