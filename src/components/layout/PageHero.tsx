import React from "react";
import Image from "next/image";
import styles from "./PageHero.module.scss";
import Container from "@/components/ui/Container";
import { cn } from "@/lib/utilities";

interface PageHeroProps {
  label?: string;
  titlePrefix: string;
  titleHighlight?: string;
  titleSuffix?: string;
  description: string;
  actions?: React.ReactNode;
  imageSrc?: string;
  imageAlt?: string;
  rightSlot?: React.ReactNode;
  surface?: "muted" | "white";
}

export default function PageHero({
  label,
  titlePrefix,
  titleHighlight,
  titleSuffix,
  description,
  actions,
  imageSrc,
  imageAlt = "",
  rightSlot,
  surface = "muted",
}: PageHeroProps) {
  const isTransparent = Boolean(
    imageSrc && (imageSrc.endsWith(".png") || imageSrc.endsWith(".svg"))
  );

  return (
    <section className={surface === "white" ? styles.heroWhite : styles.hero}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.copyCol}>
            {label && <p className={styles.sectionLabel}>{label}</p>}

            <h1 className={styles.title}>
              {titlePrefix}
              {titleHighlight && (
                <>
                  {" "}
                  <span className={styles.highlight}>{titleHighlight}</span>
                </>
              )}
              {titleSuffix && <> {titleSuffix}</>}
            </h1>

            <p className={styles.description}>{description}</p>

            {actions && <div className={styles.actions}>{actions}</div>}
          </div>

          <div className={styles.visualCol}>
            {rightSlot ? (
              rightSlot
            ) : (
              imageSrc && (
                <div className={isTransparent ? styles.transparentStage : styles.photoFrame}>
                  <div className={styles.imageWrap}>
                    <Image
                      src={imageSrc}
                      alt={imageAlt}
                      fill
                      priority
                      sizes="(max-width: 960px) 100vw, 540px"
                      className={cn(isTransparent ? styles.imageContain : styles.imageCover)}
                    />
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
