"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import styles from "./FormStyles.module.scss";
import Button from "@/components/ui/Button";
import {
  ArrowUpRightIcon,
  ErrorIcon,
  MessageSquareIcon,
  SendIcon,
  SpinnerIcon,
  SuccessIcon,
  WarningIcon,
} from "@/components/ui/Icons";
import { SOFTWARE_SOLUTIONS } from "@/data/software-solutions";
import { HARDWARE_SOLUTIONS } from "@/data/hardware-solutions";
import { SolutionCategory } from "@/types/solution";
import { cn } from "@/lib/utilities";

interface QuoteFormValues {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  category: SolutionCategory;
  solutionSlug: string;
  requirements: string;
  budget: string;
  timeline: string;
  additionalMessage: string;
  website: string;
}

type SubmitState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; message: string }
  | { status: "pendingIntegration"; message: string }
  | { status: "error"; message: string };

interface QuoteRequestFormProps {
  defaultCategory?: SolutionCategory;
  defaultSolutionSlug?: string;
  compact?: boolean;
  submitLabel?: string;
  supportingMessage?: string;
}

export default function QuoteRequestForm({
  defaultCategory = "software",
  defaultSolutionSlug = "",
  compact = false,
  submitLabel = "Submit Project Enquiry",
  supportingMessage,
}: QuoteRequestFormProps) {
  const formLoadedAt = useRef<number>(Date.now());
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<QuoteFormValues>({
    mode: "onBlur",
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      companyName: "",
      category: defaultCategory,
      solutionSlug: defaultSolutionSlug,
      requirements: "",
      budget: "",
      timeline: "",
      additionalMessage: "",
      website: "",
    },
  });

  const selectedCategory = watch("category", defaultCategory);
  const selectedSolutionSlug = watch("solutionSlug", defaultSolutionSlug);

  const availableSolutions = useMemo(() => {
    const source = selectedCategory === "hardware" ? HARDWARE_SOLUTIONS : SOFTWARE_SOLUTIONS;
    return source.filter((s) => s.published);
  }, [selectedCategory]);

  // Keep Interested Solution valid whenever Solution Category changes
  useEffect(() => {
    const existsInCategory = availableSolutions.some((s) => s.slug === selectedSolutionSlug);
    if (!existsInCategory) {
      setValue("solutionSlug", availableSolutions[0]?.slug || "");
    }
  }, [availableSolutions, selectedSolutionSlug, setValue]);

  const onSubmit = async (values: QuoteFormValues) => {
    setSubmitState({ status: "loading" });

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          submittedAt: formLoadedAt.current,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        integrationPending?: boolean;
        message?: string;
        error?: string;
      };

      if (response.ok && data.ok) {
        setSubmitState({
          status: "success",
          message: data.message || "Your enquiry has been sent successfully.",
        });
        reset({
          fullName: "",
          email: "",
          phone: "",
          companyName: "",
          category: defaultCategory,
          solutionSlug: defaultSolutionSlug || availableSolutions[0]?.slug || "",
          requirements: "",
          budget: "",
          timeline: "",
          additionalMessage: "",
          website: "",
        });
        return;
      }

      if (data.integrationPending) {
        setSubmitState({
          status: "pendingIntegration",
          message:
            data.error ||
            "Automated enquiry delivery integration is currently pending configuration.",
        });
        return;
      }

      setSubmitState({
        status: "error",
        message: data.error || "Unable to submit your enquiry. Please check the form fields.",
      });
    } catch {
      setSubmitState({
        status: "error",
        message: "Network error while submitting your enquiry. Please try again.",
      });
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="enquiry-website">Leave empty</label>
        <input id="enquiry-website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="enquiry-fullName" className={styles.label}>
            Full Name <span className={styles.required}>*</span>
          </label>
          <input
            id="enquiry-fullName"
            type="text"
            placeholder="Your full name"
            className={cn(styles.input, errors.fullName && styles.inputError)}
            {...register("fullName", {
              required: "Full name is required.",
              minLength: { value: 2, message: "Enter at least 2 characters." },
            })}
          />
          {errors.fullName && <span className={styles.errorText}>{errors.fullName.message}</span>}
        </div>

        <div className={styles.field}>
          <label htmlFor="enquiry-email" className={styles.label}>
            Email Address <span className={styles.required}>*</span>
          </label>
          <input
            id="enquiry-email"
            type="email"
            placeholder="name@company.com"
            className={cn(styles.input, errors.email && styles.inputError)}
            {...register("email", {
              required: "Email address is required.",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Enter a valid email address.",
              },
            })}
          />
          {errors.email && <span className={styles.errorText}>{errors.email.message}</span>}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="enquiry-phone" className={styles.label}>
            Phone Number
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            placeholder="Phone number (optional)"
            className={cn(styles.input, errors.phone && styles.inputError)}
            {...register("phone", {
              pattern: {
                value: /^[+]?[0-9\s\-().]{7,20}$/,
                message: "Enter a valid phone number.",
              },
            })}
          />
          {errors.phone && <span className={styles.errorText}>{errors.phone.message}</span>}
        </div>

        <div className={styles.field}>
          <label htmlFor="enquiry-company" className={styles.label}>
            Company Name
          </label>
          <input
            id="enquiry-company"
            type="text"
            placeholder="Company or organization (optional)"
            className={styles.input}
            {...register("companyName")}
          />
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="enquiry-category" className={styles.label}>
            Solution Category <span className={styles.required}>*</span>
          </label>
          <select
            id="enquiry-category"
            className={styles.select}
            {...register("category", { required: true })}
          >
            <option value="software">Software &amp; Digital Solutions</option>
            <option value="hardware">Hardware &amp; Engineering Solutions</option>
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="enquiry-solution" className={styles.label}>
            Interested Solution <span className={styles.required}>*</span>
          </label>
          <select
            id="enquiry-solution"
            className={cn(styles.select, errors.solutionSlug && styles.inputError)}
            {...register("solutionSlug", { required: "Please select a solution." })}
          >
            {availableSolutions.map((sol) => (
              <option key={sol.id} value={sol.slug}>
                {sol.name}
              </option>
            ))}
          </select>
          {errors.solutionSlug && (
            <span className={styles.errorText}>{errors.solutionSlug.message}</span>
          )}
        </div>
      </div>

      {!compact && (
        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="enquiry-budget" className={styles.label}>
              Estimated Budget (Optional)
            </label>
            <select id="enquiry-budget" className={styles.select} {...register("budget")}>
              <option value="">Prefer to discuss</option>
              <option value="Under $5,000">Under $5,000</option>
              <option value="$5,000 - $15,000">$5,000 – $15,000</option>
              <option value="$15,000 - $50,000">$15,000 – $50,000</option>
              <option value="$50,000+">$50,000+</option>
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor="enquiry-timeline" className={styles.label}>
              Preferred Timeline (Optional)
            </label>
            <select id="enquiry-timeline" className={styles.select} {...register("timeline")}>
              <option value="">Flexible / To be discussed</option>
              <option value="Immediate (within 2 weeks)">Immediate (within 2 weeks)</option>
              <option value="1-2 months">1–2 months</option>
              <option value="3-6 months">3–6 months</option>
              <option value="Planning phase">Planning &amp; feasibility phase</option>
            </select>
          </div>
        </div>
      )}

      <div className={styles.field}>
        <label htmlFor="enquiry-requirements" className={styles.label}>
          Project Requirements <span className={styles.required}>*</span>
        </label>
        <textarea
          id="enquiry-requirements"
          placeholder="Describe your functional requirements, product concept, or technical goals."
          className={cn(styles.textarea, errors.requirements && styles.inputError)}
          {...register("requirements", {
            required: "Please describe your project requirements.",
            minLength: { value: 10, message: "Enter at least 10 characters." },
          })}
        />
        {errors.requirements && (
          <span className={styles.errorText}>{errors.requirements.message}</span>
        )}
      </div>

      {!compact && (
        <div className={styles.field}>
          <label htmlFor="enquiry-additional" className={styles.label}>
            Additional Message (Optional)
          </label>
          <textarea
            id="enquiry-additional"
            placeholder="Any reference documents, target platforms, or hardware enclosure notes."
            style={{ minHeight: 88 }}
            className={styles.textarea}
            {...register("additionalMessage")}
          />
        </div>
      )}

      {submitState.status === "success" && (
        <div role="status" className={styles.alertSuccess}>
          <SuccessIcon size={17} className={styles.alertIcon} />
          <span>{submitState.message}</span>
        </div>
      )}

      {submitState.status === "pendingIntegration" && (
        <div role="status" className={styles.alertPending}>
          <WarningIcon size={17} className={styles.alertIcon} />
          <span>
            <strong>Delivery Integration Pending:</strong> {submitState.message}
          </span>
        </div>
      )}

      {submitState.status === "error" && (
        <div role="alert" className={styles.alertError}>
          <ErrorIcon size={17} className={styles.alertIcon} />
          <span>{submitState.message}</span>
        </div>
      )}

      <div className={styles.submitRow}>
        <Button
          type="submit"
          disabled={submitState.status === "loading"}
          size="lg"
          className={styles.submitButton}
        >
          {submitState.status === "loading" && <SpinnerIcon size={16} />}
          <span>
            {submitState.status === "loading" ? "Sending..." : submitLabel}
          </span>
          {submitState.status !== "loading" &&
            (submitLabel.toLowerCase().includes("send") ? (
              <SendIcon size={15} className={styles.submitBtnArrow} />
            ) : (
              <ArrowUpRightIcon size={16} className={styles.submitBtnArrow} />
            ))}
        </Button>

        {supportingMessage && (
          <div className={styles.noteGroup}>
            <MessageSquareIcon size={16} className={styles.noteIcon} />
            <span className={styles.noteText}>{supportingMessage}</span>
          </div>
        )}
      </div>
    </form>
  );
}
