import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { SITE_CONFIG } from "@/data/site";
import { createPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Draft Privacy Policy explaining how Pick My Career handles consultation enquiry details and WhatsApp communication.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
        eyebrow="Legal Information"
        title="Privacy Policy"
        description="How Pick My Career handles enquiry details and third-party communication channels."
      />

      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-start gap-3 rounded-2xl border border-gold/40 bg-amber-50/70 p-4 text-xs leading-relaxed text-navy sm:text-sm">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
              aria-hidden="true"
            />
            <p>
              <strong>Draft Notice (Pending Business-Owner Approval):</strong>{" "}
              This Privacy Policy is provided as service-specific draft copy for
              review and approval by {SITE_CONFIG.consultantName} ({SITE_CONFIG.brandName}) prior to public launch.
            </p>
          </div>

          <div className="space-y-8 text-sm leading-relaxed text-muted sm:text-base">
            <div>
              <h2 className="font-heading text-xl font-bold text-navy">
                1. Static Website &amp; Information Collection
              </h2>
              <p className="mt-2.5">
                The {SITE_CONFIG.brandName} website is a static informational
                website. It does not operate user accounts, login portals, or
                backend databases that automatically store your form submissions
                on a web server.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy">
                2. WhatsApp Enquiry Process
              </h2>
              <p className="mt-2.5">
                When you fill out the consultation enquiry form or institutional
                workshop invitation form, the details you enter (such as your
                full name, mobile number, optional email address, educational or
                professional stage, requested service, and message) are formatted
                locally in your browser into a WhatsApp message addressed to{" "}
                <strong className="text-navy">{SITE_CONFIG.phoneDisplay}</strong>.
              </p>
              <p className="mt-2.5">
                Nothing is transmitted until you explicitly provide consent on
                the form and choose to send the pre-filled message inside
                WhatsApp.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy">
                3. Third-Party Communication Services
              </h2>
              <p className="mt-2.5">
                Enquiries initiated through WhatsApp links or forms, as well as
                visits to external social media channels (Instagram{" "}
                <span className="font-medium text-navy">@lakshmiprasadcc</span>{" "}
                and YouTube{" "}
                <span className="font-medium text-navy">@lakshmiprasadCC</span>),
                are governed by the respective privacy policies and terms of
                those third-party platforms (WhatsApp LLC / Meta Platforms, Inc.,
                and Google LLC).
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy">
                4. Purpose &amp; Use of Shared Information
              </h2>
              <p className="mt-2.5">
                Information you choose to share directly with {SITE_CONFIG.brandName}{" "}
                via phone or WhatsApp is used solely to understand your career
                counselling, psychometric assessment, or workshop enquiry and to
                respond to your request.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy">
                5. Contact for Privacy Questions
              </h2>
              <p className="mt-2.5">
                For questions or requests regarding information you have shared
                with {SITE_CONFIG.brandName}, please contact{" "}
                {SITE_CONFIG.consultantName} in {SITE_CONFIG.location} at{" "}
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="font-semibold text-royal hover:underline"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
