import React from "react";
import styles from "./IconButton.module.scss";
import { cn } from "@/lib/utilities";

export type IconButtonVariant = "standard" | "tonal" | "filled" | "outlined";

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  "aria-label": string;
  variant?: IconButtonVariant;
  size?: "md" | "lg";
  children: React.ReactNode;
}

/**
 * Circular Material Design 3 IconButton maintaining 44-48px touch target & state layer.
 */
export default function IconButton({
  variant = "outlined",
  size = "md",
  className,
  type = "button",
  children,
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      className={cn(styles.iconButton, styles[variant], styles[size], className)}
      {...rest}
    >
      {children}
    </button>
  );
}
