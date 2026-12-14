import { SITE_CONFIG } from "@/data/site";

export interface ConsultationEnquiryPayload {
  fullName: string;
  mobileNumber: string;
  email?: string;
  audienceRole: "Student" | "Parent" | "Professional" | "Institution";
  currentEducationOrProfession: string;
  requiredService: string;
  additionalMessage?: string;
}

export interface WorkshopEnquiryPayload {
  institutionName: string;
  contactPerson: string;
  phoneNumber: string;
  sessionType: string;
  preferredDate?: string;
  location: string;
  additionalRequirements?: string;
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encoded}`;
}

export function buildQuickWhatsAppUrl(contextNote?: string): string {
  const text = contextNote
    ? `Hello ${SITE_CONFIG.brandName} (${SITE_CONFIG.consultantName}), I would like to enquire about: ${contextNote}.`
    : `Hello ${SITE_CONFIG.brandName} (${SITE_CONFIG.consultantName}), I would like to enquire about career guidance and counselling.`;
  return buildWhatsAppUrl(text);
}

export function formatConsultationWhatsAppMessage(
  data: ConsultationEnquiryPayload
): string {
  const lines = [
    `*${SITE_CONFIG.brandName} — Consultation Enquiry*`,
    "",
    `• *Full Name:* ${data.fullName.trim()}`,
    `• *Mobile Number:* +91 ${data.mobileNumber.trim()}`,
    data.email?.trim() ? `• *Email:* ${data.email.trim()}` : null,
    `• *Enquiring As:* ${data.audienceRole}`,
    `• *Current Education / Profession:* ${data.currentEducationOrProfession.trim()}`,
    `• *Required Service:* ${data.requiredService}`,
    data.additionalMessage?.trim()
      ? `• *Additional Message:* ${data.additionalMessage.trim()}`
      : null,
    "",
    `Sent via ${SITE_CONFIG.brandName} website enquiry form.`,
  ].filter(Boolean);

  return lines.join("\n");
}

export function formatWorkshopWhatsAppMessage(
  data: WorkshopEnquiryPayload
): string {
  const lines = [
    `*${SITE_CONFIG.brandName} — Session / Workshop Invitation*`,
    "",
    `• *Institution Name:* ${data.institutionName.trim()}`,
    `• *Contact Person:* ${data.contactPerson.trim()}`,
    `• *Phone Number:* +91 ${data.phoneNumber.trim()}`,
    `• *Session Type:* ${data.sessionType}`,
    data.preferredDate?.trim()
      ? `• *Preferred Date:* ${data.preferredDate.trim()}`
      : null,
    `• *Location:* ${data.location.trim()}`,
    data.additionalRequirements?.trim()
      ? `• *Additional Requirements:* ${data.additionalRequirements.trim()}`
      : null,
    "",
    `Sent via ${SITE_CONFIG.brandName} workshop invitation form.`,
  ].filter(Boolean);

  return lines.join("\n");
}

export function isValidIndianMobile(raw: string): boolean {
  const digits = raw.replace(/\D/g, "");
  return /^[6-9]\d{9}$/.test(digits);
}

export function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidOptionalEmail(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}
