import React from "react";
import styles from "./Badge.module.scss";
import { cn } from "@/lib/utilities";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "orangeSoft" | "orangeSolid" | "neutral" | "dark";
  className?: string;
}

export default function Badge({ children, variant = "orangeSoft", className }: BadgeProps) {
  return <span className={cn(styles.badge, styles[variant], className)}>{children}</span>;
}
