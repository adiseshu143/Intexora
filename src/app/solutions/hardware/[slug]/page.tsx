import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SolutionDetailTemplate from "@/components/solutions/SolutionDetailTemplate";
import { HARDWARE_SOLUTIONS } from "@/data/hardware-solutions";
import { getRelatedSolutions, getSolutionBySlug } from "@/lib/solutions";
import { buildPageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return HARDWARE_SOLUTIONS.filter((s) => s.published).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionBySlug("hardware", slug);
  if (!solution) {
    return { title: "Solution Not Found" };
  }
  return buildPageMetadata({
    title: solution.seoTitle,
    description: solution.seoDescription,
    path: `/solutions/hardware/${solution.slug}`,
  });
}

export default async function HardwareSolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = getSolutionBySlug("hardware", slug);

  if (!solution) {
    notFound();
  }

  const related = getRelatedSolutions(solution);

  return <SolutionDetailTemplate solution={solution} related={related} />;
}
