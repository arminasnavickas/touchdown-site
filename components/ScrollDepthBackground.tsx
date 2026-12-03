"use client";

import { useEffect, useRef } from "react";

/**
 * Full-viewport fixed backdrop whose GPU-composited opacity increases smoothly
 * as the visitor scrolls deeper down the page — darkening from surface
 * body-navy (#003354) into deep pelagic blue (#000c18) without repainting
 * body or leaving seams between transparent sections.
 */
export default function ScrollDepthBackground() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = layerRef.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      el.style.opacity = "0";
      return;
    }

    let rafId = 0;

    const applyDepth = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const opacity = Math.pow(progress, 1.05) * 0.84;
      el.style.opacity = opacity.toFixed(4);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyDepth);
      }
    };

    applyDepth();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <div
        ref={layerRef}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          opacity: 0,
          willChange: "opacity",
          background:
            "linear-gradient(to bottom, rgba(0, 26, 48, 0.72) 0%, #00050d 48%, #000308 100%)",
        }}
      />
      {/* Ultra-fine unblurred film grain breaks up 8-bit color banding across
          deep ocean gradients on dark monitors. */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[5] opacity-[0.025]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.6'/%3E%3C/svg%3E\")",
        }}
      />
    </>
  );
}
