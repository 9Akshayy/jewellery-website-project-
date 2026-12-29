import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-8">
      <p className="eyebrow">404 · Not Found</p>
      <h1 className="mt-3 font-display text-4xl font-medium text-foreground sm:text-5xl">
        We couldn&apos;t find that piece or page
      </h1>
      <p className="mt-3 text-sm text-muted-foreground sm:text-base">
        Return to the Niara Jewels catalog to explore our verified 925 sterling silver collection.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/shop"
          className="rounded-control bg-primary px-7 py-3 text-xs font-semibold tracking-[0.16em] text-primary-foreground uppercase"
        >
          Browse Catalog
        </Link>
        <Link
          href="/"
          className="rounded-control border border-border px-7 py-3 text-xs font-semibold tracking-[0.16em] text-foreground uppercase hover:border-primary"
        >
          Back Home
        </Link>
      </div>
    </div>
  );
}
