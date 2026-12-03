"use client";

import React, { useEffect, useRef } from "react";
import styles from "./ContactCircuitDecoration.module.scss";

export function ContactCircuitTraces() {
  const tracesRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const svg = tracesRef.current;
    if (!svg) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches || window.innerWidth < 768) return;

    let cancelled = false;
    let revertFn: (() => void) | undefined;

    const init = async () => {
      const { default: gsap } = await import("gsap");
      if (cancelled) return;

      const paths = Array.from(svg.querySelectorAll<SVGPathElement>("[data-trace-path]"));
      const nodes = Array.from(svg.querySelectorAll<SVGCircleElement>("[data-trace-node]"));

      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      const ctx = gsap.context(() => {
        gsap.to(paths, {
          strokeDashoffset: 0,
          duration: 1.05,
          stagger: 0.08,
          ease: "power2.out",
        });

        if (nodes.length > 0) {
          gsap.to(nodes, {
            scale: 1.24,
            opacity: 0.65,
            transformOrigin: "center center",
            duration: 1.45,
            stagger: { each: 0.28, repeat: -1, yoyo: true },
            ease: "sine.inOut",
          });
        }
      }, svg);

      revertFn = () => ctx.revert();
    };

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          obs.disconnect();
          void init();
        }
      },
      { rootMargin: "220px 0px" }
    );
    obs.observe(svg);

    return () => {
      cancelled = true;
      obs.disconnect();
      revertFn?.();
    };
  }, []);

  return (
    <div className={styles.tracesLayer} aria-hidden="true">
      <svg
        ref={tracesRef}
        className={styles.tracesSvg}
        viewBox="0 0 360 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Top-left traces */}
        <path
          data-trace-path
          d="M210 86 L156 86 L128 58 L72 58"
          stroke="#FF6600"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          data-trace-path
          d="M226 68 L174 68 L142 36 L44 36"
          stroke="#FF6600"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Upper vertical trace */}
        <path
          data-trace-path
          d="M254 54 L254 20"
          stroke="#FF6600"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Right side traces */}
        <path
          data-trace-path
          d="M294 128 L314 148 L314 236 L276 274 L244 274"
          stroke="#FF6600"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          data-trace-path
          d="M276 144 L292 160 L292 222 L262 252"
          stroke="#FF8533"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Terminal nodes */}
        <circle data-trace-node cx="44" cy="36" r="6" fill="#FFFFFF" stroke="#FF6600" strokeWidth="2.5" />
        <circle data-trace-node cx="72" cy="58" r="5" fill="#FF6600" />
        <circle data-trace-node cx="254" cy="20" r="5.5" fill="#FF6600" />
        <circle data-trace-node cx="244" cy="274" r="5.5" fill="#FFFFFF" stroke="#FF6600" strokeWidth="2.5" />
      </svg>
    </div>
  );
}

export function ContactCircuitChip() {
  const chipRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = chipRef.current;
    if (!el) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches || window.innerWidth <= 480) return;

    const anim = el.animate(
      [
        { transform: "translate3d(0, 0, 0)" },
        { transform: "translate3d(0, -5px, 0)" },
      ],
      {
        duration: 2600,
        iterations: Infinity,
        direction: "alternate",
        easing: "ease-in-out",
      }
    );

    return () => anim.cancel();
  }, []);

  return (
    <div className={styles.chipLayer} aria-hidden="true">
      <div ref={chipRef} className={styles.chipWrap}>
        <svg viewBox="0 0 180 156" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M90 132 L160 92 L160 80 L90 120 L20 80 L20 92 L90 132Z" fill="#D94F00" />
          <path d="M90 124 L160 84 L90 44 L20 84 L90 124Z" fill="#FF6600" />
          <path d="M90 116 L154 79 L154 71 L90 108 L26 71 L26 79 L90 116Z" fill="#E2E8F0" />
          <path d="M90 108 L154 71 L90 34 L26 71 L90 108Z" fill="#FFFFFF" stroke="#FFE0C7" strokeWidth="1.2" />
          <path d="M90 95 L132 71 L90 47 L48 71 L90 95Z" fill="#FFF0E5" />
          <g stroke="#D94F00" strokeWidth="3.2" strokeLinecap="round">
            <line x1="65" y1="61" x2="57" y2="56" />
            <line x1="74" y1="56" x2="66" y2="51" />
            <line x1="83" y1="51" x2="75" y2="46" />
            <line x1="115" y1="61" x2="123" y2="56" />
            <line x1="106" y1="56" x2="114" y2="51" />
            <line x1="97" y1="51" x2="105" y2="46" />
            <line x1="65" y1="81" x2="57" y2="86" />
            <line x1="74" y1="86" x2="66" y2="91" />
            <line x1="83" y1="91" x2="75" y2="96" />
            <line x1="115" y1="81" x2="123" y2="86" />
            <line x1="106" y1="86" x2="114" y2="91" />
            <line x1="97" y1="91" x2="105" y2="96" />
          </g>
          <path d="M90 89 L118 73 L118 67 L90 83 L62 67 L62 73 L90 89Z" fill="#D94F00" />
          <path d="M90 83 L118 67 L90 51 L62 67 L90 83Z" fill="#FF6600" />
          <path d="M90 74 L103 66.5 L90 59 L77 66.5 L90 74Z" fill="#FF8533" />
        </svg>
      </div>

      <div className={styles.miniNode}>
        <svg viewBox="0 0 46 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M23 36 L42 25 L42 19 L23 30 L4 19 L4 25 L23 36Z" fill="#D94F00" />
          <path d="M23 30 L42 19 L23 8 L4 19 L23 30Z" fill="#FF6600" />
          <path d="M23 25 L36 17.5 L23 10 L10 17.5 L23 25Z" fill="#FFFFFF" />
        </svg>
      </div>
    </div>
  );
}
