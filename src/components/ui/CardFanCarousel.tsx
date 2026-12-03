"use client";

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import styles from "./CardFanCarousel.module.scss";
import IndustryFanCard from "@/components/industries/IndustryFanCard";
import IndustryCarouselControls from "@/components/industries/IndustryCarouselControls";
import { IndustryItem } from "@/types/company";

interface CardFanCarouselProps {
  items: IndustryItem[];
  initialIndex?: number;
}

interface ResponsiveFanMetrics {
  visibleRadius: 0 | 1 | 2;
  activeWidth: number;
  activeHeight: number;
  sideWidth: number;
  sideHeight: number;
  stageHeight: number;
  x1: number;
  y1: number;
  r1: number;
  s1: number;
  x2: number;
  y2: number;
  r2: number;
  s2: number;
}

function computeFanMetrics(containerWidth: number): ResponsiveFanMetrics {
  const safeWidth = containerWidth > 0 ? containerWidth : 1200;

  if (safeWidth >= 1100) {
    const sideW = 228;
    const s2 = 0.78;
    const maxX2 = Math.max(360, safeWidth / 2 - (sideW * s2) / 2 - 22);
    const x2 = Math.min(486, maxX2);
    const x1 = Math.round(x2 * 0.59);
    return {
      visibleRadius: 2,
      activeWidth: 374,
      activeHeight: 488,
      sideWidth: sideW,
      sideHeight: 350,
      stageHeight: 528,
      x1,
      y1: 20,
      r1: 7.5,
      s1: 0.9,
      x2: Math.round(x2),
      y2: 48,
      r2: 15,
      s2,
    };
  }

  if (safeWidth >= 820) {
    const sideW = 208;
    const s2 = 0.76;
    const maxX2 = Math.max(260, safeWidth / 2 - (sideW * s2) / 2 - 18);
    const x2 = Math.min(392, maxX2);
    const x1 = Math.round(x2 * 0.59);
    return {
      visibleRadius: 2,
      activeWidth: 336,
      activeHeight: 468,
      sideWidth: sideW,
      sideHeight: 328,
      stageHeight: 506,
      x1,
      y1: 18,
      r1: 7,
      s1: 0.88,
      x2: Math.round(x2),
      y2: 44,
      r2: 14,
      s2,
    };
  }

  if (safeWidth >= 560) {
    const activeW = Math.min(344, Math.round(safeWidth * 0.56));
    const sideW = 206;
    const s1 = 0.85;
    const maxX1 = Math.max(170, safeWidth / 2 - (sideW * s1) / 2 - 14);
    return {
      visibleRadius: 1,
      activeWidth: activeW,
      activeHeight: 458,
      sideWidth: sideW,
      sideHeight: 318,
      stageHeight: 492,
      x1: Math.min(238, Math.round(maxX1)),
      y1: 20,
      r1: 8,
      s1,
      x2: 0,
      y2: 40,
      r2: 0,
      s2: 0.7,
    };
  }

  // Mobile (< 560px): crisp readable centered card with swipe + navigation buttons
  const activeW = Math.min(340, Math.max(272, safeWidth - 16));
  return {
    visibleRadius: 0,
    activeWidth: activeW,
    activeHeight: 448,
    sideWidth: Math.min(200, Math.round(activeW * 0.62)),
    sideHeight: 300,
    stageHeight: 472,
    x1: Math.round(activeW * 0.56),
    y1: 18,
    r1: 6,
    s1: 0.8,
    x2: 0,
    y2: 34,
    r2: 0,
    s2: 0.68,
  };
}

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let offset = index - activeIndex;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function CardFanCarousel({ items, initialIndex = 2 }: CardFanCarouselProps) {
  const safeInitial = Math.min(Math.max(0, initialIndex), Math.max(0, items.length - 1));
  const [activeIndex, setActiveIndex] = useState(safeInitial);
  const [containerWidth, setContainerWidth] = useState(1200);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const detailRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reducedMotionRef = useRef(false);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const hasMountedRef = useRef(false);
  const prevActiveRef = useRef(safeInitial);

  const metrics = useMemo(() => computeFanMetrics(containerWidth), [containerWidth]);

  // Measure actual stage container width dynamically for balanced fan spacing
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;

    const handleMotionChange = (ev: MediaQueryListEvent) => {
      reducedMotionRef.current = ev.matches;
    };
    mq.addEventListener("change", handleMotionChange);

    if (el.clientWidth > 0) {
      setContainerWidth(el.clientWidth);
    }

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry && entry.contentRect.width > 0) {
        setContainerWidth(Math.round(entry.contentRect.width));
      }
    });
    observer.observe(el);

    return () => {
      mq.removeEventListener("change", handleMotionChange);
      observer.disconnect();
    };
  }, []);

  // Kill all GSAP tweens on unmount
  useEffect(() => {
    const cards = cardRefs.current;
    const details = detailRefs.current;
    return () => {
      cards.forEach((el) => el && gsap.killTweensOf(el));
      details.forEach((el) => el && gsap.killTweensOf(el));
    };
  }, []);

  const getTargetPose = useCallback(
    (offset: number) => {
      if (offset === 0) {
        return {
          x: 0,
          y: 0,
          rotation: 0,
          scale: 1,
          opacity: 1,
          zIndex: 30,
          width: metrics.activeWidth,
          height: metrics.activeHeight,
          pointerEvents: "auto" as const,
        };
      }

      const abs = Math.abs(offset);
      const sign = offset < 0 ? -1 : 1;

      if (abs === 1 && metrics.visibleRadius >= 1) {
        return {
          x: sign * metrics.x1,
          y: metrics.y1,
          rotation: sign * metrics.r1,
          scale: metrics.s1,
          opacity: 0.96,
          zIndex: 20,
          width: metrics.sideWidth,
          height: metrics.sideHeight,
          pointerEvents: "auto" as const,
        };
      }

      if (abs === 2 && metrics.visibleRadius >= 2) {
        return {
          x: sign * metrics.x2,
          y: metrics.y2,
          rotation: sign * metrics.r2,
          scale: metrics.s2,
          opacity: 0.9,
          zIndex: 10,
          width: metrics.sideWidth,
          height: metrics.sideHeight,
          pointerEvents: "auto" as const,
        };
      }

      return {
        x: 0,
        y: 44,
        rotation: 0,
        scale: 0.66,
        opacity: 0,
        zIndex: 1,
        width: metrics.sideWidth,
        height: metrics.sideHeight,
        pointerEvents: "none" as const,
      };
    },
    [metrics]
  );

  // Position cards synchronously on first mount (without reverting between transitions)
  useIsomorphicLayoutEffect(() => {
    const isInitialMount = !hasMountedRef.current;
    hasMountedRef.current = true;

    const didIndexChange = prevActiveRef.current !== activeIndex;
    prevActiveRef.current = activeIndex;

    items.forEach((_, idx) => {
      const cardEl = cardRefs.current[idx];
      if (!cardEl) return;

      const offset = getCircularOffset(idx, activeIndex, items.length);
      const pose = getTargetPose(offset);

      gsap.killTweensOf(cardEl);
      gsap.set(cardEl, {
        xPercent: -50,
        yPercent: -50,
        zIndex: pose.zIndex,
        pointerEvents: pose.pointerEvents,
      });

      if (isInitialMount || reducedMotionRef.current) {
        gsap.set(cardEl, {
          x: pose.x,
          y: pose.y,
          rotation: pose.rotation,
          scale: pose.scale,
          opacity: pose.opacity,
          width: pose.width,
          height: pose.height,
        });
        return;
      }

      gsap.to(cardEl, {
        x: pose.x,
        y: pose.y,
        rotation: pose.rotation,
        scale: pose.scale,
        opacity: pose.opacity,
        width: pose.width,
        height: pose.height,
        duration: 0.54,
        ease: "power3.inOut",
        overwrite: "auto",
      });
    });

    const activeDetailEl = detailRefs.current[activeIndex];
    if (activeDetailEl && didIndexChange && !reducedMotionRef.current) {
      gsap.killTweensOf(activeDetailEl);
      gsap.fromTo(
        activeDetailEl,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.34, delay: 0.14, ease: "power2.out" }
      );
    }
  }, [activeIndex, getTargetPose, items]);

  const handleSelect = useCallback((idx: number) => {
    setActiveIndex(idx);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  }, [items.length]);

  const handleHoverStart = useCallback(
    (idx: number) => {
      if (reducedMotionRef.current) return;
      const cardEl = cardRefs.current[idx];
      const offset = getCircularOffset(idx, activeIndex, items.length);
      if (!cardEl || offset === 0) return;

      const pose = getTargetPose(offset);
      gsap.to(cardEl, {
        y: pose.y - 12,
        scale: Math.min(0.96, pose.scale + 0.04),
        duration: 0.24,
        ease: "power2.out",
        overwrite: "auto",
      });
    },
    [activeIndex, getTargetPose, items.length]
  );

  const handleHoverEnd = useCallback(
    (idx: number) => {
      if (reducedMotionRef.current) return;
      const cardEl = cardRefs.current[idx];
      const offset = getCircularOffset(idx, activeIndex, items.length);
      if (!cardEl || offset === 0) return;

      const pose = getTargetPose(offset);
      gsap.to(cardEl, {
        y: pose.y,
        scale: pose.scale,
        duration: 0.24,
        ease: "power2.out",
        overwrite: "auto",
      });
    },
    [activeIndex, getTargetPose, items.length]
  );

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      handlePrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      handleNext();
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    pointerStartRef.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!start) return;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  return (
    <div
      className={styles.carouselShell}
      role="region"
      aria-roledescription="carousel"
      aria-label="Industries and applications showcase"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div
        ref={stageRef}
        className={styles.stage}
        style={{ height: `${metrics.stageHeight}px` }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        {items.map((item, idx) => {
          const offset = getCircularOffset(idx, activeIndex, items.length);
          const isActive = offset === 0;
          const isVisible = Math.abs(offset) <= metrics.visibleRadius;
          const isOuterTier = Math.abs(offset) === 2;

          return (
            <IndustryFanCard
              key={item.id}
              item={item}
              isActive={isActive}
              isVisible={isVisible}
              isOuterTier={isOuterTier}
              onSelect={() => handleSelect(idx)}
              onHoverStart={() => handleHoverStart(idx)}
              onHoverEnd={() => handleHoverEnd(idx)}
              cardRef={(el) => {
                cardRefs.current[idx] = el;
              }}
              detailRef={(el) => {
                detailRefs.current[idx] = el;
              }}
            />
          );
        })}
      </div>

      <IndustryCarouselControls
        items={items}
        activeIndex={activeIndex}
        onPrev={handlePrev}
        onNext={handleNext}
        onSelect={handleSelect}
      />
    </div>
  );
}
