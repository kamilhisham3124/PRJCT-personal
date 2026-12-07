"use client";

import React, { useState } from "react";
import { submitContactForm } from "../../lib/actions/submitContactForm";
import {
  PhosphorPaperPlaneTilt,
  PhosphorCheckCircle,
  PhosphorWarningCircle,
  PhosphorSpinnerGap,
} from "../icons/StatusIcons";

function FieldError({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    <p id={id} role="alert" className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-status-error-fg">
      <PhosphorWarningCircle className="w-3.5 h-3.5 shrink-0" filled />
      <span>{msg}</span>
    </p>
  );
}

export function ContactForm({ recipientEmail }: { recipientEmail: string }) {
  const [formState, setFormState] = useState<"idle" | "submitting" | "success" | "error" | "unavailable" | "validation-error">("idle");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [liveAnnouncement, setLiveAnnouncement] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [mountedAt] = useState(() => Date.now());
  const [lastPayload, setLastPayload] = useState<{ subject: string; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState("submitting");
    setFieldErrors({});
    setStatusMessage("");
    const formData = new FormData(e.currentTarget);
    formData.append("durationMs", String(Date.now() - mountedAt));
    setLastPayload({
      subject: formData.get("subject")?.toString() || "Engineering Inquiry",
      message: formData.get("message")?.toString() || "",
    });
    const result = await submitContactForm(formData);
    if (result.status === "validation-error") {
      const errs = result.fieldErrors || {};
      setFormState("validation-error");
      setFieldErrors(errs);
      const firstKey = ["name", "email", "message"].find((k) => errs[k]);
      if (firstKey) document.getElementById(`field-${firstKey}`)?.focus();
      setLiveAnnouncement("Please check the highlighted form fields for errors.");
    } else if (result.status === "unavailable" || result.status === "server-error") {
      const msg = result.message || "The contact form service is temporarily unavailable. Send your preserved draft directly:";
      setFormState(result.status === "unavailable" ? "unavailable" : "error");
      setStatusMessage(msg);
      setLiveAnnouncement(msg);
    } else {
      setFormState("success");
      setLiveAnnouncement("Your message has been sent successfully.");
    }
  };

  const draftSubject = encodeURIComponent(lastPayload?.subject || "Engineering Inquiry");
  const draftBody = encodeURIComponent(lastPayload?.message || "");
  const gmailDraftHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipientEmail)}&su=${draftSubject}&body=${draftBody}`;
  const mailtoDraftHref = `mailto:${recipientEmail}?subject=${draftSubject}&body=${draftBody}`;

  return (
    <form onSubmit={handleSubmit} noValidate className="linkhunt-card p-4 sm:p-6 flex flex-col gap-4 w-full min-w-0">
      <div className="border-b border-border-structural pb-3">
        <h2 className="text-base font-display font-bold text-text-primary">Send a direct message</h2>
        <p className="text-xs text-text-secondary mt-0.5">Fields marked with <span aria-hidden="true">*</span><span className="sr-only">an asterisk</span> are required.</p>
      </div>

      <div className="hidden" aria-hidden="true"><input name="hp_website" type="text" tabIndex={-1} autoComplete="off" /></div>

      <div className="min-w-0">
        <label htmlFor="field-name" className="block text-xs font-medium text-text-secondary mb-1">Full Name <span aria-hidden="true" className="text-fg-accent">*</span></label>
        <input id="field-name" name="name" type="text" required autoComplete="name" maxLength={100} placeholder="Your name" aria-invalid={Boolean(fieldErrors.name)} aria-describedby={fieldErrors.name ? "err-name" : undefined} className="portfolio-input placeholder:text-text-muted dark:placeholder:text-text-secondary px-3.5 py-2.5 text-sm min-h-[44px] w-full max-w-full" />
        <FieldError id="err-name" msg={fieldErrors.name} />
      </div>

      <div className="min-w-0">
        <label htmlFor="field-email" className="block text-xs font-medium text-text-secondary mb-1">Email Address <span aria-hidden="true" className="text-fg-accent">*</span></label>
        <input id="field-email" name="email" type="email" required autoComplete="email" placeholder="name@example.com" aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? "err-email" : undefined} className="portfolio-input placeholder:text-text-muted dark:placeholder:text-text-secondary px-3.5 py-2.5 text-sm min-h-[44px] w-full max-w-full" />
        <FieldError id="err-email" msg={fieldErrors.email} />
      </div>

      <div className="min-w-0">
        <label htmlFor="field-subject" className="block text-xs font-medium text-text-secondary mb-1">Inquiry Type (Optional)</label>
        <select id="field-subject" name="subject" className="portfolio-input px-3.5 py-2.5 text-sm min-h-[44px] w-full max-w-full">
          <option value="Full-time Engineering Role">Full-time Engineering Role</option>
          <option value="Technical Collaboration">Technical Collaboration / Open Source</option>
          <option value="Architecture Consultation">Architecture &amp; Schema Consultation</option>
          <option value="General Inquiry">General Engineering Inquiry</option>
        </select>
      </div>

      <div className="min-w-0">
        <label htmlFor="field-message" className="block text-xs font-medium text-text-secondary mb-1">Message <span aria-hidden="true" className="text-fg-accent">*</span></label>
        <textarea id="field-message" name="message" rows={4} required minLength={10} maxLength={2000} placeholder="Describe the role, project, or question (at least 10 characters)..." aria-invalid={Boolean(fieldErrors.message)} aria-describedby={fieldErrors.message ? "err-message" : undefined} className="portfolio-input placeholder:text-text-muted dark:placeholder:text-text-secondary p-3 text-sm resize-none" />
        <FieldError id="err-message" msg={fieldErrors.message} />
      </div>

      <button type="submit" disabled={formState === "submitting"} className="w-full py-2.5 px-5 linkhunt-btn-primary rounded-lg flex items-center justify-center gap-2 group text-xs min-h-[44px] motion-reduce:transform-none motion-reduce:transition-none">
        {formState === "submitting" ? (<><PhosphorSpinnerGap className="w-4 h-4 animate-spin motion-reduce:animate-none" /><span>Sending...</span></>) : (<><span className="text-xs">Send Message</span><PhosphorPaperPlaneTilt className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform motion-reduce:transform-none motion-reduce:transition-none" /></>)}
      </button>

      <p className="text-[11px] text-center text-text-secondary font-medium -mt-1">
        Inquiries receive a response within 24 to 48 hours, or email directly via Gmail in the contact panel.
      </p>

      {formState === "success" && (
        <div role="status" className="p-3 bg-status-success-bg border border-status-success-border rounded-lg text-xs font-medium text-status-success-fg flex items-center gap-2">
          <PhosphorCheckCircle className="w-4 h-4 shrink-0" filled />
          <span>Thank you! Your message has been sent. I&apos;ll get back to you soon.</span>
        </div>
      )}
      {(formState === "error" || formState === "unavailable") && (
        <div role="alert" className="p-3 bg-status-error-bg border border-status-error-border rounded-lg text-xs flex flex-col gap-1.5 text-status-error-fg">
          <div className="flex items-center gap-2 font-medium">
            <PhosphorWarningCircle className="w-4 h-4 shrink-0" filled />
            <span>{statusMessage || "Service unreachable. Send your preserved draft directly:"}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a href={gmailDraftHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold underline min-h-[44px]">Compose in Gmail</a>
            <a href={mailtoDraftHref} className="inline-flex items-center gap-1 font-medium underline min-h-[44px]">Default mail app ({recipientEmail})</a>
          </div>
        </div>
      )}

      <div className="sr-only" aria-live="assertive">{liveAnnouncement}</div>
    </form>
  );
}
