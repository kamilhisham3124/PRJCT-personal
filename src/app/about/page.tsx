import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { getResumeContent } from "../../content";
import { ResumeMenuButton } from "../../components/client/ResumeMenuButton";
import { ShareLinkButton } from "../../components/client/ShareLinkButton";
import { AboutStats } from "../../components/shared/AboutStats";
import { ExperienceTimeline } from "../../components/shared/ExperienceTimeline";
import { ServicesSection } from "../../components/shared/ServicesSection";
import { EndorsementsSection } from "../../components/shared/EndorsementsSection";
import { TechBadge } from "../../components/shared/TechBadge";
import { LinkedText } from "../../components/shared/LinkedText";
import { PhosphorArrowRight } from "../../components/icons";
import { Breadcrumb } from "../../components/shared/Breadcrumb";
import { formatMonthYear } from "../../lib/utils/formatDate";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "About",
  description: "Background, work experience, education, and technical skills of Kamil Hisham.",
};

export default function AboutPage() {
  const resume = getResumeContent();
  const educationLine = `${resume.education.institution}, ${resume.education.location}`;

  return (
    <div className="flex flex-col gap-4 sm:gap-7 min-w-0">
      <div className="flex flex-col gap-1">
        <h1 className="text-h1 font-display font-bold tracking-tight text-text-primary">
          {resume.name}
        </h1>
        <p className="text-xs sm:text-sm font-mono text-fg-accent">
          Software Engineer
        </p>
      </div>

      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About" }]} />

      <header className="flex flex-col md:flex-row items-center md:items-center justify-between gap-5 sm:gap-6 pb-5 sm:pb-6 border-b border-border-structural">
        <div className="relative w-3/4 max-w-[280px] sm:max-w-[360px] md:w-44 md:max-w-none aspect-square rounded-2xl overflow-hidden border border-border-structural shadow-card shrink-0 md:order-2">
          <Image
            src="/images/avatar.jpg"
            alt={resume.name}
            width={360}
            height={360}
            loading="eager"
            sizes="(max-width: 767px) 75vw, 176px"
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="flex flex-col items-start gap-2.5 sm:gap-3 w-full md:flex-1 md:order-1">
          <p className="text-sm sm:text-base text-text-secondary max-w-[65ch] leading-relaxed">
            <LinkedText text={resume.persona_statement} />
          </p>
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-2">
            <ResumeMenuButton />
            <Link href="/contact" className="inline-flex items-center gap-1.5 linkhunt-btn-primary rounded-lg px-4 py-2.5 text-xs font-semibold min-h-[44px] motion-reduce:transform-none motion-reduce:transition-none">
              <span>Get in Touch</span>
              <PhosphorArrowRight className="w-3.5 h-3.5" />
            </Link>
            <ShareLinkButton path="/about" label="Copy profile link" />
          </div>
        </div>
      </header>

      <AboutStats />
      <ExperienceTimeline entries={resume.experience_entries} />

      {/* Education & Skills */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-7 items-start pt-3 sm:pt-4 border-t border-border-structural min-w-0">
        <section className="flex flex-col gap-3">
          <h2 className="text-base font-display font-bold text-text-primary">Education</h2>
          <dl className="space-y-1 text-sm">
            <dt className="font-medium text-text-primary">{resume.education.degree}</dt>
            <dd className="text-text-secondary leading-relaxed">
              <LinkedText text={educationLine} />
            </dd>
            <dd className="pt-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono bg-status-success-bg text-status-success-fg border border-status-success-border">
                Graduated: {formatMonthYear(resume.education.graduation_date)} | CGPA: {resume.education.cgpa}
              </span>
            </dd>
          </dl>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-base font-display font-bold text-text-primary">Skills &amp; Technologies</h2>
          <div className="flex flex-wrap gap-2">
            {resume.skills.map((skill) => (
              <TechBadge key={skill} name={skill} />
            ))}
          </div>
        </section>
      </div>

      <ServicesSection />
      <EndorsementsSection />

      <section className="border-l-2 border-status-success pl-3.5 py-0.5 space-y-1.5">
        <h3 className="text-xs font-semibold text-status-success-fg">
          Accessibility &amp; Standards Target
        </h3>
        <p className="text-xs text-text-secondary leading-relaxed max-w-3xl">
          Built toward WCAG 2.2 AA practices, featuring high-contrast typography,
          keyboard operability, screen reader live announcements, and support for reduced motion preferences.
        </p>
        <p className="text-[11px] font-mono text-text-secondary font-medium leading-relaxed max-w-3xl">
          WCAG 2.2 AA is a design target. Accessibility is validated through manual keyboard testing and automated checks during development.
        </p>
      </section>
    </div>
  );
}
