"use client";

import React, { useEffect, useRef } from "react";
import { Alignment, Fit, Layout, Rive, RuntimeLoader } from "@rive-app/canvas";
import styles from "./AboutRiveAnimation.module.scss";

RuntimeLoader.setWasmUrl("/wasm/rive.wasm");
RuntimeLoader.setWasmFallbackUrl(null);
Rive.suppressDeprecationWarnings = ["default-state-machine"];

/**
 * Remaps non-orange chromatic blues/indigos/purples in the Rive frame
 * into Intexora Global's brand palette (#FF6A00, #E65300, #FFF2E8, #101828, #FFFFFF)
 * while preserving luminance, anti-aliased edges, and crisp whites/charcoals.
 */
function remapFrameToIntexoraPalette(data: Uint8ClampedArray) {
  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3];
    if (a < 8) continue;

    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    const max = r > g ? (r > b ? r : b) : g > b ? g : b;
    const min = r < g ? (r < b ? r : b) : g < b ? g : b;
    const chroma = max - min;

    // Preserve near-neutrals (white backgrounds, soft greys, deep charcoal outlines)
    if (chroma < 14) {
      if (max > 246) {
        data[i] = 255;
        data[i + 1] = 255;
        data[i + 2] = 255;
      }
      continue;
    }

    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

    // Remap blue/indigo/violet/cyan tones onto Intexora Orange / Light Orange / Dark Charcoal
    if (b >= r + 10 || (b >= g + 8 && b > r)) {
      if (lum > 0.84) {
        // Pale blue accents -> Light Orange (#FFF2E8) blended smoothly toward white
        const t = Math.min(1, (lum - 0.84) / 0.16);
        data[i] = 255;
        data[i + 1] = Math.round(242 + (255 - 242) * t);
        data[i + 2] = Math.round(232 + (255 - 232) * t);
      } else if (lum < 0.24) {
        // Deep navy shadows -> Intexora Charcoal (#101828)
        data[i] = 16;
        data[i + 1] = 24;
        data[i + 2] = 40;
      } else if (lum < 0.44) {
        // Mid-dark indigo -> Dark Orange (#E65300) / Charcoal blend
        const t = (lum - 0.24) / 0.2;
        data[i] = Math.round(180 + (230 - 180) * t);
        data[i + 1] = Math.round(58 + (83 - 58) * t);
        data[i + 2] = 0;
      } else {
        // Primary blue shapes -> Primary Orange (#FF6A00) to soft tint
        const t = Math.min(1, Math.max(0, (lum - 0.44) / 0.4));
        data[i] = 255;
        data[i + 1] = Math.round(106 + (212 - 106) * t);
        data[i + 2] = Math.round(0 + 168 * t);
      }
    } else if (g > r + 15 && g > b) {
      // Any green/teal foliage -> warm orange-amber accent (#E65300 / #FF6A00)
      data[i] = Math.min(255, Math.round(215 + lum * 40));
      data[i + 1] = Math.round(85 + lum * 70);
      data[i + 2] = Math.round(lum * 30);
    }
  }
}

export default function AboutRiveAnimation() {
  const sourceCanvasRef = useRef<HTMLCanvasElement>(null);
  const displayCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const sourceCanvas = sourceCanvasRef.current;
    const displayCanvas = displayCanvasRef.current;
    if (!sourceCanvas || !displayCanvas) return;

    const displayCtx = displayCanvas.getContext("2d", { willReadFrequently: true });
    const sourceCtx = sourceCanvas.getContext("2d", { willReadFrequently: true });
    if (!displayCtx || !sourceCtx) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let riveInstance: Rive | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let visibilityObserver: IntersectionObserver | null = null;
    let rafId = 0;
    let active = true;
    let isVisible = true;
    let lastRemapMs = 0;

    const syncDimensions = () => {
      const rect = displayCanvas.getBoundingClientRect();
      const dpr = window.innerWidth <= 960 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(300, Math.round(rect.width * dpr));
      const h = Math.max(220, Math.round(rect.height * dpr));
      if (displayCanvas.width !== w || displayCanvas.height !== h) {
        displayCanvas.width = w;
        displayCanvas.height = h;
      }
      if (sourceCanvas.width !== w || sourceCanvas.height !== h) {
        sourceCanvas.width = w;
        sourceCanvas.height = h;
      }
      riveInstance?.resizeDrawingSurfaceToCanvas();
    };

    const renderPaletteFrame = (now = performance.now()) => {
      if (!active || !isVisible || document.hidden) {
        rafId = 0;
        return;
      }
      if (now - lastRemapMs >= 34) {
        lastRemapMs = now;
        const w = sourceCanvas.width;
        const h = sourceCanvas.height;
        if (w > 0 && h > 0) {
          const frame = sourceCtx.getImageData(0, 0, w, h);
          remapFrameToIntexoraPalette(frame.data);
          displayCtx.putImageData(frame, 0, 0);
        }
      }
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderPaletteFrame);
      }
    };

    const handleVisibilityChange = () => {
      if (!active) return;
      if (document.hidden || !isVisible) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        riveInstance?.pause();
      } else if (!prefersReducedMotion) {
        riveInstance?.play();
        if (!rafId) {
          rafId = window.requestAnimationFrame(renderPaletteFrame);
        }
      }
    };

    try {
      syncDimensions();

      riveInstance = new Rive({
        src: "/animations/startup-business-promotion.riv",
        canvas: sourceCanvas,
        autoplay: !prefersReducedMotion,
        layout: new Layout({
          fit: Fit.Contain,
          alignment: Alignment.Center,
        }),
        onLoad: () => {
          syncDimensions();
          if (riveInstance) {
            const stateMachines = riveInstance.stateMachineNames;
            const animations = riveInstance.animationNames;
            if (!prefersReducedMotion) {
              if (stateMachines.length > 0) {
                riveInstance.play(stateMachines[0]);
              } else if (animations.length > 0) {
                riveInstance.play(animations[0]);
              }
            }
          }
          window.setTimeout(() => renderPaletteFrame(), 60);
        },
      });

      resizeObserver = new ResizeObserver(() => {
        syncDimensions();
      });
      resizeObserver.observe(displayCanvas);

      visibilityObserver = new IntersectionObserver(
        (entries) => {
          isVisible = Boolean(entries[0]?.isIntersecting);
          handleVisibilityChange();
        },
        { threshold: 0.05 }
      );
      visibilityObserver.observe(displayCanvas);
      document.addEventListener("visibilitychange", handleVisibilityChange);
    } catch {
      // Non-blocking fallback
    }

    return () => {
      active = false;
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      visibilityObserver?.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      riveInstance?.cleanup();
    };
  }, []);

  return (
    <div className={styles.wrapper}>
      <canvas ref={sourceCanvasRef} className={styles.offscreenCanvas} aria-hidden="true" />
      <canvas
        ref={displayCanvasRef}
        className={styles.displayCanvas}
        aria-label="Intexora Global technology and digital innovation animation"
        role="img"
      />
    </div>
  );
}
