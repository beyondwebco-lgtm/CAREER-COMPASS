import type { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "College & Course Selection Guidance in Chittoor",
  description:
    "Explore suitable colleges, academic programmes, professional courses, and higher education opportunities with objective guidance from Lakshmi Prasad K S in Chittoor.",
  path: "/college-course-guidance",
  keywords: [
    "College and Course Selection Guidance",
    "Course Counselling Chittoor",
    "Admissions Guidance Andhra Pradesh",
  ],
});

export default function CollegeCourseGuidancePage() {
  return (
    <ServiceDetailTemplate
      path="/college-course-guidance"
      breadcrumbTitle="College & Course Selection"
      eyebrow="Higher Education Planning"
      heroTitle="College & Course Selection Guidance"
      heroDescription="Evaluate academic programmes, degree specializations, curriculum depth, and suitable college options objectively to make confident higher-education choices."
      serviceJsonLdName="College and Course Selection Guidance"
      serviceJsonLdDescription="Objective course comparison, college evaluation criteria, and admissions readiness guidance for students and parents in Chittoor."
      overviewEyebrow="Informed Higher Education"
      overviewTitle="Looking Beyond Marketing Hype to Find the Right Academic Fit"
      overviewParagraphs={[
        "With countless private, state, central, and autonomous institutions offering similar-sounding degree names, comparing courses and colleges objectively can feel overwhelming for families.",
        "Pick My Career helps students and parents evaluate curriculum relevance, accreditation, specialization fit, eligibility norms, and long-term career scope—without any biased institutional sales push.",
      ]}
      benefitsTitle="What Our College Guidance Covers"
      benefits={[
        "Unbiased comparison of degree curricula and specializations",
        "Frameworks for evaluating accreditation, faculty, labs, and learning environment",
        "Understanding state, national, and direct admission counselling processes",
        "Structured academic shortlisting aligned with budget and location preferences",
      ]}
      focusEyebrow="Decision Criteria"
      focusTitle="How We Help You Evaluate Courses & Colleges"
      focusDescription="Key pillars reviewed during one-on-one college and course counselling."
      focusCards={[
        {
          title: "Curriculum & Specialization Fit",
          description:
            "Comparing core vs. emerging specializations to ensure the syllabus matches your interests and strengths.",
          iconName: "BookOpenCheck",
        },
        {
          title: "Accreditation & Academic Quality",
          description:
            "Understanding university recognition, regulatory approvals, and academic credibility indicators.",
          iconName: "ClipboardCheck",
        },
        {
          title: "Admissions Process Readiness",
          description:
            "Clarity on web counselling rounds, merit cutoffs, document checklists, and application timelines.",
          iconName: "FileCheck2",
        },
        {
          title: "Higher Studies & Career Scope",
          description:
            "Evaluating how a bachelor's degree prepares you for industry roles, postgraduate study, or competitive exams.",
          iconName: "GraduationCap",
        },
        {
          title: "Skill & Campus Ecosystem",
          description:
            "Assessing opportunities for projects, internships, peer learning, and mentorship on campus.",
          iconName: "Sparkles",
        },
        {
          title: "Family & Practical Alignment",
          description:
            "Factoring in location, fee transparency, and scholarship compatibility calmly with parents.",
          iconName: "Users",
        },
      ]}
      faqsTitle="Questions About College & Course Selection"
      faqs={[
        {
          question: "Do you guarantee admission into specific colleges?",
          answer:
            "No. Pick My Career provides independent educational guidance and admissions process awareness. Admissions depend strictly on official merit criteria, entrance scores, and institutional policies.",
        },
        {
          question: "Can you help compare two different degree courses I am considering?",
          answer:
            "Yes. Comparing course structures, required strengths, and realistic post-degree pathways is a core part of our counselling sessions.",
        },
        {
          question: "Should we attend counselling before or after board results?",
          answer:
            "Attending early helps you prepare a shortlist and understand entrance/application deadlines in advance; follow-up discussions after results help finalize choices calmly.",
        },
      ]}
      defaultEnquiryService="College & Course Selection"
      whatsappContext="College & Course Selection Guidance"
      relatedLinks={[
        { label: "Scholarship Guidance", href: "/scholarships" },
        { label: "Guidance After Intermediate", href: "/career-guidance-after-intermediate" },
      ]}
    />
  );
}
