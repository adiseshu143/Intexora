import React from "react";
import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import TrustedBrands from "@/components/home/TrustedBrands";
import AboutSection from "@/components/home/AboutSection";
import SolutionsOverview from "@/components/home/SolutionsOverview";
import SoftwareSolutions from "@/components/home/SoftwareSolutions";
import HardwareSolutions from "@/components/home/HardwareSolutions";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import WorkingProcess from "@/components/home/WorkingProcess";
import CompanyImpact from "@/components/home/CompanyImpact";
import IndustriesSection from "@/components/home/IndustriesSection";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import CaseStudies from "@/components/home/CaseStudies";
import Testimonials from "@/components/home/Testimonials";
import FAQSection from "@/components/home/FAQSection";
import CTASection from "@/components/home/CTASection";
import ContactSection from "@/components/home/ContactSection";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Intexora Global | Software & Hardware Engineering Solutions",
  description:
    "Intexora Global brings together website development, application development, brand design, IoT, home automation, embedded systems, customized electronics, mechanical engineering, and PCB design.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustedBrands />
      <AboutSection />
      <SolutionsOverview />
      <SoftwareSolutions />
      <HardwareSolutions />
      <WhyChooseUs />
      <WorkingProcess />
      <CompanyImpact />
      <IndustriesSection />
      <FeaturedProjects />
      <CaseStudies />
      <Testimonials />
      <FAQSection />
      <CTASection />
      <ContactSection />
    </>
  );
}
