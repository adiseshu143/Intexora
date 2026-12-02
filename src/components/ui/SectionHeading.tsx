import React from "react";
import styles from "./SectionHeading.module.scss";
import { cn } from "@/lib/utilities";

interface SectionHeadingProps {
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
}

export default function SectionHeading({
  title,
  description,
  align = "center",
  as: HeadingTag = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(styles.wrapper, styles[align], className)}>
      <HeadingTag className={styles.title}>{title}</HeadingTag>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}
