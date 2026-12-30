"use client";

import { useCallback, useEffect, useState } from "react";

export interface WishlistItem {
  id: string;
  slug: string;
  name: string;
  price: string;
  imageUrl: string;
  addedAt: number;
}

const STORAGE_KEY = "niara-wishlist-v1";
const UPDATE_EVENT = "niara-wishlist-updated";
const DRAWER_EVENT = "niara-wishlist-drawer";

function readWishlist(): WishlistItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as WishlistItem[]) : [];
  } catch {
    return [];
  }
}

function writeWishlist(items: WishlistItem[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors gracefully
  }
  window.dispatchEvent(new Event(UPDATE_EVENT));
}

export function toggleWishlistItem(item: Omit<WishlistItem, "addedAt">): boolean {
  const current = readWishlist();
  const exists = current.some((x) => x.id === item.id);
  const next = exists
    ? current.filter((x) => x.id !== item.id)
    : [{ ...item, addedAt: Date.now() }, ...current];
  writeWishlist(next);
  return !exists;
}

export function removeWishlistItem(id: string): void {
  const current = readWishlist();
  writeWishlist(current.filter((x) => x.id !== id));
}

export function clearWishlistItems(): void {
  writeWishlist([]);
}

export function setWishlistDrawerOpen(open: boolean): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(DRAWER_EVENT, { detail: { open } }));
}

export function useWishlist() {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setItems(readWishlist());

    const sync = () => setItems(readWishlist());
    const onDrawer = (e: Event) => {
      const detail = (e as CustomEvent<{ open?: boolean }>).detail;
      setOpen(Boolean(detail?.open));
    };

    window.addEventListener(UPDATE_EVENT, sync);
    window.addEventListener("storage", sync);
    window.addEventListener(DRAWER_EVENT, onDrawer);
    return () => {
      window.removeEventListener(UPDATE_EVENT, sync);
      window.removeEventListener("storage", sync);
      window.removeEventListener(DRAWER_EVENT, onDrawer);
    };
  }, []);

  const isSaved = useCallback(
    (id: string) => items.some((item) => item.id === id),
    [items]
  );

  return {
    items,
    count: items.length,
    open,
    isSaved,
    toggle: toggleWishlistItem,
    remove: removeWishlistItem,
    clear: clearWishlistItems,
    openDrawer: () => setWishlistDrawerOpen(true),
    closeDrawer: () => setWishlistDrawerOpen(false),
  };
}
