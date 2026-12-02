import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./SolutionCard.module.scss";
import { Solution } from "@/types/solution";
import { ArrowRightIcon, SolutionIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utilities";

interface SolutionCardProps {
  solution: Solution;
  variant?: "standard" | "bentoLarge" | "compact";
  showCapabilities?: boolean;
  showQuoteButton?: boolean;
  eagerImage?: boolean;
}

export default function SolutionCard({
  solution,
  variant = "standard",
  showCapabilities = false,
  showQuoteButton = false,
  eagerImage = false,
}: SolutionCardProps) {
  const detailHref = `/solutions/${solution.category}/${solution.slug}`;
  const quoteHref = `/request-quote?category=${solution.category}&solution=${solution.slug}`;
  const isTransparentVisual =
    solution.heroImage.endsWith(".png") || solution.heroImage.endsWith(".svg");

  return (
    <article
      className={cn(
        styles.card,
        variant === "bentoLarge" && styles.bentoLarge,
        variant === "compact" && styles.compact
      )}
    >
      <Link href={detailHref} className={cn(styles.imageWrap, isTransparentVisual && styles.transparentWrap)}>
        <Image
          src={solution.heroImage}
          alt={solution.heroImageAlt}
          fill
          loading={eagerImage ? "eager" : undefined}
          sizes={
            variant === "bentoLarge"
              ? "(max-width: 768px) 100vw, 420px"
              : variant === "compact"
                ? "(max-width: 768px) 85vw, 340px"
                : "(max-width: 768px) 100vw, 380px"
          }
          className={cn(styles.image, isTransparentVisual && styles.imageContain)}
        />
      </Link>

      <div className={styles.body}>
        <div>
          <div className={styles.topMeta}>
            <span className={styles.iconBox}>
              <SolutionIcon name={solution.icon} size={18} />
            </span>
            <h3 className={styles.title} style={{ marginBottom: 0 }}>
              <Link href={detailHref}>{solution.name}</Link>
            </h3>
          </div>
          <p className={styles.description}>{solution.shortDescription}</p>

          {showCapabilities && solution.capabilities.length > 0 && (
            <div className={styles.capList}>
              {solution.capabilities.slice(0, 4).map((cap) => (
                <span key={cap} className={styles.capPill}>
                  {cap}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className={styles.actions}>
          <Link href={detailHref} className={styles.exploreLink}>
            <span>Explore Solution</span>
            <ArrowRightIcon size={16} />
          </Link>

          {showQuoteButton && (
            <Link href={quoteHref} className={styles.quoteLink}>
              Request a Quote
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
