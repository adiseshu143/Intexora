import { SOFTWARE_SOLUTIONS } from "@/data/software-solutions";
import { HARDWARE_SOLUTIONS } from "@/data/hardware-solutions";
import { Solution, SolutionCategory } from "@/types/solution";

export function getAllSolutions(): Solution[] {
  return [...SOFTWARE_SOLUTIONS, ...HARDWARE_SOLUTIONS].filter((s) => s.published);
}

export function getSolutionsByCategory(category: SolutionCategory): Solution[] {
  const source = category === "software" ? SOFTWARE_SOLUTIONS : HARDWARE_SOLUTIONS;
  return source.filter((s) => s.published);
}

export function getSolutionBySlug(
  category: SolutionCategory,
  slug: string
): Solution | undefined {
  return getSolutionsByCategory(category).find((s) => s.slug === slug);
}

export function getRelatedSolutions(solution: Solution): Solution[] {
  const all = getAllSolutions();
  return solution.relatedSolutions
    .map((slug) => all.find((item) => item.slug === slug))
    .filter((item): item is Solution => Boolean(item));
}

export function isValidSolutionSelection(
  category: string,
  slug: string
): category is SolutionCategory {
  if (category !== "software" && category !== "hardware") return false;
  return Boolean(getSolutionBySlug(category, slug));
}
