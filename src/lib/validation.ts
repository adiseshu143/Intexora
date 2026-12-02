import { EnquiryPayload } from "@/types/enquiry";
import { getSolutionBySlug } from "@/lib/solutions";

export interface ValidationResult<T> {
  valid: boolean;
  errors: Record<string, string>;
  sanitized?: T;
}

const EMAIL_REGEX = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
const PHONE_REGEX = /^[+]?[0-9\s\-().]{7,20}$/;

export function sanitizeText(input: unknown, maxLength = 300): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function sanitizeMultilineText(input: unknown, maxLength = 3000): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[<>]/g, "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, maxLength);
}

export function isSpamSubmission(honeypot: unknown, submittedAt?: unknown): boolean {
  if (typeof honeypot === "string" && honeypot.trim().length > 0) {
    return true;
  }
  if (typeof submittedAt === "number" && Number.isFinite(submittedAt)) {
    const elapsedMs = Date.now() - submittedAt;
    if (elapsedMs >= 0 && elapsedMs < 800) {
      return true;
    }
  }
  return false;
}

export function validateEnquiryInput(
  raw: Record<string, unknown>
): ValidationResult<EnquiryPayload> {
  const fullName = sanitizeText(raw.fullName, 120);
  const email = sanitizeText(raw.email, 160);
  const phone = sanitizeText(raw.phone, 30);
  const companyName = sanitizeText(raw.companyName, 140);
  const rawCategory = sanitizeText(raw.category, 30);
  const category: "software" | "hardware" =
    rawCategory === "hardware" ? "hardware" : "software";
  const solutionSlug = sanitizeText(raw.solutionSlug, 120);
  const requirements = sanitizeMultilineText(raw.requirements, 3000);
  const budget = sanitizeText(raw.budget, 80);
  const timeline = sanitizeText(raw.timeline, 80);
  const additionalMessage = sanitizeMultilineText(raw.additionalMessage, 2000);

  const errors: Record<string, string> = {};

  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }
  if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid business email address.";
  }
  if (phone && !PHONE_REGEX.test(phone)) {
    errors.phone = "Please enter a valid phone number.";
  }

  const matchedSolution = getSolutionBySlug(category, solutionSlug);
  if (!matchedSolution) {
    errors.solutionSlug = "Please select a valid solution within the chosen category.";
  }

  if (requirements.length < 10) {
    errors.requirements = "Please describe your project requirements (at least 10 characters).";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: matchedSolution
      ? {
          fullName,
          email,
          phone,
          companyName,
          category,
          solutionSlug: matchedSolution.slug,
          solutionName: matchedSolution.name,
          requirements,
          budget,
          timeline,
          additionalMessage,
        }
      : undefined,
  };
}
