import { Suspense } from "react";
import type { Metadata } from "next";
import SearchPageClient from "../../components/SearchPageClient";

export const metadata: Metadata = {
  title: "Search 925 Silver Jewellery",
  description:
    "Search Niara Jewels pure 925 sterling silver rings, earrings, chains, bracelets, and gifts under ₹1,999.",
};

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8">
          <div className="mx-auto h-12 max-w-md animate-pulse rounded-full bg-secondary" />
        </div>
      }
    >
      <SearchPageClient />
    </Suspense>
  );
}
