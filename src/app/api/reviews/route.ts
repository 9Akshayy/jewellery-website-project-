import { NextResponse } from "next/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  getSeededReviewsForProduct,
  type CustomerReview,
} from "../../../lib/pdp-metadata";

const DATA_DIR = path.join(process.cwd(), ".data");
const REVIEWS_FILE = path.join(DATA_DIR, "reviews.json");

// In-memory store guarantees runtime persistence even on ephemeral or read-only cloud containers.
const memoryStore = new Map<string, CustomerReview[]>();

async function readDiskStore(): Promise<Record<string, CustomerReview[]>> {
  try {
    const raw = await readFile(REVIEWS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

async function writeDiskStore(store: Record<string, CustomerReview[]>): Promise<void> {
  try {
    await mkdir(DATA_DIR, { recursive: true });
    await writeFile(REVIEWS_FILE, JSON.stringify(store, null, 2), "utf8");
  } catch {
    /* non-fatal on read-only environments; memoryStore + browser storage still hold reviews */
  }
}

async function getCustomReviews(productId: string): Promise<CustomerReview[]> {
  const mem = memoryStore.get(productId);
  if (mem) return mem;
  const disk = await readDiskStore();
  return Array.isArray(disk[productId]) ? disk[productId] : [];
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const productId = searchParams.get("productId")?.trim() || "";
  const productImage = searchParams.get("productImage")?.trim() || undefined;

  if (!productId) {
    return NextResponse.json({ error: "productId is required" }, { status: 400 });
  }

  const custom = await getCustomReviews(productId);
  const seeded = getSeededReviewsForProduct(productId, productImage);
  return NextResponse.json({ reviews: [...custom, ...seeded] });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json().catch(() => ({}))) as {
      productId?: unknown;
      author?: unknown;
      location?: unknown;
      rating?: unknown;
      title?: unknown;
      comment?: unknown;
      variantLabel?: unknown;
      photos?: unknown;
    };

    const productId = typeof body.productId === "string" ? body.productId.trim() : "";
    const author = typeof body.author === "string" ? body.author.trim().slice(0, 60) : "";
    const location = typeof body.location === "string" ? body.location.trim().slice(0, 40) : "India";
    const ratingNum = Number(body.rating);
    const title = typeof body.title === "string" ? body.title.trim().slice(0, 100) : "";
    const comment = typeof body.comment === "string" ? body.comment.trim().slice(0, 800) : "";
    const variantLabel =
      typeof body.variantLabel === "string" && body.variantLabel.trim()
        ? body.variantLabel.trim().slice(0, 60)
        : undefined;

    if (!productId || !author || !comment || !Number.isFinite(ratingNum) || ratingNum < 1 || ratingNum > 5) {
      return NextResponse.json(
        { error: "Please provide your name, star rating (1-5), and review comment." },
        { status: 400 }
      );
    }

    const photos = Array.isArray(body.photos)
      ? body.photos
          .filter((p): p is string => typeof p === "string" && p.startsWith("data:image/") && p.length < 900_000)
          .slice(0, 3)
      : [];

    const review: CustomerReview = {
      id: `rev-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      productId,
      author,
      location: location || "India",
      rating: Math.round(ratingNum),
      title: title || "Verified Product Review",
      comment,
      variantLabel,
      verified: false,
      photos,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    const existing = await getCustomReviews(productId);
    const updated = [review, ...existing].slice(0, 50);
    memoryStore.set(productId, updated);

    const disk = await readDiskStore();
    disk[productId] = updated;
    await writeDiskStore(disk);

    return NextResponse.json({ review, reviews: updated }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Could not save review right now." }, { status: 500 });
  }
}
