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
  const themeClass = styles[`theme_${card.theme.replace("-", "_")}`];
  const isWideSplit = card.typoLayout === "split";
  const isFeaturedOrange = card.theme === "orange";

  if (isWideSplit) {
    return (
      <article
        data-bento-card
        className={cn(styles.card, areaClass, themeClass, styles.layoutSplit)}
      >
        <div className={styles.splitLeft}>
          <span className={styles.kickerText}>{card.kicker}</span>
          <h3 className={cn(styles.title, isFeaturedOrange && styles.titleFeatured)}>
            {card.title}
          </h3>
        </div>

        <div className={styles.splitRight}>
          <p className={styles.description}>
            {renderDescription(card.description, card.emailHighlight)}
          </p>
          {card.footnote && <span className={styles.footnote}>{card.footnote}</span>}
        </div>

        <span className={styles.cornerWatermark} aria-hidden="true">
          {card.number}
        </span>
      </article>
    );
  }

  return (
    <article
      data-bento-card
      className={cn(
        styles.card,
        areaClass,
        themeClass,
        styles.layoutStandard,
        card.typoLayout === "display-top" && styles.layoutTallCard
      )}
    >
      <div className={styles.topHeader}>
        <span className={styles.kickerText}>{card.kicker}</span>
      </div>

      <div className={styles.bodyStack}>
        <h3 className={styles.title}>{card.title}</h3>
        <p className={styles.description}>
          {renderDescription(card.description, card.emailHighlight)}
        </p>
        {card.footnote && <span className={styles.footnote}>{card.footnote}</span>}
      </div>

      <span className={styles.cornerWatermark} aria-hidden="true">
        {card.number}
      </span>
    </article>
  );
}
