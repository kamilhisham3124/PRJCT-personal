import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllCaseStudies, getCaseStudyBySlug } from "../../../content";
import { githubAccessor } from "../../../lib/accessors/githubAccessor";
import { CredentialCard } from "../../../components/shared/CredentialCard";
import { CaseStudyNav } from "../../../components/shared/CaseStudyNav";
import { MetricsCard } from "../../../components/shared/MetricsCard";
import { ProjectBottomNav } from "../../../components/shared/ProjectBottomNav";
import { TechBadge } from "../../../components/shared/TechBadge";
import { Breadcrumb } from "../../../components/shared/Breadcrumb";
import { LinkedText } from "../../../components/shared/LinkedText";
import { ReadingProgress } from "../../../components/client/ReadingProgress";
import { LightboxModal } from "../../../components/client/LightboxModal";
import { ShareLinkButton } from "../../../components/client/ShareLinkButton";
import { CaseStudySections } from "../../../components/shared/CaseStudySections";
import { ExecutiveBriefCard } from "../../../components/shared/ExecutiveBriefCard";

export const dynamic = "force-static";

const CASE_STUDY_IMAGES: Record<string, string> = {
  "employee-task-management": "/images/case-study-task-management.jpg",
  "gift-delivery-ecommerce": "/images/case-study-ecommerce.jpg",
};

export function generateStaticParams() {
  const caseStudies = getAllCaseStudies();
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return { title: "Case Study Not Found" };
  return { title: study.title, description: study.summary };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  const caseStudies = getAllCaseStudies();
  const navItems = caseStudies.map((cs) => ({ path: `/work/${cs.slug}`, label: cs.title }));
  const currentIndex = caseStudies.findIndex((cs) => cs.slug === slug);
  const prevProject = currentIndex > 0 ? caseStudies[currentIndex - 1] : null;
  const nextProject = currentIndex < caseStudies.length - 1 ? caseStudies[currentIndex + 1] : null;

  const parts = study.github_repo.split("/");
  const [repoOwner, repoName] = [parts[parts.length - 2], parts[parts.length - 1]];
  const commitRes = await githubAccessor({
    repoOwner,
    repoName,
    maxCommits: 5,
    repositoryStatus: study.repository_status,
  });
  const topCommit = commitRes.ok ? commitRes.data.commits[0] : null;
  const credState = !commitRes.ok
    ? commitRes.error.errorType === "repository_pending_publication"
      ? "pending_publication"
      : commitRes.error.errorType === "repository_not_found"
        ? "unavailable"
        : "error"
    : commitRes.data.commits.length === 0
      ? "unavailable"
      : "success";

  return (
    <div className="flex flex-col gap-5 sm:gap-6 min-w-0">
      <ReadingProgress />
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Work", href: "/work" },
          { label: study.title },
        ]}
      />

      <CaseStudyNav items={navItems} currentPath={`/work/${slug}`} />

      <header className="pb-2">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <h1 className="text-h1 font-display font-bold tracking-tight text-text-primary">
            {study.title}
          </h1>
          <ShareLinkButton path={`/work/${slug}`} label="Copy case study link" />
        </div>
        <p className="text-sm sm:text-base text-text-secondary mt-2 max-w-[65ch] leading-relaxed">
          <LinkedText text={study.summary} />
        </p>
        {study.role_and_responsibilities && (
          <div className="mt-2.5 pl-3 py-0.5 border-l-2 border-accent-primary text-xs text-text-secondary">
            <span className="font-semibold text-text-primary">Role &amp; Responsibilities: </span>
            <span><LinkedText text={study.role_and_responsibilities} /></span>
          </div>
        )}
        <div className="flex flex-wrap items-center gap-1.5 mt-3">
          <span className="text-[11px] font-mono text-text-secondary font-medium uppercase tracking-wider mr-1">Stack:</span>
          {study.tech_stack.map((tech) => (
            <TechBadge key={tech} name={tech} size="sm" />
          ))}
        </div>
      </header>

      <ExecutiveBriefCard study={study} />

      <LightboxModal
        src={CASE_STUDY_IMAGES[slug] || "/images/case-study-task-management.jpg"}
        alt={`${study.title} Architecture Visual`}
        title={study.title}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 min-w-0">
        <div className="lg:col-span-2 min-w-0">
          <CaseStudySections study={study} />
        </div>

        <aside className="flex flex-col gap-6">
          <CredentialCard
            projectSlug={study.slug}
            projectTitle={study.title}
            commitSha={topCommit?.sha}
            commitMessage={topCommit?.message}
            authoredDate={topCommit?.authoredAt}
            isVerified={topCommit?.verified}
            previewUrl={credState === "success" ? study.github_repo : undefined}
            state={credState}
          />
          <MetricsCard metrics={study.verifiable_metrics} />
        </aside>
      </div>

      <ProjectBottomNav
        prevProject={prevProject ? { slug: prevProject.slug, title: prevProject.title } : null}
        nextProject={nextProject ? { slug: nextProject.slug, title: nextProject.title } : null}
      />
    </div>
  );
}
