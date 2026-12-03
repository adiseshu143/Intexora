import React from "react";
import { cn } from "@/lib/utilities";

export type FontAwesomeVariant = "solid" | "regular" | "brands";

export type IconAnimation =
  | "none"
  | "cta"
  | "next"
  | "prev"
  | "scale"
  | "lift"
  | "spin";

export interface FontAwesomeSpec {
  name: string;
  variant?: FontAwesomeVariant;
}

export interface IconProps {
  name: string;
  variant?: FontAwesomeVariant;
  size?: number;
  color?: string;
  animation?: IconAnimation;
  className?: string;
  label?: string;
  style?: React.CSSProperties;
}

const VARIANT_CLASS_MAP: Record<FontAwesomeVariant, string> = {
  solid: "fa-solid",
  regular: "fa-regular",
  brands: "fa-brands",
};

const ANIMATION_CLASS_MAP: Record<Exclude<IconAnimation, "none">, string> = {
  cta: "fa-anim-cta",
  next: "fa-anim-next",
  prev: "fa-anim-prev",
  scale: "fa-anim-scale",
  lift: "fa-anim-lift",
  spin: "fa-anim-spin",
};

/**
 * Reusable Font Awesome 7.3.1 icon primitive compatible with Server and Client components.
 */
export function Icon({
  name,
  variant = "solid",
  size,
  color,
  animation = "none",
  className,
  label,
  style,
}: IconProps) {
  const normalizedName = name.startsWith("fa-") ? name : `fa-${name}`;
  const animClass = animation === "none" ? undefined : ANIMATION_CLASS_MAP[animation];

  const mergedStyle: React.CSSProperties | undefined =
    size !== undefined || color !== undefined || style
      ? {
          ...(size !== undefined ? { fontSize: `${size}px` } : {}),
          ...(color !== undefined ? { color } : {}),
          ...style,
        }
      : undefined;

  return (
    <i
      className={cn(
        VARIANT_CLASS_MAP[variant],
        normalizedName,
        "fa-icon",
        animClass,
        className
      )}
      style={mergedStyle}
      aria-hidden={label ? undefined : true}
      aria-label={label || undefined}
      role={label ? "img" : undefined}
    />
  );
}

/**
 * Centralized Font Awesome icon mappings across domain data models.
 */
export const SOLUTION_ICON_MAP: Record<string, FontAwesomeSpec> = {
  code: { name: "fa-code", variant: "solid" },
  globe: { name: "fa-code", variant: "solid" },
  smartphone: { name: "fa-mobile-screen-button", variant: "solid" },
  bezier: { name: "fa-bezier-curve", variant: "solid" },
  sparkles: { name: "fa-bezier-curve", variant: "solid" },
  palette: { name: "fa-palette", variant: "solid" },
  layers: { name: "fa-palette", variant: "solid" },
  network: { name: "fa-network-wired", variant: "solid" },
  wifi: { name: "fa-network-wired", variant: "solid" },
  "home-signal": { name: "fa-house-signal", variant: "solid" },
  home: { name: "fa-house-signal", variant: "solid" },
  cpu: { name: "fa-microchip", variant: "solid" },
  bolt: { name: "fa-bolt", variant: "solid" },
  zap: { name: "fa-bolt", variant: "solid" },
  gears: { name: "fa-gears", variant: "solid" },
  cog: { name: "fa-gears", variant: "solid" },
  diagram: { name: "fa-diagram-project", variant: "solid" },
  circuit: { name: "fa-diagram-project", variant: "solid" },
  lightbulb: { name: "fa-lightbulb", variant: "solid" },
  "laptop-code": { name: "fa-laptop-code", variant: "solid" },
  sliders: { name: "fa-sliders", variant: "solid" },
  "pen-ruler": { name: "fa-pen-ruler", variant: "solid" },
  database: { name: "fa-database", variant: "solid" },
  cloud: { name: "fa-cloud", variant: "solid" },
  robot: { name: "fa-robot", variant: "solid" },
  cubes: { name: "fa-cubes", variant: "solid" },
  industry: { name: "fa-industry", variant: "solid" },
};

export const WORKFLOW_ICON_MAP: Record<string, FontAwesomeSpec> = {
  search: { name: "fa-magnifying-glass", variant: "solid" },
  "pen-tool": { name: "fa-pen-ruler", variant: "solid" },
  code: { name: "fa-laptop-code", variant: "solid" },
  "shield-check": { name: "fa-clipboard-check", variant: "solid" },
  "check-square": { name: "fa-clipboard-check", variant: "solid" },
  rocket: { name: "fa-rocket", variant: "solid" },
  send: { name: "fa-rocket", variant: "solid" },
  headset: { name: "fa-headset", variant: "solid" },
  "life-buoy": { name: "fa-headset", variant: "solid" },
};

export const INDUSTRY_ICON_MAP: Record<string, FontAwesomeSpec> = {
  monitor: { name: "fa-desktop", variant: "solid" },
  home: { name: "fa-house-signal", variant: "solid" },
  cpu: { name: "fa-microchip", variant: "solid" },
  factory: { name: "fa-industry", variant: "solid" },
  zap: { name: "fa-tower-broadcast", variant: "solid" },
  briefcase: { name: "fa-briefcase", variant: "solid" },
};

export const PILLAR_ICON_MAP: Record<string, FontAwesomeSpec> = {
  target: { name: "fa-bullseye", variant: "solid" },
  eye: { name: "fa-eye", variant: "solid" },
  diamond: { name: "fa-gem", variant: "solid" },
};

export const STRENGTH_ICON_MAP: Record<string, FontAwesomeSpec> = {
  target: { name: "fa-sliders", variant: "solid" },
  layers: { name: "fa-diagram-project", variant: "solid" },
  message: { name: "fa-users", variant: "solid" },
  cpu: { name: "fa-cubes", variant: "solid" },
  check: { name: "fa-circle-check", variant: "solid" },
  shield: { name: "fa-comments", variant: "solid" },
};

export const SOCIAL_ICON_MAP: Record<string, FontAwesomeSpec> = {
  linkedin: { name: "fa-linkedin-in", variant: "brands" },
  instagram: { name: "fa-instagram", variant: "brands" },
  facebook: { name: "fa-facebook-f", variant: "brands" },
  github: { name: "fa-github", variant: "brands" },
  youtube: { name: "fa-youtube", variant: "brands" },
  x: { name: "fa-x-twitter", variant: "brands" },
  twitter: { name: "fa-x-twitter", variant: "brands" },
  whatsapp: { name: "fa-whatsapp", variant: "brands" },
};

export default Icon;
