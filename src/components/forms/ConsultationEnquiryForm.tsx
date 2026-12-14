"use client";

import React, { useState } from "react";
import { MessageCircle, ExternalLink, AlertCircle, Info } from "lucide-react";
import { CONSULTATION_SERVICE_OPTIONS } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import {
  buildWhatsAppUrl,
  formatConsultationWhatsAppMessage,
  isValidIndianMobile,
  isValidOptionalEmail,
  normalizeIndianMobile,
  type ConsultationEnquiryPayload,
} from "@/lib/whatsapp";

interface ConsultationEnquiryFormProps {
  defaultService?: string;
  compact?: boolean;
}

const AUDIENCE_ROLES: ConsultationEnquiryPayload["audienceRole"][] = [
  "Student",
  "Parent",
  "Professional",
  "Institution",
];

export function ConsultationEnquiryForm({
  defaultService = "Personalised Career Counselling",
  compact = false,
}: ConsultationEnquiryFormProps) {
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [audienceRole, setAudienceRole] =
    useState<ConsultationEnquiryPayload["audienceRole"]>("Student");
  const [currentEducation, setCurrentEducation] = useState("");
  const [requiredService, setRequiredService] = useState<string>(defaultService);
  const [additionalMessage, setAdditionalMessage] = useState("");
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  function validate(): boolean {
    const nextErrors: Record<string, string> = {};
    const normalizedMobile = normalizeIndianMobile(mobileNumber);

    if (fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!isValidIndianMobile(normalizedMobile)) {
      nextErrors.mobileNumber =
        "Please enter a valid 10-digit Indian mobile number (starting with 6–9).";
    }
    if (!isValidOptionalEmail(email)) {
      nextErrors.email = "Please enter a valid email address or leave this blank.";
    }
    if (currentEducation.trim().length < 2) {
      nextErrors.currentEducation =
        "Please mention your current class, degree, or profession.";
    }
    if (!requiredService) {
      nextErrors.requiredService = "Please select a service.";
    }
    if (!consent) {
      nextErrors.consent =
        "Please confirm consent to share these details via WhatsApp.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const cleanMobile = normalizeIndianMobile(mobileNumber);
    const message = formatConsultationWhatsAppMessage({
      fullName,
      mobileNumber: cleanMobile,
      email,
      audienceRole,
      currentEducationOrProfession: currentEducation,
      requiredService,
      additionalMessage,
    });
    const url = buildWhatsAppUrl(message);
    setPreparedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const inputBase =
    "mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/15";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-2xl border border-slate-200 bg-white shadow-lg shadow-navy/5 ${
        compact ? "p-6 sm:p-7" : "p-6 sm:p-9"
      }`}
    >
      <div className="mb-6 border-b border-slate-100 pb-4">
        <h3 className="font-heading text-xl font-bold text-navy sm:text-2xl">
          Consultation Enquiry Form
        </h3>
        <p className="mt-1 text-sm text-muted">
          Complete the details below to compose a pre-filled WhatsApp enquiry to{" "}
          <span className="font-semibold text-navy">
            {SITE_CONFIG.phoneDisplay}
          </span>
          .
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="consult-full-name"
            className="block text-sm font-semibold text-navy"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="consult-full-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g., Arjun Kumar"
            aria-invalid={Boolean(errors.fullName)}
            className={inputBase}
          />
          {errors.fullName && (
            <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="consult-mobile"
            className="block text-sm font-semibold text-navy"
          >
            Mobile Number (10-digit) <span className="text-red-600">*</span>
          </label>
          <div className="relative mt-1.5 flex">
            <span className="inline-flex items-center rounded-l-xl border border-r-0 border-slate-300 bg-surface px-3 text-sm font-semibold text-navy">
              +91
            </span>
            <input
              id="consult-mobile"
              type="tel"
              inputMode="numeric"
              required
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              placeholder="98851 30286"
              aria-invalid={Boolean(errors.mobileNumber)}
              className="w-full rounded-r-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/15"
            />
          </div>
          {errors.mobileNumber && (
            <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.mobileNumber}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="consult-email"
            className="block text-sm font-semibold text-navy"
          >
            Email Address <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="consult-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            aria-invalid={Boolean(errors.email)}
            className={inputBase}
          />
          {errors.email && (
            <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="consult-role"
            className="block text-sm font-semibold text-navy"
          >
            Enquiring As <span className="text-red-600">*</span>
          </label>
          <select
            id="consult-role"
            value={audienceRole}
            onChange={(e) =>
              setAudienceRole(
                e.target.value as ConsultationEnquiryPayload["audienceRole"]
              )
            }
            className={inputBase}
          >
            {AUDIENCE_ROLES.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="consult-education"
            className="block text-sm font-semibold text-navy"
          >
            Current Education or Profession{" "}
            <span className="text-red-600">*</span>
          </label>
          <input
            id="consult-education"
            type="text"
            required
            value={currentEducation}
            onChange={(e) => setCurrentEducation(e.target.value)}
            placeholder="e.g., Class 10, B.Tech, Working Professional"
            aria-invalid={Boolean(errors.currentEducation)}
            className={inputBase}
          />
          {errors.currentEducation && (
            <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.currentEducation}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="consult-service"
            className="block text-sm font-semibold text-navy"
          >
            Required Service <span className="text-red-600">*</span>
          </label>
          <select
            id="consult-service"
            value={requiredService}
            onChange={(e) => setRequiredService(e.target.value)}
            aria-invalid={Boolean(errors.requiredService)}
            className={inputBase}
          >
            {CONSULTATION_SERVICE_OPTIONS.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
          {errors.requiredService && (
            <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.requiredService}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="consult-message"
          className="block text-sm font-semibold text-navy"
        >
          Additional Message{" "}
          <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea
          id="consult-message"
          rows={3}
          value={additionalMessage}
          onChange={(e) => setAdditionalMessage(e.target.value)}
          placeholder="Share any questions, academic interests, or background details..."
          className={inputBase}
        />
      </div>

      <div className="mt-5">
        <label className="flex items-start gap-3 rounded-xl border border-slate-200 bg-surface/70 p-3.5 text-xs leading-relaxed text-ink cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-royal focus:ring-royal"
          />
          <span>
            I consent to share the information entered above with{" "}
            {SITE_CONFIG.brandName} through WhatsApp (+91 98851 30286) for
            consultation enquiry purposes.
          </span>
        </label>
        {errors.consent && (
          <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {errors.consent}
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#15803D] px-6 py-3 text-sm font-bold text-white shadow-md shadow-emerald-950/15 transition-all hover:-translate-y-0.5 hover:bg-[#166534] sm:w-auto"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          Send Enquiry via WhatsApp
        </button>
        <p className="text-xs text-muted">
          Opens WhatsApp with your formatted enquiry. No automated booking is
          completed until you send the message in WhatsApp.
        </p>
      </div>

      {preparedUrl && (
        <div
          role="status"
          className="mt-5 rounded-xl border border-royal/25 bg-surface p-4 text-sm text-navy"
        >
          <div className="flex items-start gap-3">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-royal"
              aria-hidden="true"
            />
            <div className="space-y-2">
              <p className="font-semibold">
                Action Required: Complete Your Enquiry in WhatsApp
              </p>
              <p className="text-xs leading-relaxed text-muted">
                Your enquiry has been formatted for WhatsApp, not yet sent
                automatically. Please tap <strong>Send</strong> inside the
                opened WhatsApp window to deliver your enquiry to{" "}
                {SITE_CONFIG.phoneDisplay}.
              </p>
              <a
                href={preparedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-royal underline-offset-2 hover:underline"
              >
                <span>Open WhatsApp with Formatted Enquiry</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
