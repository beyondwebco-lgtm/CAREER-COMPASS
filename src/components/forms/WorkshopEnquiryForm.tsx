"use client";

import React, { useState } from "react";
import { AlertCircle, ExternalLink, Info, MessageCircle } from "lucide-react";
import { WORKSHOP_SESSION_TYPES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import {
  buildWhatsAppUrl,
  formatWorkshopWhatsAppMessage,
  isValidIndianMobile,
  normalizeIndianMobile,
} from "@/lib/whatsapp";

export function WorkshopEnquiryForm({
  defaultSessionType = WORKSHOP_SESSION_TYPES[0],
}: {
  defaultSessionType?: string;
}) {
  const [institutionName, setInstitutionName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [sessionType, setSessionType] = useState(defaultSessionType);
  const [preferredDate, setPreferredDate] = useState("");
  const [location, setLocation] = useState("");
  const [additionalRequirements, setAdditionalRequirements] = useState("");
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  function validate(): boolean {
    const nextErrors: Record<string, string> = {};
    const cleanPhone = normalizeIndianMobile(phoneNumber);

    if (institutionName.trim().length < 2) {
      nextErrors.institutionName = "Please enter the institution or organization name.";
    }
    if (contactPerson.trim().length < 2) {
      nextErrors.contactPerson = "Please enter the contact person's name.";
    }
    if (!isValidIndianMobile(cleanPhone)) {
      nextErrors.phoneNumber =
        "Please enter a valid 10-digit Indian mobile number (starting with 6–9).";
    }
    if (location.trim().length < 2) {
      nextErrors.location = "Please enter the city, town, or venue location.";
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

    const cleanPhone = normalizeIndianMobile(phoneNumber);
    const message = formatWorkshopWhatsAppMessage({
      institutionName,
      contactPerson,
      phoneNumber: cleanPhone,
      sessionType,
      preferredDate,
      location,
      additionalRequirements,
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
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-navy/5 sm:p-8"
    >
      <div className="mb-6 border-b border-slate-100 pb-4">
        <h3 className="font-heading text-xl font-bold text-navy sm:text-2xl">
          Session &amp; Workshop Invitation Form
        </h3>
        <p className="mt-1 text-sm text-muted">
          Invite {SITE_CONFIG.consultantName} for a motivational talk, career
          awareness session, or educator workshop.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="workshop-institution"
            className="block text-sm font-semibold text-navy"
          >
            Institution Name <span className="text-red-600">*</span>
          </label>
          <input
            id="workshop-institution"
            type="text"
            required
            value={institutionName}
            onChange={(e) => setInstitutionName(e.target.value)}
            placeholder="School, College, or Organization"
            aria-invalid={Boolean(errors.institutionName)}
            className={inputBase}
          />
          {errors.institutionName && (
            <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.institutionName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="workshop-contact"
            className="block text-sm font-semibold text-navy"
          >
            Contact Person <span className="text-red-600">*</span>
          </label>
          <input
            id="workshop-contact"
            type="text"
            required
            value={contactPerson}
            onChange={(e) => setContactPerson(e.target.value)}
            placeholder="Principal / Coordinator Name"
            aria-invalid={Boolean(errors.contactPerson)}
            className={inputBase}
          />
          {errors.contactPerson && (
            <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.contactPerson}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="workshop-phone"
            className="block text-sm font-semibold text-navy"
          >
            Phone Number (10-digit) <span className="text-red-600">*</span>
          </label>
          <div className="relative mt-1.5 flex">
            <span className="inline-flex items-center rounded-l-xl border border-r-0 border-slate-300 bg-surface px-3 text-sm font-semibold text-navy">
              +91
            </span>
            <input
              id="workshop-phone"
              type="tel"
              inputMode="numeric"
              required
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="98851 30286"
              aria-invalid={Boolean(errors.phoneNumber)}
              className="w-full rounded-r-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/15"
            />
          </div>
          {errors.phoneNumber && (
            <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.phoneNumber}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="workshop-session-type"
            className="block text-sm font-semibold text-navy"
          >
            Session Type <span className="text-red-600">*</span>
          </label>
          <select
            id="workshop-session-type"
            value={sessionType}
            onChange={(e) => setSessionType(e.target.value)}
            className={inputBase}
          >
            {WORKSHOP_SESSION_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="workshop-date"
            className="block text-sm font-semibold text-navy"
          >
            Preferred Date{" "}
            <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="workshop-date"
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className={inputBase}
          />
        </div>

        <div>
          <label
            htmlFor="workshop-location"
            className="block text-sm font-semibold text-navy"
          >
            Location <span className="text-red-600">*</span>
          </label>
          <input
            id="workshop-location"
            type="text"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g., Chittoor, Andhra Pradesh"
            aria-invalid={Boolean(errors.location)}
            className={inputBase}
          />
          {errors.location && (
            <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.location}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="workshop-requirements"
          className="block text-sm font-semibold text-navy"
        >
          Additional Requirements{" "}
          <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea
          id="workshop-requirements"
          rows={3}
          value={additionalRequirements}
          onChange={(e) => setAdditionalRequirements(e.target.value)}
          placeholder="Expected audience size, student grade levels, or specific focus areas..."
          className={inputBase}
        />
      </div>

      <div className="mt-5">
        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-surface/70 p-3.5 text-xs leading-relaxed text-ink">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-royal focus:ring-royal"
          />
          <span>
            I consent to send this workshop invitation enquiry to{" "}
            {SITE_CONFIG.brandName} via WhatsApp (+91 98851 30286).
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
          Send Invitation via WhatsApp
        </button>
        <p className="text-xs text-muted">
          Opens WhatsApp with your invitation details ready to send.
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
                Action Required: Send Your Invitation in WhatsApp
              </p>
              <p className="text-xs leading-relaxed text-muted">
                Please press <strong>Send</strong> inside WhatsApp to deliver your
                workshop invitation to {SITE_CONFIG.phoneDisplay}.
              </p>
              <a
                href={preparedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-royal underline-offset-2 hover:underline"
              >
                <span>Open WhatsApp Invitation Message</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
