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
  "Gifts under ₹2,000",
  "Mini Mangalsutras",
  "Shop for Him",
  "Bestselling Earrings",
];

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  text: "Welcome to Niara Jewels. Ask me about Earrings, Necklaces, Rings, Bracelets, Mini Mangalsutras, our HIM collection, or Gifts Under ₹2,000.",
  links: [
    { label: "Shop for Her", href: "/category/her" },
    { label: "Shop for Him", href: "/category/him" },
    {
      label: "Gifts Under ₹2,000",
      href: `/category/${encodeURIComponent("gifts-under-₹2000")}`,
    },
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
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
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
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[hsl(40_60%_68%)]/50 bg-white/5 text-[hsl(40_64%_76%)]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
                </svg>
              </span>
              <div>
                <p className="font-display text-lg leading-none font-medium tracking-[0.06em]">
                  Niara Concierge
                </p>
                <p className="mt-1 text-[10px] tracking-[0.18em] text-[hsl(40_58%_74%)] uppercase">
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
        className="group flex items-center gap-2.5 rounded-full border border-[hsl(40_58%_68%)]/45 bg-[var(--color-obsidian)] px-4 py-3 text-[var(--color-primary-foreground)] shadow-[0_18px_40px_-14px_rgba(23,20,18,0.55)] transition-transform duration-200 hover:-translate-y-0.5"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[hsl(40_58%_68%)]/15 text-[hsl(40_64%_76%)]">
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
