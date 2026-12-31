"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { submitEnquiry } from "@/src/services/enquiryService";

const initialFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function EnquiryForm() {
  const router = useRouter();

  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  const isSubmitting = status === "submitting";

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    if (status !== "idle") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = "Please enter your name.";
    } else if (formData.name.trim().length > 100) {
      nextErrors.name = "Name cannot exceed 100 characters.";
    }

    if (!formData.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (
      formData.email.trim().length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!formData.subject.trim()) {
      nextErrors.subject = "Please enter a subject.";
    } else if (formData.subject.trim().length > 150) {
      nextErrors.subject = "Subject cannot exceed 150 characters.";
    }

    if (!formData.message.trim()) {
      nextErrors.message = "Please tell me a little about your enquiry.";
    } else if (formData.message.trim().length > 5000) {
      nextErrors.message = "Message cannot exceed 5000 characters.";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) {
      setStatus("error");
      setFeedback("Please check the highlighted fields.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      await submitEnquiry(formData);

      setFormData(initialFormData);
      setErrors({});
      setStatus("success");

      const result = await Swal.fire({
        icon: "success",
        title: "Message received!",
        text: "Thank you for reaching out. Your enquiry has been submitted successfully.",
        confirmButtonText: "Back to Home",
        confirmButtonColor: "#C66A35",
        background: "#F5EEE4",
        color: "#382820",
        iconColor: "#C66A35",
        allowOutsideClick: false,
        allowEscapeKey: false,
        customClass: {
          popup: "portfolio-swal-popup",
          title: "portfolio-swal-title",
          confirmButton: "portfolio-swal-button",
        },
      });

      if (result.isConfirmed) {
        router.push("/");
      }
    } catch (error) {
      setStatus("error");
      setFeedback(error.message || "Something went wrong. Please try again.");
    }
  };

  const fieldClass =
    "mt-2 w-full rounded-md border border-[var(--color-border-strong)] bg-white/60 px-4 py-3 text-sm text-[var(--color-foreground)] outline-none transition-colors placeholder:text-[var(--color-muted)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/15 disabled:cursor-not-allowed disabled:opacity-60";

  const labelClass = "text-sm font-bold text-[var(--color-foreground)]";

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Your name <span className="text-[var(--color-primary)]">*</span>
          </label>

          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={100}
            value={formData.name}
            onChange={handleChange}
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            placeholder="Enter your name"
            className={fieldClass}
          />

          {errors.name && (
            <p id="name-error" className="mt-2 text-xs text-red-700">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email address <span className="text-[var(--color-primary)]">*</span>
          </label>

          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            value={formData.email}
            onChange={handleChange}
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            placeholder="you@example.com"
            className={fieldClass}
          />

          {errors.email && (
            <p id="email-error" className="mt-2 text-xs text-red-700">
              {errors.email}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="subject" className={labelClass}>
            Subject <span className="text-[var(--color-primary)]">*</span>
          </label>

          <input
            id="subject"
            name="subject"
            type="text"
            maxLength={150}
            value={formData.subject}
            onChange={handleChange}
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "subject-error" : undefined}
            placeholder="What would you like to discuss?"
            className={fieldClass}
          />

          {errors.subject && (
            <p id="subject-error" className="mt-2 text-xs text-red-700">
              {errors.subject}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <label htmlFor="message" className={labelClass}>
              Your message{" "}
              <span className="text-[var(--color-primary)]">*</span>
            </label>

            <span className="text-xs text-[var(--color-muted)]">
              {formData.message.length}/5000
            </span>
          </div>

          <textarea
            id="message"
            name="message"
            rows={6}
            maxLength={5000}
            value={formData.message}
            onChange={handleChange}
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            placeholder="Tell me about your idea, project, or business challenge..."
            className={`${fieldClass} min-h-[160px] resize-y`}
          />

          {errors.message && (
            <p id="message-error" className="mt-2 text-xs text-red-700">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      {feedback && (
        <p
          className={`mt-6 text-sm leading-relaxed ${
            status === "success" ? "text-green-800" : "text-red-700"
          }`}
          role="alert"
        >
          {feedback}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="main-cta mt-5 inline-flex min-h-[52px] min-w-[190px] items-center justify-center gap-3 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Sending..." : "Send enquiry"}

        {!isSubmitting && <span aria-hidden="true">↗</span>}
      </button>

      <p className="mt-4 text-xs leading-relaxed text-[var(--color-muted)]">
        Fields marked with * are required.
      </p>
    </form>
  );
}
