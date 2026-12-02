import { NavLinkItem } from "@/types/company";
import { SOFTWARE_SOLUTIONS } from "./software-solutions";
import { HARDWARE_SOLUTIONS } from "./hardware-solutions";
import { PROJECTS } from "./projects";
import { CASE_STUDIES } from "./case-studies";
import { BLOG_POSTS } from "./blogs";

export const HAS_PUBLISHED_PORTFOLIO = PROJECTS.some((p) => p.published);
export const HAS_PUBLISHED_CASE_STUDIES = CASE_STUDIES.some((c) => c.published);
export const HAS_PUBLISHED_BLOGS = BLOG_POSTS.some((b) => b.published);

export function getDesktopNavLinks(): NavLinkItem[] {
  const links: NavLinkItem[] = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Solutions", href: "/solutions" },
  ];

  if (HAS_PUBLISHED_PORTFOLIO) {
    links.push({ label: "Portfolio", href: "/portfolio" });
  }
  if (HAS_PUBLISHED_CASE_STUDIES) {
    links.push({ label: "Case Studies", href: "/case-studies" });
  }
  if (HAS_PUBLISHED_BLOGS) {
    links.push({ label: "Blog", href: "/blog" });
  }

  links.push(
    { label: "Our Process", href: "/our-process" },
    { label: "Industries", href: "/industries" },
    { label: "Contact", href: "/contact" }
  );

  return links;
}

export const HEADER_CTA = {
  label: "Get a Quote",
  href: "/request-quote",
};

export const MEGA_MENU_GROUPS = {
  software: {
    heading: "SOFTWARE & DIGITAL SOLUTIONS",
    viewAllHref: "/solutions/software",
    items: SOFTWARE_SOLUTIONS.filter((s) => s.published),
  },
  hardware: {
    heading: "HARDWARE & ENGINEERING SOLUTIONS",
    viewAllHref: "/solutions/hardware",
    items: HARDWARE_SOLUTIONS.filter((s) => s.published),
  },
};

export const FOOTER_QUICK_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "All Solutions", href: "/solutions" },
  { label: "Our Process", href: "/our-process" },
  { label: "Industries", href: "/industries" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact Us", href: "/contact" },
];
