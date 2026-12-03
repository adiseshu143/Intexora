import React from "react";
import Link from "next/link";
import styles from "./Button.module.scss";
import { cn } from "@/lib/utilities";

export type ButtonVariant =
  | "primary"
  | "filled"
  | "tonal"
  | "outline"
  | "outlined"
  | "outlineOrange"
  | "text"
  | "elevated"
  | "white"
  | "dark";

export type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

type LinkButtonProps = BaseButtonProps & {
  href: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
  onClick?: () => void;
};

type NativeButtonProps = BaseButtonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

function resolveVariantClass(variant: ButtonVariant): string {
  switch (variant) {
    case "primary":
    case "filled":
      return styles.filled;
    case "tonal":
      return styles.tonal;
    case "outline":
    case "outlined":
      return styles.outlined;
    case "outlineOrange":
      return styles.outlineOrange;
    case "text":
      return styles.text;
    case "elevated":
      return styles.elevated;
    case "white":
      return styles.white;
    case "dark":
      return styles.dark;
  }
}

export default function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    fullWidth = false,
    className,
  } = props;

  const classes = cn(
    styles.button,
    resolveVariantClass(variant),
    styles[size],
    fullWidth && styles.fullWidth,
    className
  );

  if (typeof props.href === "string") {
    const { href, target, rel, download, onClick } = props;
    if (download) {
      return (
        <a href={href} download={download} className={classes} target={target} rel={rel}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} target={target} rel={rel} onClick={onClick}>
        {children}
      </Link>
    );
  }

  const { type = "button", ...allProps } = props;
  const nativeAttrs: React.ButtonHTMLAttributes<HTMLButtonElement> = { ...allProps };
  for (const key of ["variant", "size", "fullWidth", "className", "href", "children", "type"] as const) {
    delete (nativeAttrs as Record<string, unknown>)[key];
  }

  return (
    <button type={type} className={classes} {...nativeAttrs}>
      {children}
    </button>
  );
}
