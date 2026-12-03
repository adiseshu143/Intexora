import React from "react";
import styles from "./CapabilityBentoCard.module.scss";
import { CapabilityCardProps } from "@/data/capabilities";
import { cn } from "@/lib/utilities";

interface BentoCardComponentProps {
  card: CapabilityCardProps;
}

function renderDescription(description: string, emailHighlight?: string) {
  if (!emailHighlight || !description.includes(emailHighlight)) {
    return description;
  }
  const parts = description.split(emailHighlight);
  return (
    <>
      {parts[0]}
      <a href={`mailto:${emailHighlight}`} className={styles.mailLink}>
        {emailHighlight}
      </a>
      {parts.slice(1).join(emailHighlight)}
    </>
  );
}

export default function CapabilityBentoCard({ card }: BentoCardComponentProps) {
  const areaClass = styles[`area_${card.gridArea}`];
  const variantClass = styles[`variant_${card.variant}`];
  const themeClass = styles[`theme_${card.theme.replace("-", "_")}`];
  const layoutClass =
    card.typoLayout === "split"
      ? styles.layoutSplit
      : card.typoLayout === "corner-numeral"
        ? styles.layoutCornerNumeral
        : card.typoLayout === "accent-bar"
          ? styles.layoutAccentBar
          : styles.layoutDisplayTop;

  const isFeatured = card.variant === "tall" || card.variant === "wide";

  if (card.typoLayout === "split") {
    return (
      <article
        data-bento-card
        className={cn(styles.card, areaClass, variantClass, themeClass, layoutClass)}
      >
        <div className={styles.splitLeft}>
          <div className={styles.metaLine}>
            <span className={styles.indexPill}>{card.number}</span>
            <span className={styles.kickerText}>{card.kicker}</span>
          </div>
          <h3 className={cn(styles.title, isFeatured && styles.titleFeatured)}>
            {card.title}
          </h3>
        </div>

        <div className={styles.splitRight}>
          <p className={styles.description}>
            {renderDescription(card.description, card.emailHighlight)}
          </p>
          {card.footnote && <span className={styles.footnote}>{card.footnote}</span>}
        </div>
      </article>
    );
  }

  return (
    <article
      data-bento-card
      className={cn(styles.card, areaClass, variantClass, themeClass, layoutClass)}
    >
      <div className={styles.topHeader}>
        {card.typoLayout === "display-top" ? (
          <div className={styles.displayNumeralRow}>
            <span className={styles.bigNumeral} aria-hidden="true">
              {card.number}
            </span>
            <span className={styles.kickerText}>{card.kicker}</span>
          </div>
        ) : (
          <div className={styles.metaLine}>
            <span className={styles.indexPill}>{card.number}</span>
            <span className={styles.kickerText}>{card.kicker}</span>
          </div>
        )}
      </div>

      <div className={styles.bodyStack}>
        <h3 className={cn(styles.title, isFeatured && styles.titleFeatured)}>
          {card.title}
        </h3>
        <p className={styles.description}>
          {renderDescription(card.description, card.emailHighlight)}
        </p>
        {card.footnote && <span className={styles.footnote}>{card.footnote}</span>}
      </div>

      {card.typoLayout === "corner-numeral" && (
        <span className={styles.cornerWatermark} aria-hidden="true">
          {card.number}
        </span>
      )}
    </article>
  );
}
