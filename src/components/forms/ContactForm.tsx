"use client";

import React from "react";
import QuoteRequestForm from "./QuoteRequestForm";
import { SolutionCategory } from "@/types/solution";

interface ContactFormProps {
  defaultCategory?: SolutionCategory;
  defaultSolutionSlug?: string;
  compact?: boolean;
  submitLabel?: string;
  supportingMessage?: string;
}

export default function ContactForm({
  defaultCategory = "software",
  defaultSolutionSlug = "",
  compact = false,
  submitLabel,
  supportingMessage,
}: ContactFormProps) {
  return (
    <QuoteRequestForm
      defaultCategory={defaultCategory}
      defaultSolutionSlug={defaultSolutionSlug}
      compact={compact}
      submitLabel={submitLabel}
      supportingMessage={supportingMessage}
    />
  );
}
