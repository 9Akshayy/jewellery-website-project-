"use client";

import { useEffect, useRef } from "react";

interface DiamondAmbientCanvasProps {
  tone?: "light" | "dark";
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
  speed: number;
  isFacet: boolean;
}

/**
 * Subtle GPU-light HTML5 Canvas rendering drifting golden dust & refractive diamond glints
 * that softly react to pointer parallax while respecting prefers-reduced-motion.
 */
export default function DiamondAmbientCanvas({
  tone = "light",
  className = "",
}: DiamondAmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let pointerX = 0.5;
    let pointerY = 0.5;

    const particles: Particle[] = Array.from({ length: 34 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00018,
      vy: -0.00012 - Math.random() * 0.00022,
      size: i % 5 === 0 ? 2.8 + Math.random() * 2.2 : 1.1 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
      speed: 0.014 + Math.random() * 0.02,
      isFacet: i % 4 === 0,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = (e.clientX - rect.left) / rect.width;
      pointerY = (e.clientY - rect.top) / rect.height;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const baseRgb = tone === "dark" ? "232, 200, 128" : "168, 124, 52";
      const sparkleRgb = tone === "dark" ? "255, 250, 240" : "212, 175, 55";

      for (const p of particles) {
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          p.phase += p.speed;
          if (p.y < -0.05) p.y = 1.05;
          if (p.x < -0.05) p.x = 1.05;
          if (p.x > 1.05) p.x = -0.05;
        }

        const parallaxX = (pointerX - 0.5) * (p.isFacet ? 18 : 8);
        const parallaxY = (pointerY - 0.5) * (p.isFacet ? 18 : 8);
        const px = p.x * width + parallaxX;
        const py = p.y * height + parallaxY;
        const pulse = 0.35 + 0.65 * Math.abs(Math.sin(p.phase));
        const alpha = (tone === "dark" ? 0.42 : 0.28) * pulse;

        if (p.isFacet) {
          ctx.save();
          ctx.translate(px, py);
          ctx.strokeStyle = `rgba(${sparkleRgb}, ${alpha})`;
          ctx.lineWidth = 0.8;
          const arm = p.size * 2.4 * pulse;
          ctx.beginPath();
          ctx.moveTo(-arm, 0);
          ctx.lineTo(arm, 0);
          ctx.moveTo(0, -arm);
          ctx.lineTo(0, arm);
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.fillStyle = `rgba(${baseRgb}, ${alpha})`;
          ctx.beginPath();
          ctx.arc(px, py, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [tone]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
