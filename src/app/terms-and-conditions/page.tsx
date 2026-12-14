import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { SITE_CONFIG } from "@/data/site";
import { createPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Terms and Conditions",
  description:
    "Draft Terms and Conditions for Pick My Career career counselling, psychometric assessments, motivational speaking, and workshop enquiries.",
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Terms and Conditions", path: "/terms-and-conditions" },
        ])}
      />

      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms and Conditions" },
        ]}
        eyebrow="Legal Information"
        title="Terms and Conditions"
        description="Terms governing website use, WhatsApp enquiries, and the scope of Pick My Career guidance services."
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
              These Terms and Conditions are draft service-specific terms
              awaiting final review and approval by {SITE_CONFIG.consultantName} ({SITE_CONFIG.brandName}) prior to public launch.
            </p>
          </div>

          <div className="space-y-8 text-sm leading-relaxed text-muted sm:text-base">
            <div>
              <h2 className="font-heading text-xl font-bold text-navy">
                1. Scope of Guidance Services
              </h2>
              <p className="mt-2.5">
                {SITE_CONFIG.brandName}, led by {SITE_CONFIG.consultantName} (
                {SITE_CONFIG.qualifications}), provides educational and career
                guidance, psychometric assessment facilitation, course and
                college awareness, motivational speaking, and workshops.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy">
                2. No Guarantee of Outcomes
              </h2>
              <p className="mt-2.5">
                Career counselling, psychometric assessments, and educational
                guidance are advisory and supportive tools designed to help
                individuals make informed decisions. They do not guarantee
                academic admissions, scholarships, examination results,
                employment, or specific career outcomes. Final decisions and
                efforts remain the responsibility of the learner and/or parent.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy">
                3. Consultation &amp; Workshop Enquiries
              </h2>
              <p className="mt-2.5">
                Submitting a form on this website prepares a WhatsApp enquiry
                addressed to {SITE_CONFIG.phoneDisplay}. Sending an enquiry does
                not automatically confirm an appointment, workshop date, or
                consultation booking until mutually confirmed directly with{" "}
                {SITE_CONFIG.brandName}.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy">
                4. Credentials &amp; Independent Practice
              </h2>
              <p className="mt-2.5">
                Certificates displayed on this website represent verified
                professional certifications and continuous learning programs
                completed by {SITE_CONFIG.consultantName}. Completion of courses
                on third-party or public learning portals does not imply official
                government endorsement of {SITE_CONFIG.brandName}.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy">
                5. Intellectual Property &amp; Authentic Media
              </h2>
              <p className="mt-2.5">
                Website text, design structure, promotional assets, and
                certificate previews belong to their respective owners and may
                not be reproduced or redistributed without permission.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy">
                6. Contact
              </h2>
              <p className="mt-2.5">
                For clarifications regarding these terms, please reach out to{" "}
                {SITE_CONFIG.consultantName} ({SITE_CONFIG.location}) at{" "}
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
