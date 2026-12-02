import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SolutionDetailTemplate from "@/components/solutions/SolutionDetailTemplate";
import { SOFTWARE_SOLUTIONS } from "@/data/software-solutions";
import { getRelatedSolutions, getSolutionBySlug } from "@/lib/solutions";
import { buildPageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return SOFTWARE_SOLUTIONS.filter((s) => s.published).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionBySlug("software", slug);
  if (!solution) {
    return { title: "Solution Not Found" };
  }
  return buildPageMetadata({
    title: solution.seoTitle,
    description: solution.seoDescription,
    path: `/solutions/software/${solution.slug}`,
  });
}

export default async function SoftwareSolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = getSolutionBySlug("software", slug);

  if (!solution) {
    notFound();
  }

  const related = getRelatedSolutions(solution);

  return <SolutionDetailTemplate solution={solution} related={related} />;
}
