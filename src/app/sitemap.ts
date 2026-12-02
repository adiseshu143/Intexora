import type { MetadataRoute } from "next";
import { SOFTWARE_SOLUTIONS } from "@/data/software-solutions";
import { HARDWARE_SOLUTIONS } from "@/data/hardware-solutions";
import { PROJECTS } from "@/data/projects";
import { CASE_STUDIES } from "@/data/case-studies";
import { BLOG_POSTS } from "@/data/blogs";
import { PRODUCTS } from "@/data/products";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  // Include only confirmed, published routes in sitemap.xml
  const staticRoutes = [
    "",
    "/about",
    "/solutions",
    "/solutions/software",
    "/solutions/hardware",
    "/our-process",
    "/industries",
    "/faq",
    "/contact",
    "/request-quote",
    "/privacy-policy",
    "/terms-and-conditions",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
  }));

  const softwareRoutes = SOFTWARE_SOLUTIONS.filter((s) => s.published).map((item) => ({
    url: `${SITE_URL}/solutions/software/${item.slug}`,
    lastModified: new Date(),
  }));

  const hardwareRoutes = HARDWARE_SOLUTIONS.filter((s) => s.published).map((item) => ({
    url: `${SITE_URL}/solutions/hardware/${item.slug}`,
    lastModified: new Date(),
  }));

  const productRoutes = PRODUCTS.filter((p) => p.published).map((item) => ({
    url: `${SITE_URL}/products/${item.category}/${item.slug}`,
    lastModified: new Date(),
  }));

  const projectRoutes = PROJECTS.filter((p) => p.published).map((item) => ({
    url: `${SITE_URL}/portfolio/${item.slug}`,
    lastModified: new Date(),
  }));

  const caseStudyRoutes = CASE_STUDIES.filter((c) => c.published).map((item) => ({
    url: `${SITE_URL}/case-studies/${item.slug}`,
    lastModified: new Date(),
  }));

  const blogRoutes = BLOG_POSTS.filter((b) => b.published).map((item) => ({
    url: `${SITE_URL}/blog/${item.slug}`,
    lastModified: new Date(item.publishedAt),
  }));

  return [
    ...staticRoutes,
    ...softwareRoutes,
    ...hardwareRoutes,
    ...productRoutes,
    ...projectRoutes,
    ...caseStudyRoutes,
    ...blogRoutes,
  ];
}
