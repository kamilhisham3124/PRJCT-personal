import React from "react";
import {
  PhosphorShieldCheck,
  PhosphorEnvelopeSimple,
  PhosphorArrowUpRight,
} from "../icons";
import { SurfaceCard } from "./SurfaceCard";
import { LinkedText } from "./LinkedText";

export function EndorsementsSection() {
  return (
    <section aria-label="Professional References and Verification" className="flex flex-col gap-3 sm:gap-4">
      <div className="pb-2 border-b border-[var(--border-structural)]">
        <h2 className="text-base font-semibold text-[var(--text-primary)]">
          Engineering References &amp; Verification
        </h2>
        <p className="text-xs text-[var(--text-secondary)] mt-0.5">
          Professional supervision and academic verification available upon request for hiring diligence.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-5">
        <SurfaceCard variant="plain" className="border-t-0 border-l-2 border-accent-primary pl-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <PhosphorShieldCheck className="w-4 h-4 text-status-success shrink-0" />
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-text-primary">
                Industry Supervision
              </h3>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed mb-1.5">
              <LinkedText text="Direct technical references from engineering leads at Clovion Tech Solutions Pvt. Ltd. confirming REST API delivery, PostgreSQL schema design, and Git collaboration are available." />
            </p>
          </div>
          <span className="text-[11px] font-mono text-text-secondary font-medium">
            <LinkedText text="Clovion Tech Solutions" /> &bull; Nagercoil, India
          </span>
        </SurfaceCard>

        <SurfaceCard variant="plain" className="border-t-0 border-l-2 border-accent-primary pl-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <PhosphorShieldCheck className="w-4 h-4 text-status-success shrink-0" />
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-text-primary">
                Academic Evaluation
              </h3>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed mb-1.5">
              <LinkedText text="Academic credentials, coursework evaluations, and degree verification under Anna University Chennai (PET Engineering College, Department of Computer Science & Engineering) are fully documented." />
            </p>
          </div>
          <span className="text-[11px] font-mono text-text-secondary font-medium">
            <LinkedText text="Anna University Chennai (PET Engineering College)" /> &bull; CGPA: 8.0/10
          </span>
        </SurfaceCard>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-border-structural text-xs">
        <span className="text-text-secondary">
          Need contact details for references or official transcripts?
        </span>
        <a
          href="mailto:kamil.hisham3124@gmail.com?subject=Reference%20and%20Credential%20Verification%20-%20Kamil%20Hisham"
          className="inline-flex items-center gap-1.5 font-semibold text-fg-accent hover:underline min-h-[44px]"
        >
          <PhosphorEnvelopeSimple className="w-3.5 h-3.5" />
          <span>Request Verification Contacts</span>
          <PhosphorArrowUpRight className="w-3 h-3" />
        </a>
      </div>
    </section>
  );
}
