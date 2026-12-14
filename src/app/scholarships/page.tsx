import type { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Scholarship & Educational Opportunities Guidance in Chittoor",
  description:
    "Receive guidance on relevant scholarships, educational opportunities, eligibility requirements, and application readiness with Lakshmi Prasad K S in Chittoor.",
  path: "/scholarships",
  keywords: [
    "Scholarship Guidance Chittoor",
    "Student Scholarships Andhra Pradesh",
    "Educational Opportunities Guidance",
  ],
});

export default function ScholarshipsPage() {
  return (
    <ServiceDetailTemplate
      path="/scholarships"
      breadcrumbTitle="Scholarships & Opportunities"
      eyebrow="Financial & Academic Awareness"
      heroTitle="Scholarship and Educational Opportunities"
      heroDescription="Stay informed about relevant merit, means-based, institutional, and public scholarship opportunities along with eligibility requirements and application timelines."
      serviceJsonLdName="Scholarship and Educational Opportunities Guidance"
      serviceJsonLdDescription="Guidance on scholarship awareness, eligibility criteria, documentation readiness, and educational opportunities for students in Chittoor and Andhra Pradesh."
      overviewEyebrow="Expanding Access to Education"
      overviewTitle="Empowering Deserving Students With Timely Awareness"
      overviewParagraphs={[
        "Many capable students miss valuable scholarship and fellowship opportunities simply because they learn about eligibility norms or application deadlines too late.",
        "Through Pick My Career, Lakshmi Prasad K S helps students and parents understand categories of scholarships, typical documentation requirements, and how academic milestones connect with financial support programmes.",
      ]}
      benefitsTitle="How Scholarship Guidance Helps"
      benefits={[
        "Understand merit-based, means-based, and talent scholarship categories",
        "Check eligibility criteria across school, intermediate, and college stages",
        "Stay prepared with required academic and verification documentation",
        "Discover educational support programmes and skill fellowships",
      ]}
      focusEyebrow="Opportunity Categories"
      focusTitle="Key Scholarship & Educational Support Areas"
      focusDescription="Common scholarship categories discussed during career and higher-education guidance."
      focusCards={[
        {
          title: "Merit-Based Academic Scholarships",
          description:
            "Support schemes rewarding strong board, university, or national entrance performance.",
          iconName: "Award",
        },
        {
          title: "Means & Need-Based Support",
          description:
            "Awareness of central, state, and charitable educational assistance for deserving households.",
          iconName: "HeartHandshake",
        },
        {
          title: "Talent & Olympiad Fellowships",
          description:
            "Recognition and scholarships linked to science, mathematics, and national talent initiatives.",
          iconName: "Trophy",
        },
        {
          title: "Institutional Fee Waivers",
          description:
            "Understanding university merit waivers and academic progression incentives during admissions.",
          iconName: "School",
        },
        {
          title: "STEM & Research Encouragement",
          description:
            "Opportunities supporting pure science, engineering, and higher-research aspirants.",
          iconName: "Atom",
        },
        {
          title: "Application Readiness & Updates",
          description:
            "Staying organized with timelines, renewals, and accurate official portal submissions.",
          iconName: "BellRing",
        },
      ]}
      faqsTitle="Questions About Scholarship Guidance"
      faqs={[
        {
          question: "Does Pick My Career award or guarantee scholarships?",
          answer:
            "No. We provide awareness and guidance regarding eligibility and application processes. All scholarships are awarded solely by their respective government bodies, trusts, or institutions.",
        },
        {
          question: "Who can enquire about scholarship guidance?",
          answer:
            "School students, Intermediate students, undergraduate/postgraduate students, and parents seeking awareness of relevant educational support schemes can enquire.",
        },
        {
          question: "How do I receive scholarship alerts and guidance?",
          answer:
            "Send an enquiry via WhatsApp using the form below or follow @lakshmiprasadcc (Instagram) and @lakshmiprasadCC (YouTube) for regular educational updates.",
        },
      ]}
      defaultEnquiryService="Scholarship Guidance"
      whatsappContext="Scholarship and Educational Opportunities Guidance"
      relatedLinks={[
        { label: "College & Course Selection", href: "/college-course-guidance" },
        { label: "Competitive Exam Guidance", href: "/competitive-exam-guidance" },
      ]}
    />
  );
}
