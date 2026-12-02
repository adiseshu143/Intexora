import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./SolutionCategoryCard.module.scss";
import { PrimaryCategoryOverview, Solution } from "@/types/solution";
import Button from "@/components/ui/Button";
import { ArrowRightIcon, ArrowUpRightIcon, SolutionIcon } from "@/components/ui/Icons";

interface SolutionCategoryCardProps {
  category: PrimaryCategoryOverview;
  solutions: Solution[];
}

export default function SolutionCategoryCard({
  category,
  solutions,
}: SolutionCategoryCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.mediaStage}>
        <div className={styles.imageWrap}>
          <Image
            src={category.image}
            alt={category.imageAlt}
            fill
            sizes="(max-width: 640px) 260px, 320px"
            className={styles.image}
          />
        </div>
      </div>

      <div className={styles.body}>
        <div>
          <h3 className={styles.title}>{category.title}</h3>
          <p className={styles.description}>{category.description}</p>

          <div className={styles.linksList}>
            {solutions.map((item) => (
              <Link
                key={item.id}
                href={`/solutions/${item.category}/${item.slug}`}
                className={styles.subItemLink}
              >
                <span className={styles.subItemLeft}>
                  <span className={styles.subIconBox} aria-hidden="true">
                    <SolutionIcon name={item.icon} size={18} />
                  </span>
                  <span className={styles.subItemName}>{item.name}</span>
                </span>
                <span className={styles.subArrow} aria-hidden="true">
                  <ArrowRightIcon size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className={styles.ctaWrap}>
          <Button href={category.href} variant="primary" size="md">
            <span>{category.ctaLabel}</span>
            <ArrowUpRightIcon size={16} />
          </Button>
        </div>
      </div>
    </article>
  );
}
