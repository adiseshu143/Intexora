"use client";

import React, { useState } from "react";
import Link from "next/link";
import styles from "./InteractiveIndustryExplorer.module.scss";
import Button from "@/components/ui/Button";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BriefcaseIcon,
  CheckCircleIcon,
  CpuIcon,
  FactoryIcon,
  HomeIcon,
  MonitorIcon,
  ZapIcon,
} from "@/components/ui/Icons";
import { INDUSTRIES } from "@/data/industries";
import { IndustryItem } from "@/types/company";
import { cn } from "@/lib/utilities";

interface IndustryDetail {
  requirements: string[];
  softwareLinks: { label: string; href: string }[];
  hardwareLinks: { label: string; href: string }[];
}

const INDUSTRY_DETAILS: Record<string, IndustryDetail> = {
  "ind-it": {
    requirements: [
      "Fast, credible corporate web presences and customer portals",
      "Consistent logo marks, typography systems, and product visuals",
      "Custom web applications tailored to internal or client workflows",
    ],
    softwareLinks: [
      { label: "Website Development", href: "/solutions/software/website-development" },
      { label: "Application Development", href: "/solutions/software/application-development" },
      { label: "Logo & Brand Identity Design", href: "/solutions/software/logo-design" },
    ],
    hardwareLinks: [
      { label: "Internet of Things (IoT)", href: "/solutions/hardware/iot" },
    ],
  },
  "ind-smart-homes": {
    requirements: [
      "Unified lighting, switch, and climate control hardware modules",
      "Clean companion mobile interfaces for occupants and managers",
      "Custom enclosure finishes matched cleanly to interior environments",
    ],
    softwareLinks: [
      { label: "Application Development", href: "/solutions/software/application-development" },
    ],
    hardwareLinks: [
      { label: "Home Automation", href: "/solutions/hardware/home-automation" },
      { label: "Internet of Things (IoT)", href: "/solutions/hardware/iot" },
      { label: "Embedded System Products", href: "/solutions/hardware/embedded-systems" },
    ],
  },
  "ind-electronics": {
    requirements: [
      "Purpose-built microcontroller boards for product differentiation",
      "Schematic capture, board routing, and DFM prototype readiness",
      "Custom electronic circuit integration and bench verification",
    ],
    softwareLinks: [
      { label: "Application Development", href: "/solutions/software/application-development" },
      { label: "Creative & Graphic Design", href: "/solutions/software/graphic-design" },
    ],
    hardwareLinks: [
      { label: "Embedded System Products", href: "/solutions/hardware/embedded-systems" },
      { label: "Customized Electronic Products", href: "/solutions/hardware/custom-electronics" },
      { label: "PCB Design & Manufacturing", href: "/solutions/hardware/pcb-design-manufacturing" },
    ],
  },
  "ind-manufacturing": {
    requirements: [
      "3D CAD enclosures aligned cleanly with internal electronics mounting",
      "Precision structural brackets, fixtures, and mechanical components",
      "Tight coordination between electronic boards and outer housings",
    ],
    softwareLinks: [
      { label: "Website Development", href: "/solutions/software/website-development" },
    ],
    hardwareLinks: [
      { label: "Customized Mechanical Products", href: "/solutions/hardware/custom-mechanical" },
      { label: "Customized Electronic Products", href: "/solutions/hardware/custom-electronics" },
      { label: "PCB Design & Manufacturing", href: "/solutions/hardware/pcb-design-manufacturing" },
    ],
  },
  "ind-automation": {
    requirements: [
      "Distributed sensor nodes communicating telemetry reliably",
      "Real-time monitoring web dashboards and alert workflows",
      "Expandable modular hardware and software integration",
    ],
    softwareLinks: [
      { label: "Application Development", href: "/solutions/software/application-development" },
      { label: "Website Development", href: "/solutions/software/website-development" },
    ],
    hardwareLinks: [
      { label: "Internet of Things (IoT)", href: "/solutions/hardware/iot" },
      { label: "Embedded System Products", href: "/solutions/hardware/embedded-systems" },
    ],
  },
  "ind-business-ops": {
    requirements: [
      "Cohesive digital tools and portals tailored to team workflows",
      "Print-ready and digital brochures, sales decks, and visual collateral",
      "Memorable corporate brand identity across touchpoints",
    ],
    softwareLinks: [
      { label: "Application Development", href: "/solutions/software/application-development" },
      { label: "Creative & Graphic Design", href: "/solutions/software/graphic-design" },
      { label: "Logo & Brand Identity Design", href: "/solutions/software/logo-design" },
    ],
    hardwareLinks: [
      { label: "Customized Electronic Products", href: "/solutions/hardware/custom-electronics" },
    ],
  },
};

function IndustryIcon({ icon }: { icon: IndustryItem["icon"] }) {
  switch (icon) {
    case "monitor":
      return <MonitorIcon size={20} />;
    case "home":
      return <HomeIcon size={20} />;
    case "cpu":
      return <CpuIcon size={20} />;
    case "factory":
      return <FactoryIcon size={20} />;
    case "zap":
      return <ZapIcon size={20} />;
    case "briefcase":
      return <BriefcaseIcon size={20} />;
  }
}

export default function InteractiveIndustryExplorer() {
  const [selectedId, setSelectedId] = useState(INDUSTRIES[0].id);
  const activeIndustry = INDUSTRIES.find((i) => i.id === selectedId) || INDUSTRIES[0];
  const detail = INDUSTRY_DETAILS[activeIndustry.id];

  return (
    <div className={styles.wrapper}>
      <div className={styles.selectorGrid} role="tablist" aria-label="Application sectors">
        {INDUSTRIES.map((industry, idx) => {
          const isActive = industry.id === activeIndustry.id;
          return (
            <button
              key={industry.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedId(industry.id)}
              className={cn(
                styles.sectorCard,
                idx < 2 && styles.featuredCard,
                isActive && styles.sectorCardActive
              )}
            >
              <span className={styles.cardIcon}>
                <IndustryIcon icon={industry.icon} />
              </span>
              <div className={styles.cardCopy}>
                <span className={styles.cardTitle}>{industry.name}</span>
                <span className={styles.cardDesc}>{industry.description}</span>
              </div>
            </button>
          );
        })}
      </div>

      <div className={styles.detailPanel} role="tabpanel">
        <div className={styles.detailTop}>
          <div className={styles.detailTitleRow}>
            <span className={styles.detailIcon}>
              <IndustryIcon icon={activeIndustry.icon} />
            </span>
            <div>
              <p className={styles.detailLabel}>SECTOR ALIGNMENT</p>
              <h3 className={styles.detailHeading}>{activeIndustry.name}</h3>
            </div>
          </div>
          <Button href={activeIndustry.relatedSolutionHref} variant="primary" size="sm">
            <span>Primary: {activeIndustry.relatedSolutionLabel}</span>
            <ArrowUpRightIcon size={15} />
          </Button>
        </div>

        <p className={styles.detailLead}>{activeIndustry.description}</p>

        <div className={styles.detailColumns}>
          <div className={styles.reqBox}>
            <h4 className={styles.subHeading}>Typical Operational Needs</h4>
            <ul className={styles.reqList}>
              {detail.requirements.map((req) => (
                <li key={req} className={styles.reqItem}>
                  <CheckCircleIcon size={17} className={styles.checkIcon} />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.linksColumn}>
            <div>
              <h4 className={styles.subHeading}>Aligned Software Solutions</h4>
              <div className={styles.linkGroup}>
                {detail.softwareLinks.map((lnk) => (
                  <Link key={lnk.href} href={lnk.href} className={styles.solutionPill}>
                    <span>{lnk.label}</span>
                    <ArrowRightIcon size={14} className={styles.pillArrow} />
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h4 className={styles.subHeading}>Aligned Hardware Solutions</h4>
              <div className={styles.linkGroup}>
                {detail.hardwareLinks.map((lnk) => (
                  <Link key={lnk.href} href={lnk.href} className={styles.solutionPill}>
                    <span>{lnk.label}</span>
                    <ArrowRightIcon size={14} className={styles.pillArrow} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
