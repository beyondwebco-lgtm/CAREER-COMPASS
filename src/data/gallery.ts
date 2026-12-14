export type GalleryCategory =
  | "Career Awareness"
  | "Motivational Programs"
  | "Educational Workshops"
  | "Certifications"
  | "Promotional Materials"
  | "Promotions";

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  description: string;
  imageSrc: string;
  width: number;
  height: number;
  alt: string;
}

export const ALL_GALLERY_CATEGORIES: GalleryCategory[] = [
  "Career Awareness",
  "Motivational Programs",
  "Educational Workshops",
  "Certifications",
  "Promotional Materials",
  "Promotions",
];

// Only authentic supplied assets are included. Categories with zero supplied photos
// are automatically hidden in the Gallery UI until real photographs are provided.
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "cert-pick-my-career",
    title: "Certified Career Consultant — Pick My Career / LMES Academy",
    category: "Certifications",
    description:
      "Career Consultant Certification Program credential awarded to Lakshmi Prasad K S.",
    imageSrc: "/images/certificates/certified-career-consultant.webp",
    width: 1600,
    height: 1237,
    alt: "Certified Career Consultant certificate from Pick My Career and LMES Academy for Lakshmi Prasad K S",
  },
  {
    id: "cert-impact",
    title: "Certified Career Guidance Trainer — IMPACT International",
    category: "Certifications",
    description:
      "Certificate of Appreciation awarded in October 2025 for completing the Career Guidance Certification Program.",
    imageSrc: "/images/certificates/impact-certified-career-guidance-trainer.webp",
    width: 1024,
    height: 720,
    alt: "IMPACT International Certified Career Guidance Trainer certificate for K S Lakshmi Prasad",
  },
  {
    id: "cert-heart-in-governance",
    title: "Heart in Governance — iGOT Karmayogi",
    category: "Certifications",
    description:
      "Certificate of Completion provided by the Institute of Secretariat Training and Management (17 July 2025).",
    imageSrc: "/images/certificates/heart-in-governance.webp",
    width: 1600,
    height: 880,
    alt: "iGOT Karmayogi Heart in Governance certificate for K S Lakshmi Prasad",
  },
  {
    id: "cert-mission-life",
    title: "Orientation Module on Mission LiFE — iGOT Karmayogi",
    category: "Certifications",
    description:
      "Certificate of Completion provided by the Ministry of Environment, Forest and Climate Change (18 July 2025).",
    imageSrc: "/images/certificates/orientation-module-mission-life.webp",
    width: 1600,
    height: 880,
    alt: "iGOT Karmayogi Orientation Module on Mission LiFE certificate for K S Lakshmi Prasad",
  },
  {
    id: "cert-gnana-prakash",
    title: "Gnana Prakash Course — Samagra Shiksha AP",
    category: "Certifications",
    description:
      "48-hour Foundational Literacy and Numeracy training under SALT operations in Chittoor district (4–9 June 2026).",
    imageSrc: "/images/certificates/gnana-prakash-fln-course.webp",
    width: 1024,
    height: 724,
    alt: "Gnana Prakash Course certificate of completion under Samagra Shiksha Andhra Pradesh",
  },
  {
    id: "cert-teachers-workshop",
    title: "3-Days Teachers Training Workshop",
    category: "Certifications",
    description:
      "Certificate of Participation in the workshop led by National Trainer Devendra S N (19–21 June 2026).",
    imageSrc: "/images/certificates/teachers-training-workshop.webp",
    width: 1024,
    height: 682,
    alt: "3-Days Teachers Training Workshop certificate of participation for K S Lakshmi Prasad",
  },
  {
    id: "promo-career-compass-poster",
    title: "Career Compass — Guiding Your Future Poster",
    category: "Promotional Materials",
    description:
      "Brand poster featuring Career Compass services: Psychometric Test, Expert Counseling, and Career Success.",
    imageSrc: "/images/gallery/career-compass-poster-guiding-your-future.webp",
    width: 682,
    height: 1024,
    alt: "Career Compass Guiding Your Future promotional poster featuring Lakshmi Prasad KS",
  },
  {
    id: "promo-services-poster",
    title: "Career Compass — Core Services Overview Poster",
    category: "Promotional Materials",
    description:
      "Promotional flyer highlighting M.Sc. (Physics), B.Ed. credentials, services, and Chittoor contact details.",
    imageSrc: "/images/gallery/career-compass-services-poster.webp",
    width: 682,
    height: 1024,
    alt: "Career Compass services promotional poster for Chittoor, Andhra Pradesh",
  },
  {
    id: "promo-brand-banner",
    title: "Career Compass — Brand Banner",
    category: "Promotional Materials",
    description:
      "Horizontal brand banner: Find Your Direction, Shape Your Future — Career Guidance, Motivation, Success.",
    imageSrc: "/images/gallery/career-compass-brand-banner.webp",
    width: 1024,
    height: 408,
    alt: "Career Compass horizontal brand banner with compass emblem and service highlights",
  },
  {
    id: "promo-impact-stage-recognition",
    title: "IMPACT International Stage Recognition",
    category: "Promotional Materials",
    description:
      "Lakshmi Prasad K S receiving recognition on stage at an IMPACT International programme.",
    imageSrc: "/images/gallery/impact-international-stage-recognition.webp",
    width: 1024,
    height: 576,
    alt: "Lakshmi Prasad K S receiving a memento on stage at IMPACT International",
  },
  {
    id: "promo-classroom-knr-school",
    title: "Interactive Classroom Session — K.N.R. High School",
    category: "Promotional Materials",
    description:
      "Engaging classroom teaching and student guidance session at K.N.R. English Medium High School.",
    imageSrc: "/images/gallery/classroom-session-knr-high-school.webp",
    width: 1024,
    height: 575,
    alt: "Lakshmi Prasad K S conducting an interactive classroom session with students",
  },
  {
    id: "promo-sri-lakshmi-school-address",
    title: "Student Session — Sri Lakshmi High School, Kurnool",
    category: "Promotional Materials",
    description:
      "Addressing students during a motivational and educational awareness session at Sri Lakshmi High School, Kurnool.",
    imageSrc: "/images/gallery/student-address-sri-lakshmi-high-school.webp",
    width: 576,
    height: 1024,
    alt: "Lakshmi Prasad K S speaking to students at Sri Lakshmi High School, Kurnool",
  },
  {
    id: "promo-sri-lakshmi-institutions-talk",
    title: "Motivational Talk — Sri Lakshmi Institutions",
    category: "Promotional Materials",
    description:
      "Inspiring students with goal clarity and confidence during a session at Sri Lakshmi Institutions, Kurnool.",
    imageSrc: "/images/gallery/motivational-session-sri-lakshmi-institutions.webp",
    width: 1024,
    height: 576,
    alt: "Lakshmi Prasad K S delivering a motivational session to Sri Lakshmi Institutions students",
  },
  {
    id: "promo-school-stage-recognition",
    title: "School Stage Felicitation & Student Interaction",
    category: "Promotional Materials",
    description:
      "Participating in a school stage felicitation ceremony alongside educators and students.",
    imageSrc: "/images/gallery/school-award-ceremony-stage.webp",
    width: 460,
    height: 1024,
    alt: "Lakshmi Prasad K S on stage with educators and students at a school felicitation ceremony",
  },
  {
    id: "promo-speaker-portrait",
    title: "Lakshmi Prasad K S — Speaker Portrait",
    category: "Promotional Materials",
    description:
      "Official speaker portrait of Lakshmi Prasad K S, Career Counsellor, Educator & Motivational Speaker.",
    imageSrc: "/images/gallery/lakshmi-prasad-speaker-portrait.webp",
    width: 1024,
    height: 834,
    alt: "Speaker portrait of Lakshmi Prasad K S holding a microphone",
  },
  {
    id: "promo-educators-conference-stage",
    title: "Trainers & Educators Conference Group",
    category: "Promotional Materials",
    description:
      "Fellow trainers and educators gathered on stage at a national training convention.",
    imageSrc: "/images/gallery/educators-group-conference-stage.webp",
    width: 1024,
    height: 768,
    alt: "Lakshmi Prasad K S with fellow trainers and educators on stage",
  },
  {
    id: "promo-cyber-medhai-2025",
    title: "Cyber MedhAI 2025 — Youth Empowerment Highlights",
    category: "Promotional Materials",
    description:
      "Moments and certificate presentation from the Cyber MedhAI 2025 Youth Empowerment programme.",
    imageSrc: "/images/gallery/cyber-medhai-2025-highlights.webp",
    width: 575,
    height: 1024,
    alt: "Collage of Cyber MedhAI 2025 Youth Empowerment workshop and certificate presentation",
  },
  {
    id: "promo-large-school-assembly",
    title: "Large School Assembly Session",
    category: "Promotional Materials",
    description:
      "Addressing a large gathering of school students during an interactive motivational and career awareness programme.",
    imageSrc: "/images/gallery/large-school-assembly-session.webp",
    width: 1024,
    height: 576,
    alt: "Lakshmi Prasad K S speaking to a large assembly of school students",
  },
  {
    id: "promo-conference-delegates",
    title: "Educators & Trainers Convention",
    category: "Promotional Materials",
    description:
      "Participating alongside fellow educators and certified trainers at a professional convention.",
    imageSrc: "/images/gallery/conference-delegates-session.webp",
    width: 1024,
    height: 460,
    alt: "Lakshmi Prasad K S seated with fellow trainers and delegates at a convention",
  },
  {
    id: "promotions-ap-police-exam-guidance",
    title: "Ap police department Exam guidance training",
    category: "Promotions",
    description: "Ap police department Exam guidance training",
    imageSrc:
      "/images/gallery/ap-police-department-exam-guidance-training.webp",
    width: 1024,
    height: 575,
    alt: "Ap police department Exam guidance training session led by Lakshmi Prasad K S",
  },
  {
    id: "promo-isro-sullurupeta-session",
    title: "Session taken by ISRO Sullurupeta, Nellore District",
    category: "Promotional Materials",
    description: "Session taken by ISRO Sullurupeta, Nellore District",
    imageSrc: "/images/gallery/isro-sullurupeta-session-1.webp",
    width: 1024,
    height: 702,
    alt: "Lakshmi Prasad K S conducting a session at ISRO Sullurupeta, Nellore District",
  },
  {
    id: "promo-isro-sullurupeta-felicitation-1",
    title: "Session taken by ISRO Sullurupeta, Nellore District",
    category: "Promotional Materials",
    description: "Session taken by ISRO Sullurupeta, Nellore District",
    imageSrc: "/images/gallery/isro-sullurupeta-felicitation-1.webp",
    width: 1024,
    height: 702,
    alt: "Felicitation during session taken by ISRO Sullurupeta, Nellore District",
  },
  {
    id: "promo-isro-sullurupeta-felicitation-2",
    title: "Session taken by ISRO Sullurupeta, Nellore District",
    category: "Promotional Materials",
    description: "Session taken by ISRO Sullurupeta, Nellore District",
    imageSrc: "/images/gallery/isro-sullurupeta-felicitation-2.webp",
    width: 1024,
    height: 702,
    alt: "Group appreciation during session taken by ISRO Sullurupeta, Nellore District",
  },
  {
    id: "promo-isro-sullurupeta-portrait",
    title: "Session taken by ISRO Sullurupeta, Nellore District",
    category: "Promotional Materials",
    description: "Session taken by ISRO Sullurupeta, Nellore District",
    imageSrc: "/images/gallery/isro-sullurupeta-trainer-portrait.webp",
    width: 576,
    height: 1024,
    alt: "Lakshmi Prasad K S portrait at ISRO Sullurupeta, Nellore District session",
  },
  {
    id: "promo-sree-padaram-sir",
    title: "Sree Padaram sir",
    category: "Promotional Materials",
    description: "Sree Padaram sir",
    imageSrc: "/images/gallery/sree-padaram-sir.webp",
    width: 1024,
    height: 576,
    alt: "Lakshmi Prasad K S seated with Sree Padaram sir and fellow educator",
  },
  {
    id: "promo-venu-bhagavan-sir",
    title: "Venu bhagavan sir",
    category: "Promotional Materials",
    description: "Venu bhagavan sir",
    imageSrc: "/images/gallery/venu-bhagavan-sir.webp",
    width: 768,
    height: 1024,
    alt: "Lakshmi Prasad K S with Venu Bhagavan sir holding Saint in a Suit book",
  },
  {
    id: "promo-best-student-motivational-trainer-award-2025",
    title:
      "Best Student motivational trainer award @2025 award taken at Hari hara kalabhavan hyderabad",
    category: "Promotional Materials",
    description:
      "Best Student motivational trainer award @2025 award taken at Hari hara kalabhavan hyderabad",
    imageSrc: "/images/gallery/best-student-motivational-trainer-award-2025.webp",
    width: 1024,
    height: 768,
    alt: "Lakshmi Prasad K S receiving the Best Student motivational trainer award at Hari Hara Kalabhavan Hyderabad",
  },
  {
    id: "promo-ashok-kumar-sir-mentor",
    title: "Pick my career, Ashok Kumar sir, my mentor",
    category: "Promotional Materials",
    description: "Pick my career, Ashok Kumar sir, my mentor",
    imageSrc: "/images/gallery/pick-my-career-ashok-kumar-sir-mentor.webp",
    width: 1024,
    height: 575,
    alt: "Lakshmi Prasad K S with Pick My Career mentor Ashok Kumar sir",
  },
  {
    id: "promo-impact-founder-gampa-nageswar-rao-2024",
    title: "Impact International Founder Sri Gampa Nageswar rao sir",
    category: "Promotional Materials",
    description: "With Best Career Counsellor at @2024",
    imageSrc: "/images/gallery/impact-founder-gampa-nageswar-rao-2024.webp",
    width: 768,
    height: 1024,
    alt: "Lakshmi Prasad K S with Impact International Founder Sri Gampa Nageswar Rao sir",
  },
  {
    id: "promo-venu-kalyan-sir",
    title: "Venu kalyan sir",
    category: "Promotional Materials",
    description: "Venu kalyan sir",
    imageSrc: "/images/gallery/venu-kalyan-sir.webp",
    width: 1024,
    height: 768,
    alt: "Lakshmi Prasad K S shaking hands with Venu Kalyan sir",
  },
  {
    id: "promo-sudheer-sandra-sir-k-thejana",
    title: "Career Counsellor Sree Sudheer Sandra sir with my kid K Thejana",
    category: "Promotional Materials",
    description:
      "Career Counsellor Sree Sudheer Sandra sir with my kid K Thejana",
    imageSrc:
      "/images/gallery/career-counsellor-sudheer-sandra-sir-k-thejana.webp",
    width: 768,
    height: 1024,
    alt: "Lakshmi Prasad K S with Career Counsellor Sree Sudheer Sandra sir and K Thejana",
  },
  {
    id: "promo-balalatha-madam",
    title: "Balalatha madam",
    category: "Promotional Materials",
    description: "Balalatha madam",
    imageSrc: "/images/gallery/balalatha-madam.webp",
    width: 1024,
    height: 768,
    alt: "Lakshmi Prasad K S with Balalatha madam",
  },
  {
    id: "promo-sessions-knr-school-kurnool",
    title: "Sessions at KNR school Kurnool",
    category: "Promotional Materials",
    description: "Sessions at KNR school Kurnool",
    imageSrc: "/images/gallery/sessions-at-knr-school-kurnool.webp",
    width: 1024,
    height: 575,
    alt: "Lakshmi Prasad K S conducting a session at KNR School in Kurnool",
  },
  {
    id: "promo-sree-lakshmi-institute-kurnool",
    title: "Sree Lakshmi Institute Kurnool",
    category: "Promotional Materials",
    description: "Sree Lakshmi Institute Kurnool",
    imageSrc: "/images/gallery/sree-lakshmi-institute-kurnool.webp",
    width: 576,
    height: 1024,
    alt: "Lakshmi Prasad K S speaking to students at Sree Lakshmi Institute in Kurnool",
  },
];
