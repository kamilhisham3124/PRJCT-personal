import React from "react";
import type { Metadata } from "next";
import { getAllCaseStudies } from "../../content";
import { githubAccessor } from "../../lib/accessors/githubAccessor";
import { ProjectCatalog } from "../../components/client/ProjectCatalog";
import { ProjectGridCard } from "../../components/client/ProjectGridCard";
import { ProjectListCard } from "../../components/client/ProjectListCard";
import { Breadcrumb } from "../../components/shared/Breadcrumb";
import { LinkedText } from "../../components/shared/LinkedText";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies and production web applications built with Python, Django, and PostgreSQL.",
};

export default async function WorkPage() {
  const caseStudies = getAllCaseStudies();

  const studiesWithCommits = await Promise.all(
    caseStudies.map(async (study) => {
      const parts = study.github_repo.split("/");
      const repoName = parts[parts.length - 1];
      const repoOwner = parts[parts.length - 2];
      const commitRes = await githubAccessor({
        repoOwner,
        repoName,
        maxCommits: 1,
        repositoryStatus: study.repository_status,
      });
      const topCommit = commitRes.ok ? commitRes.data.commits[0] : null;
      return { ...study, topCommit };
    })
  );

  return (
    <div className="flex flex-col gap-6">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Work" }]} />
      <div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
          Case Studies &amp; Projects
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed mt-2">
          <LinkedText text="Production-tested web applications and REST APIs built with Python, Django, PostgreSQL, and SQLite, featuring normalized relational schemas and role-based access." />
        </p>
      </div>

      <ProjectCatalog
        caseStudies={studiesWithCommits}
        renderedCards={studiesWithCommits.map((study) => ({
          slug: study.slug,
          gridCard: <ProjectGridCard study={study} />,
          listCard: <ProjectListCard study={study} />,
        }))}
      />
    </div>
  );
}
