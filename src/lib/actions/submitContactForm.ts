"use server";

import {
  ContactFormInputSchema,
  ContactFormResult,
} from "../validators/contactValidator";
import { supabaseInsertContactMessage } from "../accessors/supabaseAccessor";
import { getResumeContent } from "../../content";

export async function submitContactForm(
  formData: FormData | Record<string, string>
): Promise<ContactFormResult> {
  const rawData =
    formData instanceof FormData
      ? {
          name: formData.get("name")?.toString() || "",
          email: formData.get("email")?.toString() || "",
          subject: formData.get("subject")?.toString() || undefined,
          message: formData.get("message")?.toString() || "",
          hp_website: formData.get("hp_website")?.toString() || undefined,
          durationMs: formData.get("durationMs") ? Number(formData.get("durationMs")) : undefined,
        }
      : formData;

  const duration =
    typeof rawData.durationMs === "number"
      ? rawData.durationMs
      : typeof rawData.durationMs === "string"
      ? Number(rawData.durationMs)
      : undefined;

  const validation = ContactFormInputSchema.safeParse(rawData);

  if (!validation.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of validation.error.issues) {
      const field = issue.path[0]?.toString() || "form";
      fieldErrors[field] = issue.message;
    }
    return {
      status: "validation-error",
      fieldErrors,
    };
  }

  // Bot mitigation: silent success on honeypot fill or inhuman submission speed (< 800ms) for complete payloads
  if (rawData.hp_website || (duration !== undefined && !Number.isNaN(duration) && duration < 800)) {
    console.error("[submitContactForm] Automated bot submission dropped silently");
    return { status: "success", submittedAt: new Date().toISOString() };
  }

  try {
    const cleanName = validation.data.name.trim().replace(/[\u0000-\u001F\u007F-\u009F]/g, "");
    const cleanEmail = validation.data.email.trim().toLowerCase();
    const cleanMessage = validation.data.message.trim();

    const compiledMessage = validation.data.subject
      ? `[Inquiry Type: ${validation.data.subject}]\n\n${cleanMessage}`
      : cleanMessage;

    const success = await supabaseInsertContactMessage({
      name: cleanName,
      email: cleanEmail,
      message: compiledMessage,
    });
    if (!success) {
      const email = getResumeContent().contact.email;
      return {
        status: "unavailable",
        message: `The contact form service is temporarily unavailable. Please email directly at ${email}.`,
      };
    }

    return {
      status: "success",
      submittedAt: new Date().toISOString(),
    };
  } catch (err) {
    console.error("[submitContactForm] Unexpected error during form submission:", err);
    return { status: "server-error" };
  }
}
