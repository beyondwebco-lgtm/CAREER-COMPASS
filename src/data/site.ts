export interface SocialLink {
  platform: "Instagram" | "YouTube";
  handle: string;
  displayHandle: string;
  url: string;
  description: string;
  topics: string[];
}

export interface AudienceStage {
  id: string;
  title: string;
  description: string;
  iconName: "GraduationCap" | "Users" | "Briefcase" | "Building2";
  ctaLabel: string;
  servicePreselect: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  iconName: "MessageSquare" | "Compass" | "Map" | "Route" | "ArrowUpRight";
}

export interface BenefitItem {
  title: string;
  description: string;
  iconName:
    | "Award"
    | "Target"
    | "HeartHandshake"
    | "ClipboardCheck"
    | "Sparkles"
    | "BookOpenCheck";
}

export interface PathwayCard {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  iconName: "BookOpenCheck" | "GraduationCap";
  pathways: string[];
  ctaLabel: string;
}

export const SITE_CONFIG = {
  // Configurable primary & supporting brand identity pending final client confirmation.
  brandName: "Pick My Career",
  brandShortFirst: "Pick My",
  brandShortAccent: "Career",
  businessCategory: "Career Guidance & Counselling",
  supportingBrand: "Career Compass",
  consultantName: "Lakshmi Prasad K S",
  qualifications: "M.Sc. (Physics), B.Ed.",
  primaryDesignation:
    "Career Counsellor | Educator | Motivational Speaker | Certified Trainer",
  designations: [
    "Career Counsellor",
    "Educator",
    "Motivational Speaker",
    "Certified Trainer",
    "Certified Career Consultant",
    "Certified Career Guidance Trainer",
    "Pick My Career Consultant",
    "IMPACT Certified Trainer – 119 Batch",
  ],
  location: "Chittoor, Andhra Pradesh, India",
  phoneDisplay: "+91 98851 30286",
  phoneHref: "tel:+919885130286",
  whatsappDigits: "919885130286",
  whatsappDisplay: "+91 98851 30286",
  taglines: {
    primary: "Your Potential. Your Passion. Your Right Career.",
    secondary: "Pick My Career – Discover Yourself, Choose Your Future!",
    brandStatement: "Pick My Career – Discover Yourself, Choose Your Future!",
    supportingStatement: "Supported by Career Compass · Chittoor, AP",
  },
  // Set NEXT_PUBLIC_SITE_URL once the final custom domain is confirmed before launch.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://pickmycareer.in",
  hasConfirmedDomain: Boolean(process.env.NEXT_PUBLIC_SITE_URL),
  developerCredit: "Designed & Developed by Beyond Webco",
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: "Instagram",
    handle: "lakshmiprasadcc",
    displayHandle: "@lakshmiprasadcc",
    url: "https://www.instagram.com/lakshmiprasadcc/",
    description:
      "Short-form career insights, study motivation, subject selection tips, and educational awareness updates for students and parents.",
    topics: [
      "Career Awareness Reels",
      "Student Motivation",
      "Course & Stream Guidance",
    ],
  },
  {
    platform: "YouTube",
    handle: "lakshmiprasadCC",
    displayHandle: "@lakshmiprasadCC",
    url: "https://www.youtube.com/@lakshmiprasadCC",
    description:
      "In-depth career guidance discussions, science awareness talks, academic planning walkthroughs, and motivational sessions.",
    topics: [
      "Career Guidance Talks",
      "Motivational Sessions",
      "Educational Pathways",
    ],
  },
];

export const AUDIENCE_STAGES: AudienceStage[] = [
  {
    id: "students",
    title: "Students",
    description:
      "Discover your interests, strengths and suitable educational pathways to make informed academic and career decisions.",
    iconName: "GraduationCap",
    ctaLabel: "Book Student Guidance",
    servicePreselect: "Personalised Career Counselling",
  },
  {
    id: "parents",
    title: "Parents",
    description:
      "Understand your child's abilities and explore suitable educational and career opportunities with professional guidance.",
    iconName: "Users",
    ctaLabel: "Consult With Us",
    servicePreselect: "Parent Awareness Programme",
  },
  {
    id: "professionals",
    title: "Working Professionals",
    description:
      "Explore career development opportunities, identify transferable strengths and plan your next professional step.",
    iconName: "Briefcase",
    ctaLabel: "Plan Your Next Step",
    servicePreselect: "Personalised Career Counselling",
  },
  {
    id: "institutions",
    title: "Schools and Colleges",
    description:
      "Empower students through career awareness programs, motivational sessions and educational workshops.",
    iconName: "Building2",
    ctaLabel: "Invite for a Session",
    servicePreselect: "School or College Workshop",
  },
];

export const CAREER_PATHWAY_CARDS: PathwayCard[] = [
  {
    id: "after-10th",
    title: "After Class 10",
    subtitle: "Example academic, technical, and skill pathways after SSC / 10th",
    href: "/career-guidance-after-10th",
    iconName: "BookOpenCheck",
    pathways: [
      "Science",
      "Commerce",
      "Humanities",
      "Polytechnic and Diploma Courses",
      "Vocational Education",
      "Skill-Based Education",
    ],
    ctaLabel: "Explore Career Options",
  },
  {
    id: "after-12th",
    title: "After Intermediate / Class 12",
    subtitle: "Example undergraduate, degree, and professional fields after 10+2",
    href: "/career-guidance-after-intermediate",
    iconName: "GraduationCap",
    pathways: [
      "Engineering and Technology",
      "Medical and Allied Health Sciences",
      "Commerce and Management",
      "Arts and Humanities",
      "Pure Sciences",
      "Law",
      "Design and Creative Careers",
      "Professional Courses",
    ],
    ctaLabel: "Explore Career Options",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Understand Yourself",
    description:
      "Reflect on your academic background, curiosities, learning style, and personal aspirations.",
    iconName: "MessageSquare",
  },
  {
    number: "02",
    title: "Discover Your Potential",
    description:
      "Explore natural strengths, aptitude, personality, and interests through structured assessments.",
    iconName: "Compass",
  },
  {
    number: "03",
    title: "Explore Career Opportunities",
    description:
      "Compare suitable streams, courses, competitive exams, and emerging career avenues.",
    iconName: "Map",
  },
  {
    number: "04",
    title: "Receive Personalised Guidance",
    description:
      "Discuss options one-on-one with Lakshmi Prasad K S alongside supportive parent insights.",
    iconName: "Route",
  },
  {
    number: "05",
    title: "Build Your Career Roadmap",
    description:
      "Create a clear, step-by-step academic and skill plan to move forward with confidence.",
    iconName: "ArrowUpRight",
  },
];

export const WHY_CHOOSE_ITEMS: BenefitItem[] = [
  {
    title: "Certified Professional Guidance",
    description:
      "Structured counselling grounded in certified career consultancy and career guidance trainer credentials.",
    iconName: "Award",
  },
  {
    title: "Personalized Career Planning",
    description:
      "Guidance tailored to each individual's academic background, interests, aptitude, and long-term aspirations.",
    iconName: "Target",
  },
  {
    title: "Student-Centric Approach",
    description:
      "Empathetic one-on-one discussions that help learners feel heard, supported, and confident in their choices.",
    iconName: "HeartHandshake",
  },
  {
    title: "Assessment-Based Insights",
    description:
      "Objective psychometric perspectives combined with practical counselling to clarify strengths and interests.",
    iconName: "ClipboardCheck",
  },
  {
    title: "Educational and Motivational Support",
    description:
      "Balanced focus on academic awareness, goal clarity, positive mindset, and purposeful personal growth.",
    iconName: "Sparkles",
  },
  {
    title: "Continuous Professional Learning",
    description:
      "Ongoing training in pedagogy, learner engagement, and educational guidance to serve learners responsibly.",
    iconName: "BookOpenCheck",
  },
];

export const MISSION_VISION = {
  mission:
    "To empower every student with the right knowledge, confidence and direction to choose the right career.",
  vision:
    "To create a generation of confident, skilled and career-ready students who make informed decisions and build meaningful futures.",
  coreValues: [
    {
      name: "Integrity",
      summary: "Honest, transparent guidance focused on the learner's best interest.",
    },
    {
      name: "Professionalism",
      summary: "Structured, respectful consultation grounded in certified training.",
    },
    {
      name: "Empathy",
      summary: "Listening carefully to every student's and parent's unique perspective.",
    },
    {
      name: "Continuous Learning",
      summary: "Staying updated on evolving courses, careers, and teaching practices.",
    },
    {
      name: "Individual Potential",
      summary: "Recognizing that every learner brings distinct strengths and aspirations.",
    },
    {
      name: "Informed Decision-Making",
      summary: "Replacing guesswork and pressure with clarity and realistic planning.",
    },
  ],
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Certifications", href: "/certifications" },
  { label: "Workshops", href: "/workshops" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;
