"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { imgAttrs } from "../wix/media";
import type { ProductSummary } from "../wix/storefront/types";

interface ChatLink {
  label: string;
  href: string;
}

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  products?: ProductSummary[];
  links?: ChatLink[];
}

const QUICK_PROMPTS = [
  "Gifts under ₹1,999",
  "Silver Rings",
  "Shop for Him",
  "Coming Soon",
];

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  text: "Welcome to Niara Jewels. Ask me about 925 sterling silver pieces for HIM & HER, Gifts Under ₹1,999, or our Coming Soon releases.",
  links: [
    { label: "Shop for Her", href: "/category/her" },
    { label: "Shop for Him", href: "/category/him" },
    { label: "Gifts Under ₹1,999", href: "/category/gifts-under-1999" },
  ],
};

export default function JewelryConciergeChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);

  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);
  const seqRef = useRef(0);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, sending, open]);

  async function sendMessage(rawText: string) {
    const text = rawText.trim();
    if (!text || sending) return;

    setError(null);
    setInput("");
    const userMsg: ChatMessage = {
      id: `user-${++seqRef.current}`,
      role: "user",
      text,
    };
    setMessages((prev) => [...prev, userMsg]);
    setSending(true);

    try {
      const res = await fetch("/api/concierge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const data = (await res.json()) as {
        reply?: string;
        products?: ProductSummary[];
        links?: ChatLink[];
        error?: string;
      };
      if (!res.ok) {
        throw new Error(data.error || "Unable to reach concierge right now.");
      }
      const assistantMsg: ChatMessage = {
        id: `bot-${++seqRef.current}`,
        role: "assistant",
        text: data.reply || "Here are curated selections from Niara Jewels:",
        products: data.products ?? [],
        links: data.links ?? [],
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-5 sm:right-5">
      {!open && (
        <a
          href="https://wa.me/918931061111?text=Hi%20Niara%20Jewels%2C%20I%27d%20love%20to%20enquire%20about%20your%20925%20sterling%20silver%20jewellery."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Niara Jewels on WhatsApp (+91 8931061111)"
          className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#25D366] px-3.5 py-2.5 text-white shadow-[0_14px_32px_-12px_rgba(37,211,102,0.65)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#1fb958] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 sm:px-4"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="shrink-0"
          >
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.86 9.86 0 0 0 12.04 2Zm5.8 14.07c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.2-1.18-1.57-1.18-2.99s.75-2.12 1.01-2.41c.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.59.82 2.02.9 2.17.07.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.12.63-.07.17-.2.72-.84.91-1.13.2-.29.39-.24.66-.14.27.1 1.71.81 2 .95.29.15.48.22.56.34.07.12.07.7-.17 1.38Z" />
          </svg>
          <span className="hidden text-[11.5px] font-bold tracking-[0.12em] uppercase sm:inline">
            WhatsApp
          </span>
        </a>
      )}
      {open && (
        <section
          role="dialog"
          aria-modal="false"
          aria-label="Niara Jewels Concierge Chat"
          className="mb-3 flex h-[min(560px,calc(100vh-6.5rem))] w-[calc(100vw-2rem)] flex-col overflow-hidden border border-border bg-background text-foreground shadow-[0_28px_70px_-20px_rgba(23,20,18,0.42)] sm:w-[400px]"
        >
          {/* Concierge Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[var(--color-obsidian)] px-5 py-4 text-[var(--color-primary-foreground)]">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#cdd7e3]/45 bg-white/8 text-[#cdd7e3]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
                </svg>
              </span>
              <div>
                <p className="font-display text-lg leading-none font-medium tracking-[0.06em]">
                  Niara Concierge
                </p>
                <p className="mt-1 text-[10px] tracking-[0.18em] text-[#cdd7e3] uppercase">
                  Personal Jewelry Advisor
                </p>
              </div>
            </div>

            <button
              type="button"
              aria-label="Close concierge chat"
              onClick={() => {
                setOpen(false);
                toggleBtnRef.current?.focus();
              }}
              className="p-1.5 text-white/75 transition-colors hover:text-white"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* Scrollable Message Thread */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-secondary/25 px-4 py-4">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[88%] px-3.5 py-2.5 text-sm leading-relaxed ${
                      isUser
                        ? "bg-[var(--color-obsidian)] text-[var(--color-primary-foreground)]"
                        : "border border-border/80 bg-background text-foreground shadow-2xs"
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.products && msg.products.length > 0 && (
                    <div className="mt-2.5 grid w-full grid-cols-1 gap-2">
                      {msg.products.map((p) => (
                        <Link
                          key={p.id}
                          href={`/products/${encodeURIComponent(p.slug)}`}
                          onClick={() => setOpen(false)}
                          className="group flex items-center gap-3 border border-border/80 bg-background p-2 transition-colors hover:border-[var(--color-gold)]"
                        >
                          <div className="h-14 w-14 shrink-0 overflow-hidden bg-secondary">
                            {p.imageUrl ? (
                              <img
                                {...imgAttrs(p.imageUrl, "64px")}
                                alt={p.name}
                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                            ) : null}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-display text-base font-medium text-foreground group-hover:text-[var(--color-gold)]">
                              {p.name}
                            </p>
                            <div className="mt-0.5 flex items-baseline gap-2 text-xs tabular-nums">
                              <span className="font-semibold text-foreground">{p.price}</span>
                              {p.compareAtPrice && (
                                <span className="text-muted-foreground line-through">
                                  {p.compareAtPrice}
                                </span>
                              )}
                            </div>
                          </div>
                          <span className="pr-1 text-xs text-muted-foreground group-hover:text-foreground">
                            →
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}

                  {msg.links && msg.links.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {msg.links.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setOpen(false)}
                          className="rounded-control border border-border bg-background px-2.5 py-1 text-[11px] font-medium tracking-[0.08em] text-foreground uppercase transition-colors hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
                        >
                          {link.label} →
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {sending && (
              <div className="flex items-start">
                <div className="border border-border/80 bg-background px-3.5 py-2 text-xs tracking-wider text-muted-foreground uppercase">
                  Curating pieces…
                </div>
              </div>
            )}

            {error && (
              <p className="text-xs text-destructive" role="alert">
                {error}
              </p>
            )}

            <div ref={scrollEndRef} />
          </div>

          {/* Quick Prompt Suggestions */}
          <div className="flex gap-1.5 overflow-x-auto border-t border-border/70 bg-background px-3 py-2">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={sending}
                onClick={() => sendMessage(prompt)}
                className="shrink-0 rounded-control border border-border bg-secondary/50 px-2.5 py-1 text-[11px] font-medium text-foreground transition-colors hover:border-[var(--color-gold)] hover:bg-background disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-border bg-background p-3"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about rings, HIM, mini mangalsutras…"
              aria-label="Message Niara Concierge"
              disabled={sending}
              className="min-w-0 flex-1 border border-border bg-secondary/35 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-[var(--color-gold)] focus:outline-none"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              aria-label="Send message"
              className="rounded-control bg-primary px-4 py-2 text-xs font-semibold tracking-[0.14em] text-primary-foreground uppercase transition-opacity hover:opacity-90 disabled:opacity-45"
            >
              Send
            </button>
          </form>
        </section>
      )}

      {/* Floating Launcher Pill */}
      <button
        ref={toggleBtnRef}
        type="button"
        aria-label={open ? "Close Niara Concierge" : "Open Niara Concierge"}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="group flex min-h-[44px] items-center gap-2 rounded-full border border-[#cdd7e3]/40 bg-[var(--color-obsidian)] px-4 py-2.5 text-[var(--color-primary-foreground)] shadow-[0_18px_40px_-14px_rgba(14,27,43,0.55)] transition-transform duration-200 hover:-translate-y-0.5"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#cdd7e3]/15 text-[#d5e0ec]">
          {open ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
            </svg>
          )}
        </span>
        <span className="text-xs font-semibold tracking-[0.16em] uppercase">
          {open ? "Close" : "Concierge"}
        </span>
      </button>
    </div>
  );
}
