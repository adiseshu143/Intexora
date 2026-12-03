import React from "react";
import {
  Icon,
  SOCIAL_ICON_MAP,
  SOLUTION_ICON_MAP,
} from "@/components/ui/icon";

interface IconWrapperProps {
  size?: number;
  className?: string;
}

export function ArrowUpRightIcon({ size = 18, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-arrow-up-right-from-square"
      variant="solid"
      size={Math.max(13, Math.round(size * 0.88))}
      animation="cta"
      className={className}
    />
  );
}

export function ArrowRightIcon({ size = 18, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-arrow-right"
      variant="solid"
      size={Math.max(13, Math.round(size * 0.9))}
      animation="next"
      className={className}
    />
  );
}

export function ArrowLeftIcon({ size = 18, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-arrow-left"
      variant="solid"
      size={Math.max(13, Math.round(size * 0.9))}
      animation="prev"
      className={className}
    />
  );
}

export function ChevronDownIcon({ size = 16, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-chevron-down"
      variant="solid"
      size={Math.max(12, Math.round(size * 0.88))}
      className={className}
    />
  );
}

export function ChevronLeftIcon({ size = 18, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-chevron-left"
      variant="solid"
      size={Math.max(13, Math.round(size * 0.88))}
      animation="prev"
      className={className}
    />
  );
}

export function ChevronRightIcon({ size = 18, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-chevron-right"
      variant="solid"
      size={Math.max(13, Math.round(size * 0.88))}
      animation="next"
      className={className}
    />
  );
}

export function CheckCircleIcon({ size = 18, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-circle-check"
      variant="solid"
      size={size}
      className={className}
    />
  );
}

export function GlobeIcon({ size = 22, className }: IconWrapperProps) {
  return (
    <Icon name="fa-globe" variant="solid" size={size} className={className} />
  );
}

export function SmartphoneIcon({ size = 22, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-mobile-screen-button"
      variant="solid"
      size={size}
      className={className}
    />
  );
}

export function SparklesIcon({ size = 22, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-lightbulb"
      variant="solid"
      size={size}
      className={className}
    />
  );
}

export function LayersIcon({ size = 22, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-layer-group"
      variant="solid"
      size={size}
      className={className}
    />
  );
}

export function WifiIcon({ size = 22, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-network-wired"
      variant="solid"
      size={size}
      className={className}
    />
  );
}

export function HomeIcon({ size = 22, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-house-signal"
      variant="solid"
      size={size}
      className={className}
    />
  );
}

export function CpuIcon({ size = 22, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-microchip"
      variant="solid"
      size={size}
      className={className}
    />
  );
}

export function ZapIcon({ size = 22, className }: IconWrapperProps) {
  return (
    <Icon name="fa-bolt" variant="solid" size={size} className={className} />
  );
}

export function CogIcon({ size = 22, className }: IconWrapperProps) {
  return (
    <Icon name="fa-gears" variant="solid" size={size} className={className} />
  );
}

export function CircuitIcon({ size = 22, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-diagram-project"
      variant="solid"
      size={size}
      className={className}
    />
  );
}

export function SearchIcon({ size = 22, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-magnifying-glass"
      variant="solid"
      size={size}
      className={className}
    />
  );
}

export function PenToolIcon({ size = 22, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-pen-ruler"
      variant="solid"
      size={size}
      className={className}
    />
  );
}

export function CodeIcon({ size = 22, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-laptop-code"
      variant="solid"
      size={size}
      className={className}
    />
  );
}

export function SendIcon({ size = 22, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-paper-plane"
      variant="solid"
      size={size}
      animation="cta"
      className={className}
    />
  );
}

export function LifeBuoyIcon({ size = 22, className }: IconWrapperProps) {
  return (
    <Icon name="fa-headset" variant="solid" size={size} className={className} />
  );
}

export function TargetIcon({ size = 22, className }: IconWrapperProps) {
  return (
    <Icon name="fa-bullseye" variant="solid" size={size} className={className} />
  );
}

export function EyeIcon({ size = 22, className }: IconWrapperProps) {
  return (
    <Icon name="fa-eye" variant="solid" size={size} className={className} />
  );
}

export function DiamondIcon({ size = 22, className }: IconWrapperProps) {
  return (
    <Icon name="fa-gem" variant="solid" size={size} className={className} />
  );
}

export function ShieldIcon({ size = 22, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-shield-halved"
      variant="solid"
      size={size}
      className={className}
    />
  );
}

export function MessageSquareIcon({ size = 22, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-comments"
      variant="regular"
      size={size}
      className={className}
    />
  );
}

export function MonitorIcon({ size = 22, className }: IconWrapperProps) {
  return (
    <Icon name="fa-desktop" variant="solid" size={size} className={className} />
  );
}

export function FactoryIcon({ size = 22, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-industry"
      variant="solid"
      size={size}
      className={className}
    />
  );
}

export function BriefcaseIcon({ size = 22, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-briefcase"
      variant="solid"
      size={size}
      className={className}
    />
  );
}

export function MailIcon({ size = 18, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-envelope"
      variant="regular"
      size={size}
      className={className}
    />
  );
}

export function MapPinIcon({ size = 18, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-location-dot"
      variant="solid"
      size={size}
      className={className}
    />
  );
}

export function PhoneIcon({ size = 18, className }: IconWrapperProps) {
  return (
    <Icon name="fa-phone" variant="solid" size={size} className={className} />
  );
}

export function MenuIcon({ size = 24, className }: IconWrapperProps) {
  return (
    <Icon name="fa-bars" variant="solid" size={size} className={className} />
  );
}

export function CloseIcon({ size = 24, className }: IconWrapperProps) {
  return (
    <Icon name="fa-xmark" variant="solid" size={size} className={className} />
  );
}

export function PlusIcon({ size = 18, className }: IconWrapperProps) {
  return (
    <Icon name="fa-plus" variant="solid" size={size} className={className} />
  );
}

export function MinusIcon({ size = 18, className }: IconWrapperProps) {
  return (
    <Icon name="fa-minus" variant="solid" size={size} className={className} />
  );
}

export function DownloadIcon({ size = 18, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-download"
      variant="solid"
      size={size}
      className={className}
    />
  );
}

export function ShieldCheckIcon({ size = 22, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-clipboard-check"
      variant="solid"
      size={size}
      className={className}
    />
  );
}

export function RocketIcon({ size = 22, className }: IconWrapperProps) {
  return (
    <Icon name="fa-rocket" variant="solid" size={size} className={className} />
  );
}

export function HeadsetIcon({ size = 22, className }: IconWrapperProps) {
  return (
    <Icon name="fa-headset" variant="solid" size={size} className={className} />
  );
}

export function SuccessIcon({ size = 17, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-circle-check"
      variant="solid"
      size={size}
      className={className}
    />
  );
}

export function ErrorIcon({ size = 17, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-circle-exclamation"
      variant="solid"
      size={size}
      className={className}
    />
  );
}

export function WarningIcon({ size = 17, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-triangle-exclamation"
      variant="solid"
      size={size}
      className={className}
    />
  );
}

export function InfoIcon({ size = 17, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-circle-info"
      variant="solid"
      size={size}
      className={className}
    />
  );
}

export function SpinnerIcon({ size = 16, className }: IconWrapperProps) {
  return (
    <Icon
      name="fa-spinner"
      variant="solid"
      size={size}
      animation="spin"
      className={className}
    />
  );
}

export function SocialBrandIcon({
  platform,
  size = 18,
  className,
}: {
  platform: string;
  size?: number;
  className?: string;
}) {
  const spec = SOCIAL_ICON_MAP[platform.trim().toLowerCase()] ?? {
    name: "fa-globe",
    variant: "solid" as const,
  };
  return (
    <Icon
      name={spec.name}
      variant={spec.variant}
      size={size}
      animation="lift"
      className={className}
    />
  );
}

export function SolutionIcon({
  name,
  size = 20,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const spec = SOLUTION_ICON_MAP[name] ?? {
    name: "fa-microchip",
    variant: "solid" as const,
  };
  return (
    <Icon
      name={spec.name}
      variant={spec.variant}
      size={size}
      animation="scale"
      className={className}
    />
  );
}
