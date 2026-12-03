import React from "react";
import styles from "./Card.module.scss";
import { cn } from "@/lib/utilities";

export type CardVariant = "outlined" | "filled" | "elevated";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: CardVariant;
  highlighted?: boolean;
  hoverable?: boolean;
}

export default function Card({
  children,
  className,
  variant = "outlined",
  highlighted = false,
  hoverable = false,
}: CardProps) {
  return (
    <div
      className={cn(
        styles.card,
        styles[variant],
        highlighted && styles.highlighted,
        hoverable && styles.hoverable,
        className
      )}
    >
      {children}
    </div>
  );
}
