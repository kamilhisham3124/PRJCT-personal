export const CASE_STUDY_IMAGES: Record<string, string> = {
  "employee-task-management": "/images/case-study-task-management.jpg",
  "gift-delivery-ecommerce": "/images/case-study-ecommerce.jpg",
};

export type CaseStudyCategoryId = "all" | "backend" | "fullstack";

export function getCaseStudyCategory(slug: string): string {
  return slug === "employee-task-management"
    ? "Backend Architecture"
    : "Full-Stack Web";
}

export function matchesCaseStudyCategory<T extends { slug: string }>(
  study: T,
  category: CaseStudyCategoryId
): boolean {
  if (category === "backend") return study.slug === "employee-task-management";
  if (category === "fullstack") return study.slug === "gift-delivery-ecommerce";
  return true;
}

export function filterCaseStudies<
  T extends { slug: string; title: string; summary: string; tech_stack: string[] },
>(studies: T[], category: CaseStudyCategoryId, query: string): T[] {
  const normalized = query.trim().toLowerCase();
  return studies.filter((study) => {
    if (!matchesCaseStudyCategory(study, category)) return false;
    if (!normalized) return true;
    const haystack = [study.title, study.summary, ...study.tech_stack].join(" ").toLowerCase();
    return haystack.includes(normalized);
  });
}

export function getShortProjectLabel(title: string, maxWords = 2): string {
  const words = title.trim().split(/\s+/).filter(Boolean);
  return words.slice(0, maxWords).join(" ");
}
