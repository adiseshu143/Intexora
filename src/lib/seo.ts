import type { Metadata } from "next";
import { COMPANY_INFO } from "@/data/company";

const rawSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://intexoraglobal.com").trim();
const normalizedSiteUrl = /^https?:\/\//i.test(rawSiteUrl)
  ? rawSiteUrl
  : `https://${rawSiteUrl}`;
export const SITE_URL = normalizedSiteUrl.replace(/\/+$/, "");

export function buildPageMetadata({
  title,
  description,
  path = "/",
  noIndex = false,
}: {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
}): Metadata {
  const canonicalUrl = `${SITE_URL}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      title: `${title} | ${COMPANY_INFO.name}`,
      description,
      siteName: COMPANY_INFO.name,
    },
    robots: noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
  };
}
