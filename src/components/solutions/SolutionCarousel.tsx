"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import styles from "./SolutionCarousel.module.scss";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import MotionReveal from "@/components/ui/MotionReveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SolutionCard from "@/components/solutions/SolutionCard";
import {
  ArrowUpRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/components/ui/Icons";
import { Solution } from "@/types/solution";
import { cn } from "@/lib/utilities";

interface SolutionCarouselProps {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  items: Solution[];
  surface?: "white" | "muted";
  showQuoteButton?: boolean;
}

export default function SolutionCarousel({
  id,
  title,
  description,
  ctaLabel,
  ctaHref,
  items,
  surface = "white",
  showQuoteButton = false,
}: SolutionCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(items.length > 1);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    didDrag: false,
  });

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const current = track.scrollLeft;

    setCanScrollLeft(current > 4);
    setCanScrollRight(current < maxScroll - 4);

    if (maxScroll <= 0 || items.length <= 1) {
      setActiveIndex(0);
      return;
    }

    const firstCard = track.firstElementChild as HTMLElement | null;
    const stepSize = firstCard ? firstCard.offsetWidth + 20 : maxScroll / (items.length - 1);
    const approxIndex = Math.min(
      items.length - 1,
      Math.max(0, Math.round(current / Math.max(1, stepSize)))
    );
    setActiveIndex(approxIndex);
  }, [items.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    updateScrollState();

    const observer = new ResizeObserver(() => updateScrollState());
    observer.observe(track);
    window.addEventListener("resize", updateScrollState);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const scrollByStep = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;

    const firstCard = track.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 20 : Math.round(track.clientWidth * 0.7);
    track.scrollBy({
      left: direction * step,
      behavior: "smooth",
    });
  };

  const scrollToIndex = (index: number) => {
    const track = trackRef.current;
    if (!track) return;

    const targetChild = track.children[index] as HTMLElement | undefined;
    if (targetChild) {
      track.scrollTo({
        left: targetChild.offsetLeft,
        behavior: "smooth",
      });
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;

    dragStateRef.current = {
      active: true,
      startX: event.clientX,
      startScrollLeft: track.scrollLeft,
      didDrag: false,
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    const track = trackRef.current;
    if (!drag.active || !track) return;

    const deltaX = event.clientX - drag.startX;
    if (!drag.didDrag && Math.abs(deltaX) > 6) {
      drag.didDrag = true;
      setIsDragging(true);
    }

    if (drag.didDrag) {
      track.scrollLeft = drag.startScrollLeft - deltaX;
    }
  };

  const endDrag = () => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDragging(false);
    requestAnimationFrame(() => {
      dragStateRef.current.didDrag = false;
    });
  };

  const handleClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    if (dragStateRef.current.didDrag) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    if (event.shiftKey && Math.abs(event.deltaY) > 0) {
      event.preventDefault();
      track.scrollLeft += event.deltaY;
    }
  };

  return (
    <section
      className={cn(styles.section, surface === "muted" && styles.sectionMuted)}
      id={id}
    >
      <Container>
        <MotionReveal>
          <div className={styles.headerRow}>
            <SectionHeading align="left" title={title} description={description} />
            <div className={styles.headerControls}>
              <div className={styles.navButtons} role="group" aria-label={`Scroll ${title}`}>
                <button
                  type="button"
                  className={styles.navBtn}
                  onClick={() => scrollByStep(-1)}
                  disabled={!canScrollLeft}
                  aria-label={`Scroll ${title} left`}
                >
                  <ChevronLeftIcon size={18} />
                </button>
                <button
                  type="button"
                  className={styles.navBtn}
                  onClick={() => scrollByStep(1)}
                  disabled={!canScrollRight}
                  aria-label={`Scroll ${title} right`}
                >
                  <ChevronRightIcon size={18} />
                </button>
              </div>

              <Button href={ctaHref} variant="outlineOrange" size="sm">
                <span>{ctaLabel}</span>
                <ArrowUpRightIcon size={16} />
              </Button>
            </div>
          </div>

          <div
            ref={trackRef}
            className={cn(styles.scrollRow, isDragging && styles.isDragging)}
            onScroll={updateScrollState}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onPointerLeave={endDrag}
            onClickCapture={handleClickCapture}
            onWheel={handleWheel}
            role="region"
            aria-label={`${title} horizontal row`}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                scrollByStep(1);
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                scrollByStep(-1);
              }
            }}
          >
            {items.map((solution) => (
              <div key={solution.id} className={styles.slideItem}>
                <SolutionCard
                  solution={solution}
                  variant="compact"
                  showQuoteButton={showQuoteButton}
                  eagerImage
                />
              </div>
            ))}
          </div>

          <div className={styles.scrollFooter}>
            <div className={styles.dots} role="tablist" aria-label={`${title} position`}>
              {items.map((solution, index) => (
                <button
                  key={solution.id}
                  type="button"
                  role="tab"
                  aria-selected={activeIndex === index}
                  aria-label={`Scroll to ${solution.name}`}
                  className={cn(styles.dot, activeIndex === index && styles.dotActive)}
                  onClick={() => scrollToIndex(index)}
                />
              ))}
            </div>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
