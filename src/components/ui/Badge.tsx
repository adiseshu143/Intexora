import React from "react";
import styles from "./Badge.module.scss";
import { cn } from "@/lib/utilities";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?:
    | "orangeSoft"
    | "orangeSolid"
    | "dark"
    | "neutral"
    | "orange"
    | "soft"
    | "outline";
}

export function Badge({
  className,
  variant = "orangeSoft",
  children,
  ...props
}: BadgeProps) {
  return (
    <span className={cn(styles.badge, styles[variant], className)} {...props}>
      {children}
    </span>
  );
}

export default Badge;
