"use client";

import { useState, type FormEvent } from "react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Dreamy minimalist "Coming Soon — A little mystery." editorial teaser inspired by the client's
 * silk-drape & botanical-shadow reference, with NO product photos, branded exclusively as
 * NIARA / GRACE REIMAGINED., and wired to /api/newsletter for early-access signups.
 */
export default function ComingSoonTeaser({
  variant = "home",
}: {
  variant?: "home" | "page";
}) {
  const [formOpen, setFormOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setStatus("error");
      setMessage("Please enter your email address.");
      return;
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    setStatus("submitting");
    setMessage("");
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
        setMessage(data.error || "Unable to register right now. Please try again.");
        return;
      }
      setStatus("success");
      setMessage("You're on the list — we'll notify you first when our new silver edit arrives.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again shortly.");
    }
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-[2rem] bg-[#efe9e2] shadow-[0_28px_64px_-32px_rgba(14,27,43,0.42)] ${
        variant === "page"
          ? "min-h-[440px] sm:min-h-[500px]"
          : "min-h-[380px] sm:min-h-[450px] lg:min-h-[480px]"
      }`}
    >
      {/* Layered Satin / Silk-Fold Ambient Backdrop (No Product Photos) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(128deg,#dfd7ce_0%,#f6f2ec_28%,#ebe3da_52%,#f8f5f1_76%,#d9d0c6_100%)]"
      />
      {/* Flowing silk wave sheen bands */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-[68%] rotate-[-8deg] rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.72)_0%,rgba(218,208,197,0.45)_55%,transparent_76%)] blur-[2px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-16 h-72 w-[56%] rotate-[12deg] rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(195,184,173,0.52)_0%,rgba(242,237,231,0.35)_58%,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-72 w-[60%] rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.85)_0%,transparent_70%)]"
      />

      {/* Soft Dappled Botanical Shadow — Top Right */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 300"
        fill="none"
        className="pointer-events-none absolute -top-6 -right-6 h-56 w-64 text-[#4a423a] opacity-[0.11] blur-[1.5px] sm:h-72 sm:w-80"
      >
        <path
          d="M360 0C310 28 268 72 225 130C196 170 176 218 164 268"
          stroke="currentColor"
          strokeWidth="3"
        />
        <ellipse cx="290" cy="48" rx="44" ry="15" transform="rotate(-32 290 48)" fill="currentColor" />
        <ellipse cx="236" cy="64" rx="38" ry="13" transform="rotate(18 236 64)" fill="currentColor" />
        <ellipse cx="256" cy="112" rx="42" ry="14" transform="rotate(-48 256 112)" fill="currentColor" />
        <ellipse cx="204" cy="138" rx="36" ry="12" transform="rotate(12 204 138)" fill="currentColor" />
        <ellipse cx="226" cy="186" rx="34" ry="11" transform="rotate(-40 226 186)" fill="currentColor" />
        <ellipse cx="322" cy="96" rx="30" ry="11" transform="rotate(24 322 96)" fill="currentColor" />
        <ellipse cx="182" cy="202" rx="28" ry="10" transform="rotate(22 182 202)" fill="currentColor" />
      </svg>

      {/* Delicate Baby's Breath Botanical Sprig — Top Left */}
      <svg
        aria-hidden="true"
        viewBox="0 0 280 220"
        fill="none"
        className="pointer-events-none absolute -top-3 -left-3 h-44 w-56 text-[#6f665d] opacity-[0.42] sm:h-56 sm:w-72"
      >
        <path
          d="M-4 40C38 48 80 34 118 8M22 44C46 72 68 92 98 104M66 36C86 58 108 66 142 62M48 64C54 88 52 112 42 134"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {[
          [118, 8, 5.5], [104, 18, 4.5], [130, 14, 3.8], [86, 20, 4.2],
          [142, 62, 5.2], [128, 70, 4], [150, 52, 3.6], [106, 62, 4.2],
          [98, 104, 5], [84, 98, 4], [110, 112, 3.5], [72, 86, 3.8],
          [42, 134, 4.4], [54, 126, 3.6], [30, 120, 3.8], [50, 96, 4],
          [26, 26, 5], [44, 18, 4.2], [12, 12, 4.8], [62, 10, 3.6],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="rgba(255,253,250,0.92)" stroke="rgba(120,110,100,0.22)" strokeWidth="0.7" />
        ))}
      </svg>

      {/* Abstract Minimalist Silver Silhouette Arcs (Lower Corners — Hinting Without Revealing) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-8 h-36 w-36 rounded-full border-[5px] border-white/65 shadow-[0_0_24px_rgba(148,163,184,0.35),inset_0_2px_6px_rgba(100,116,139,0.22)] sm:left-16 sm:h-44 sm:w-44"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-14 -right-6 h-32 w-48 rotate-[-14deg] rounded-full border-[4px] border-dashed border-[#94a3b8]/45 sm:right-10 sm:h-40 sm:w-56"
      />

      {/* Centered Editorial Copy Stack */}
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-6 py-12 text-center sm:px-10 sm:py-16">
        <p className="font-display text-3xl font-medium tracking-[0.24em] text-[#122030] uppercase sm:text-5xl">
          NIARA
        </p>
        <p className="mt-1.5 text-[10px] font-semibold tracking-[0.34em] text-[#3d4d5e] uppercase sm:text-[11px]">
          Grace Reimagined.
        </p>

        <h2 className="mt-7 font-display text-4xl leading-[1.08] font-normal text-[#122030] sm:mt-9 sm:text-6xl">
          A little <em className="font-normal italic">mystery.</em>
        </h2>

        <span
          aria-hidden="true"
          className="my-5 h-px w-16 bg-[#122030]/45 sm:my-6"
        />

        <p className="font-display text-xl italic text-[#233244] sm:text-2xl">
          Something beautiful is taking shape.
        </p>

        {!formOpen ? (
          <button
            type="button"
            onClick={() => setFormOpen(true)}
            className="mt-7 inline-flex min-h-[44px] items-center gap-2 border border-[#122030]/55 bg-[#fbf9f6]/65 px-7 py-2.5 text-[11px] font-semibold tracking-[0.22em] text-[#122030] uppercase backdrop-blur-[2px] transition-all duration-200 hover:border-[#122030] hover:bg-[#122030] hover:text-[#f8fafc] sm:mt-8"
          >
            <span>Be the First to Know</span>
            <span aria-hidden="true">→</span>
          </button>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-6 w-full max-w-md space-y-2.5 sm:mt-7"
          >
            <div className="flex flex-col gap-2 sm:flex-row">
              <label htmlFor="mystery-early-access-email" className="sr-only">
                Email address for early access
              </label>
              <input
                id="mystery-early-access-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                autoFocus
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") {
                    setStatus("idle");
                    setMessage("");
                  }
                }}
                placeholder="Enter your email"
                aria-invalid={status === "error"}
                className="min-h-[44px] flex-1 border border-[#122030]/45 bg-[#fbf9f6]/92 px-4 text-sm text-[#122030] placeholder:text-[#475569] focus:border-[#122030] focus:outline-none"
              />
              <button
                type="submit"
                disabled={status === "submitting"}
                className="min-h-[44px] shrink-0 border border-[#122030] bg-[#122030] px-6 text-[11px] font-semibold tracking-[0.18em] text-[#f8fafc] uppercase transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {status === "submitting" ? "Saving…" : "Notify Me"}
              </button>
            </div>
            {message && (
              <p
                role={status === "error" ? "alert" : "status"}
                aria-live="polite"
                className={`text-xs font-medium ${
                  status === "error" ? "text-[#991b1b]" : "text-[#0e1b2b]"
                }`}
              >
                {message}
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
