export type GalleryCategory =
  | "Career Awareness"
  | "Motivational Programs"
  | "Educational Workshops"
  | "Certifications"
  | "Promotional Materials";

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
    id: "promo-teachers-day",
    title: "Teachers' Day Tribute Poster",
    category: "Promotional Materials",
    description:
      "Teachers' Day tribute poster featuring Lakshmi Prasad K S, Motivational Speaker and Pick My Career Consultant.",
    imageSrc: "/images/gallery/teachers-day-poster-lakshmi-prasad-ks.webp",
    width: 682,
    height: 1024,
    alt: "Happy Teachers Day promotional poster featuring Lakshmi Prasad K S",
  },
];
