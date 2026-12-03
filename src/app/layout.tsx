import type { Metadata } from "next";
import localFont from "next/font/local";
import "@/styles/globals.scss";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FontAwesomeLoader from "@/components/layout/FontAwesomeLoader";
import { COMPANY_INFO } from "@/data/company";
import { SITE_URL } from "@/lib/seo";

const plusJakarta = localFont({
  src: "./fonts/PlusJakartaSans-latin.woff2",
  weight: "400 800",
  variable: "--font-plus-jakarta",
  display: "optional",
});

const inter = localFont({
  src: "./fonts/Inter-latin.woff2",
  weight: "400 700",
  variable: "--font-inter",
  display: "optional",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${COMPANY_INFO.name} | ${COMPANY_INFO.tagline}`,
    template: `%s | ${COMPANY_INFO.name}`,
  },
  description: COMPANY_INFO.description,
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: `${COMPANY_INFO.name} | ${COMPANY_INFO.tagline}`,
    description: COMPANY_INFO.description,
    siteName: COMPANY_INFO.name,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY_INFO.name,
    url: COMPANY_INFO.officialWebsiteUrl,
    email: COMPANY_INFO.contact.email,
    description: COMPANY_INFO.description,
  };

  return (
    <html lang="en" className={`${plusJakarta.variable} ${inter.variable}`}>
      <head>
        <link
          rel="preconnect"
          href="https://cdnjs.cloudflare.com"
          crossOrigin="anonymous"
        />
        <FontAwesomeLoader />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
