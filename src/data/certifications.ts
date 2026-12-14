export interface CertificationItem {
  id: string;
  title: string;
  institution: string;
  platformOrProgram?: string;
  date?: string;
  duration?: string;
  trainer?: string;
  description: string;
  topics?: string[];
  imageSrc: string;
  imageWidth: number;
  imageHeight: number;
  pdfSrc?: string;
  note?: string;
  isGovernmentPortalCourse?: boolean;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "certified-career-consultant",
    title: "Certified Career Consultant",
    institution: "Pick My Career / LMES Academy",
    platformOrProgram: "Career Consultant Certification Program",
    description:
      "Successfully completed the Career Consultant Certification Program, supporting professional consultation and informed student career choices.",
    imageSrc: "/images/certificates/certified-career-consultant.webp",
    imageWidth: 1600,
    imageHeight: 1237,
    pdfSrc: "/documents/certificates/certified-career-consultant-lakshmi-prasad-ks.pdf",
  },
  {
    id: "certified-career-guidance-trainer",
    title: "Certified Career Guidance Trainer",
    institution: "IMPACT International",
    platformOrProgram: "Career Guidance Certification Program",
    date: "October 2025",
    description:
      "Successfully completed the Career Guidance Certification Program, equipping trainers to empower students and enable informed futures.",
    imageSrc: "/images/certificates/impact-certified-career-guidance-trainer.webp",
    imageWidth: 1024,
    imageHeight: 720,
  },
  {
    id: "heart-in-governance",
    title: "Heart in Governance",
    institution: "Institute of Secretariat Training and Management",
    platformOrProgram: "iGOT Karmayogi",
    date: "17 July 2025",
    description:
      "Completed the Heart in Governance learning module on the iGOT Karmayogi continuous learning platform.",
    imageSrc: "/images/certificates/heart-in-governance.webp",
    imageWidth: 1600,
    imageHeight: 880,
    pdfSrc: "/documents/certificates/heart-in-governance-igot-karmayogi.pdf",
    isGovernmentPortalCourse: true,
  },
  {
    id: "mission-life",
    title: "Orientation Module on Mission LiFE",
    institution: "Ministry of Environment, Forest and Climate Change",
    platformOrProgram: "iGOT Karmayogi",
    date: "18 July 2025",
    description:
      "Completed the Orientation Module on Mission LiFE (Lifestyle for Environment) via the iGOT Karmayogi platform.",
    imageSrc: "/images/certificates/orientation-module-mission-life.webp",
    imageWidth: 1600,
    imageHeight: 880,
    pdfSrc: "/documents/certificates/orientation-module-mission-life-igot-karmayogi.pdf",
    isGovernmentPortalCourse: true,
  },
  {
    id: "gnana-prakash-course",
    title: "Gnana Prakash Course",
    institution: "Samagra Shiksha, Andhra Pradesh",
    platformOrProgram:
      "Foundational Literacy and Numeracy for Grade 1 and 2 Teachers · Supporting Andhra's Learning Transformation (SALT)",
    date: "4–9 June 2026",
    duration: "48 hours",
    description:
      "Completed the 6-day, 48-hour in-person training on Foundational Literacy and Numeracy (FLN) under the Supporting Andhra's Learning Transformation (SALT) operations in Chittoor district.",
    imageSrc: "/images/certificates/gnana-prakash-fln-course.webp",
    imageWidth: 1024,
    imageHeight: 724,
    isGovernmentPortalCourse: true,
  },
  {
    id: "teachers-training-workshop",
    title: "Teachers Training Workshop",
    institution: "3-Days Teachers Training Workshop",
    trainer: "National Trainer Devendra S N",
    date: "19–21 June 2026",
    duration: "3 hours",
    description:
      "Participated in the 3-Days Teachers Training Workshop focused on effective pedagogy, classroom engagement, and educator presentation skills.",
    topics: [
      "Effective teaching strategies",
      "Teaching methodologies",
      "Teaching-learning process",
      "Presentation skills",
      "Student engagement",
    ],
    imageSrc: "/images/certificates/teachers-training-workshop.webp",
    imageWidth: 1024,
    imageHeight: 682,
  },
];
