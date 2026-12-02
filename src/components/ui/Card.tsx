import React from "react";
import styles from "./Card.module.scss";
import { cn } from "@/lib/utilities";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  highlighted?: boolean;
  hoverable?: boolean;
}

export default function Card({
  children,
  className,
  highlighted = false,
  hoverable = false,
}: CardProps) {
  return (
    <div
      className={cn(
        styles.card,
        highlighted && styles.highlighted,
        hoverable && styles.hoverable,
        className
      )}
    >
      {children}
    </div>
  );
}
