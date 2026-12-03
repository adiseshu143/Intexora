"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./timeline.module.scss";
import { Badge } from "@/components/ui/Badge";
import { CheckCircleIcon } from "@/components/ui/Icons";
import { Icon, WORKFLOW_ICON_MAP } from "@/components/ui/icon";
import { WorkflowStage } from "@/data/workflow";
import { cn } from "@/lib/utilities";

export interface TimelineProps {
  items: WorkflowStage[];
  variant?: "compact" | "detailed";
  className?: string;
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function StageNodeIcon({
  icon,
  size = 20,
}: {
  icon: WorkflowStage["icon"];
  size?: number;
}) {
  const spec = WORKFLOW_ICON_MAP[icon] ?? WORKFLOW_ICON_MAP.search;
  return <Icon name={spec.name} variant={spec.variant} size={size} />;
}

export default function Timeline({
  items,
  variant = "compact",
  className,
}: TimelineProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const visualRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [railBounds, setRailBounds] = useState({ top: 44, height: 600, left: 0, centered: true });
  const [completedUpTo, setCompletedUpTo] = useState(0);

  // Measure vertical rail start (Node 01 center) and end (Last Node center) cleanly
  useIsomorphicLayoutEffect(() => {
    const updateBounds = () => {
      const root = rootRef.current;
      const firstNode = nodeRefs.current[0];
      const lastNode = nodeRefs.current[items.length - 1];
      if (!root || !firstNode || !lastNode) return;

      const rootRect = root.getBoundingClientRect();
      const firstRect = firstNode.getBoundingClientRect();
      const lastRect = lastNode.getBoundingClientRect();

      const firstCenterY = firstRect.top - rootRect.top + firstRect.height / 2;
      const lastCenterY = lastRect.top - rootRect.top + lastRect.height / 2;
      const nodeCenterX = firstRect.left - rootRect.left + firstRect.width / 2;
      const isCenteredDesktop = window.innerWidth >= 900;

      setRailBounds({
        top: Math.max(0, Math.round(firstCenterY)),
        height: Math.max(120, Math.round(lastCenterY - firstCenterY)),
        left: Math.round(nodeCenterX),
        centered: isCenteredDesktop,
      });
    };

    updateBounds();

    const observer = new ResizeObserver(() => {
      updateBounds();
    });
    if (rootRef.current) observer.observe(rootRef.current);
    window.addEventListener("resize", updateBounds);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateBounds);
    };
  }, [items.length, variant]);

  // Lazy-load GSAP ScrollTrigger only when timeline nears viewport
  useEffect(() => {
    const root = rootRef.current;
    const fill = progressFillRef.current;
    if (!root || !fill) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      fill.style.transform = "scaleY(1)";
      setCompletedUpTo(items.length - 1);
      return;
    }

    let cancelled = false;
    let cleanupGsap: (() => void) | undefined;

    const setupScrollProgress = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);
      const triggers: Array<{ kill: () => void }> = [];

      const firstNode = nodeRefs.current[0];
      const lastNode = nodeRefs.current[items.length - 1];

      if (firstNode && lastNode) {
        gsap.set(fill, { scaleY: 0, transformOrigin: "top center" });

        const progressTrigger = ScrollTrigger.create({
          trigger: firstNode,
          start: "center 72%",
          endTrigger: lastNode,
          end: "center 58%",
          scrub: 0.25,
          onUpdate: (self) => {
            const p = Math.max(0, Math.min(1, self.progress));
            gsap.set(fill, { scaleY: p });

            const rootRect = root.getBoundingClientRect();
            const firstY = firstNode.getBoundingClientRect().top - rootRect.top;
            const lastY = lastNode.getBoundingClientRect().top - rootRect.top;
            const span = Math.max(1, lastY - firstY);

            let highestReached = 0;
            nodeRefs.current.forEach((nodeEl, idx) => {
              if (!nodeEl) return;
              const ratio = (nodeEl.getBoundingClientRect().top - rootRect.top - firstY) / span;
              if (p + 0.04 >= ratio) {
                highestReached = idx;
              }
            });
            setCompletedUpTo(highestReached);
          },
        });
        triggers.push(progressTrigger);
      }

      const contentEls = contentRefs.current;
      const visualEls = visualRefs.current;

      rowRefs.current.forEach((rowEl, idx) => {
        const contentEl = contentEls[idx];
        const visualEl = visualEls[idx];
        if (!rowEl || !contentEl || !visualEl) return;

        const rect = rowEl.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
          gsap.set([contentEl, visualEl], { opacity: 1, y: 0, scale: 1 });
          return;
        }

        gsap.set(contentEl, { opacity: 0, y: 20 });
        gsap.set(visualEl, { opacity: 0, scale: 0.97 });

        const revealTrigger = ScrollTrigger.create({
          trigger: rowEl,
          start: "top 86%",
          once: true,
          onEnter: () => {
            gsap.to(contentEl, {
              opacity: 1,
              y: 0,
              duration: 0.56,
              ease: "power3.out",
              clearProps: "transform",
            });
            gsap.to(visualEl, {
              opacity: 1,
              scale: 1,
              duration: 0.6,
              delay: 0.06,
              ease: "power3.out",
              clearProps: "transform",
            });
          },
        });
        triggers.push(revealTrigger);
      });

      cleanupGsap = () => {
        triggers.forEach((t) => t.kill());
        gsap.killTweensOf(fill);
        contentEls.forEach((el) => el && gsap.killTweensOf(el));
        visualEls.forEach((el) => el && gsap.killTweensOf(el));
      };
    };

    const nearObs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          nearObs.disconnect();
          void setupScrollProgress();
        }
      },
      { rootMargin: "320px 0px" }
    );
    nearObs.observe(root);

    return () => {
      cancelled = true;
      nearObs.disconnect();
      cleanupGsap?.();
    };
  }, [items.length, variant]);

  return (
    <div
      ref={rootRef}
      className={cn(styles.timelineRoot, styles[variant], className)}
    >
      {/* Background & Animated Scroll-Progress Vertical Rail */}
      <div
        className={styles.railTrack}
        style={{
          top: `${railBounds.top}px`,
          height: `${railBounds.height}px`,
          left: railBounds.centered ? "50%" : `${railBounds.left}px`,
        }}
        aria-hidden="true"
      >
        <div ref={progressFillRef} className={styles.railFill} />
      </div>

      <ol className={styles.stageList}>
        {items.map((stage, idx) => {
          const isEven = idx % 2 === 1;
          const isReached = idx <= completedUpTo;
          const isCurrent = idx === completedUpTo;
          const desc =
            variant === "compact" ? stage.compactDescription : stage.description;

          return (
            <li
              key={stage.id}
              ref={(el) => {
                rowRefs.current[idx] = el;
              }}
              className={cn(styles.stageRow, isEven && styles.stageRowAlt)}
            >
              {/* Content Panel (Left on odd rows, Right on even rows on Desktop) */}
              <div
                ref={(el) => {
                  contentRefs.current[idx] = el;
                }}
                className={cn(styles.contentSlot, isEven && styles.contentAlt)}
              >
                <div className={styles.stageHeaderRow}>
                  <Badge variant={isReached ? "orange" : "soft"}>
                    {stage.stepLabel}
                  </Badge>
                  <span
                    className={cn(
                      styles.stageNamePill,
                      isReached && styles.stageNameActive
                    )}
                  >
                    {stage.label}
                  </span>
                </div>

                <h3 className={styles.stageTitle}>{stage.title}</h3>
                <p className={styles.stageDesc}>{desc}</p>

                <ul className={styles.activityList}>
                  {stage.activities.map((activity) => (
                    <li key={activity} className={styles.activityItem}>
                      <CheckCircleIcon size={16} className={styles.activityCheck} />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Center Timeline Axis Node */}
              <div className={styles.nodeSlot}>
                <div
                  ref={(el) => {
                    nodeRefs.current[idx] = el;
                  }}
                  className={cn(
                    styles.nodeCircle,
                    isReached && styles.nodeReached,
                    isCurrent && styles.nodeCurrent
                  )}
                  aria-hidden="true"
                >
                  <StageNodeIcon icon={stage.icon} size={20} />
                </div>
              </div>

              {/* 3D Technology Illustration Slot */}
              <div
                ref={(el) => {
                  visualRefs.current[idx] = el;
                }}
                className={cn(styles.visualSlot, isEven && styles.visualAlt)}
              >
                <div className={styles.visualFrame}>
                  <Image
                    src={stage.image}
                    alt={stage.imageAlt}
                    fill
                    sizes="(max-width: 899px) 90vw, 480px"
                    className={styles.visualImage}
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
