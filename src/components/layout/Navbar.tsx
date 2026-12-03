"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.scss";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import IconButton from "@/components/ui/IconButton";
import {
  ArrowUpRightIcon,
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
} from "@/components/ui/Icons";
import { HEADER_CTA, getDesktopNavLinks } from "@/data/navigation";
import { COMPANY_INFO } from "@/data/company";
import { cn } from "@/lib/utilities";
import SolutionsMegaMenu from "./SolutionsMegaMenu";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const megaContainerRef = useRef<HTMLLIElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navLinks = getDesktopNavLinks();

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openMegaMenu = useCallback(() => {
    clearCloseTimer();
    setMegaOpen(true);
  }, [clearCloseTimer]);

  const closeMegaMenuImmediate = useCallback(() => {
    clearCloseTimer();
    setMegaOpen(false);
  }, [clearCloseTimer]);

  const scheduleCloseMegaMenu = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setMegaOpen(false);
      closeTimerRef.current = null;
    }, 280);
  }, [clearCloseTimer]);

  useEffect(() => {
    clearCloseTimer();
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname, clearCloseTimer]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        megaContainerRef.current &&
        !megaContainerRef.current.contains(event.target as Node)
      ) {
        closeMegaMenuImmediate();
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (megaOpen) {
          closeMegaMenuImmediate();
          triggerRef.current?.focus();
        }
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [megaOpen, closeMegaMenuImmediate]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.inner}>
          <Link href="/" className={styles.logo} aria-label={`${COMPANY_INFO.name} Home`}>
            <span>
              {COMPANY_INFO.shortWordmark}
              <span className={styles.logoDot}>.</span>
            </span>
            <span className={styles.logoSub}>Global</span>
          </Link>

          <nav className={styles.nav} aria-label="Main navigation">
            <ul className={styles.navList}>
              {navLinks.map((item) => {
                const active = isRouteActive(item.href);

                if (item.href === "/solutions") {
                  return (
                    <li
                      key={item.href}
                      ref={megaContainerRef}
                      className={styles.navItem}
                      onPointerEnter={(e) => {
                        if (e.pointerType !== "touch") openMegaMenu();
                      }}
                      onPointerLeave={(e) => {
                        if (e.pointerType !== "touch") scheduleCloseMegaMenu();
                      }}
                      onFocus={() => clearCloseTimer()}
                      onBlur={(e) => {
                        const nextTarget = e.relatedTarget as Node | null;
                        if (!nextTarget || !megaContainerRef.current?.contains(nextTarget)) {
                          closeMegaMenuImmediate();
                        }
                      }}
                    >
                      <button
                        ref={triggerRef}
                        type="button"
                        className={cn(styles.dropdownTrigger, active && styles.active)}
                        aria-expanded={megaOpen}
                        aria-haspopup="menu"
                        aria-controls="solutions-mega-menu"
                        onClick={() => {
                          clearCloseTimer();
                          setMegaOpen((prev) => !prev);
                        }}
                      >
                        <span>{item.label}</span>
                        <ChevronDownIcon
                          size={15}
                          className={cn(styles.chevron, megaOpen && styles.chevronOpen)}
                        />
                      </button>

                      {megaOpen && (
                        <SolutionsMegaMenu
                          id="solutions-mega-menu"
                          onSelect={closeMegaMenuImmediate}
                        />
                      )}
                    </li>
                  );
                }

                return (
                  <li key={item.href} className={styles.navItem}>
                    <Link
                      href={item.href}
                      className={cn(styles.navLink, active && styles.active)}
                      aria-current={active ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.actions}>
            <div className={styles.ctaDesktop}>
              <Button href={HEADER_CTA.href} size="sm" variant="primary">
                <span>{HEADER_CTA.label}</span>
                <ArrowUpRightIcon size={16} />
              </Button>
            </div>

            <IconButton
              className={styles.menuButton}
              variant="outlined"
              size="md"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
            </IconButton>
          </div>
        </div>
      </Container>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} pathname={pathname} />
    </header>
  );
}
