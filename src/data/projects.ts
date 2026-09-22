import {
  FaBirthdayCake,
  FaBriefcase,
  FaCode,
  FaGamepad,
  FaGraduationCap,
  FaGithub,
  FaHospital,
  FaHotel,
  FaHeart,
  FaLayerGroup,
  FaMoneyBillWave,
  FaRobot,
  FaShoppingCart,
  FaTicketAlt,
  FaUtensils,
  FaWpforms
} from "react-icons/fa";
import type { IconType } from "react-icons";

export type ProjectCategory =
  | "All"
  | "Full Stack"
  | "AI"
  | "Dashboard"
  | "E-Commerce"
  | "Other";

export type ProjectStatus = "Live" | "Repository only" | "Archived";

export interface Project {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  thumbnail: string;
  images: string[];
  category: Exclude<ProjectCategory, "All">;
  technologies: string[];
  features: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  year: string;
  status: ProjectStatus;
  problem: string;
  solution: string;
  challenges: string[];
  repositoryName: string;
  icon: IconType;
}

export const projects: Project[] = [
  {
    id: "greenova",
    slug: "greenova",
    title: "Greenova",
    shortDescription: "A luxury hotel booking platform with live availability, payments, guest accounts and a full admin back office.",
    description: "A production-ready hotel website and room booking management system for a luxury retreat and spa. Combines a marketing site with live room availability, online payments, guest accounts and a complete admin back office.",
    thumbnail: "/images/projects/greenova.png",
    images: ["/images/projects/greenova.png"],
    category: "Full Stack",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "MongoDB", "Mongoose", "NextAuth", "Razorpay", "Cloudinary"],
    features: [
      "Live room availability and booking flow",
      "Razorpay payments with a mock gateway fallback",
      "Guest accounts with Google and email sign-in",
      "Admin back office for rooms, bookings and reviews"
    ],
    liveUrl: "https://greenova-nu.vercel.app",
    githubUrl: "https://github.com/coderbit96/Greenova",
    featured: true,
    year: "2026",
    status: "Live",
    problem: "Independent hotels often run bookings through phone calls and spreadsheets, leaving availability unclear and payments manual.",
    solution: "A single platform that pairs the public marketing site with real-time availability, online payment and an admin back office, so reservations and room management stay in one system.",
    challenges: [],
    repositoryName: "Greenova",
    icon: FaHotel
  },
  {
    id: "healthcare",
    slug: "healthcare",
    title: "Health Care Pvt. Ltd.",
    shortDescription: "A hospital management system with a public site and role-based clinical workspaces for eight staff roles.",
    description: "A single-hospital healthcare website and role-based hospital operations system. Pairs a public marketing site with secure clinical workspaces for administrators, doctors, nurses, receptionists, HR, lab technicians, pharmacists and patients.",
    thumbnail: "/images/projects/healthcare.png",
    images: ["/images/projects/healthcare.png"],
    category: "Full Stack",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "MongoDB", "Mongoose", "Firebase Auth", "Framer Motion", "GSAP", "Docker"],
    features: [
      "Role-based access control across eight staff roles",
      "Server-verified sessions using HTTP-only cookies",
      "Appointments, diagnostics and billing workflows",
      "Public site with specialist consultations and emergency care info"
    ],
    liveUrl: "https://health-care-mu-sooty.vercel.app",
    githubUrl: "https://github.com/coderbit96/HealthCare",
    featured: true,
    year: "2026",
    status: "Live",
    problem: "Hospital staff work in very different roles, and a single shared dashboard either exposes too much or forces every team into a workflow that does not fit their job.",
    solution: "Permissions are declared per role and enforced on the server for every request, so each role gets a workspace scoped to its own duties while the browser never decides what a user may access.",
    challenges: [],
    repositoryName: "HealthCare",
    icon: FaHospital
  },
  {
    id: "showtime",
    slug: "showtime",
    title: "ShowTime",
    shortDescription: "A Next.js ticket-booking platform with MongoDB, Firebase authentication, and Razorpay payments.",
    description: "A Next.js ticket-booking platform with MongoDB, Firebase authentication, and Razorpay payments.",
    thumbnail: "/images/projects/showtime.png",
    images: ["/images/projects/showtime.png"],
    category: "Full Stack",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "MongoDB", "Mongoose", "Firebase Auth", "Razorpay", "Cloudinary", "Zustand", "Framer Motion", "GSAP"],
    features: ["Cinema-style browsing interface", "Responsive viewing experience", "Public source code and live deployment"],
    liveUrl: "https://show-time-gold.vercel.app",
    githubUrl: "https://github.com/coderbit96/ShowTime",
    featured: true,
    year: "2026",
    status: "Live",
    problem: "",
    solution: "",
    challenges: [],
    repositoryName: "ShowTime",
    icon: FaTicketAlt
  },
  {
    id: "student-management-system",
    slug: "student-management-system",
    title: "Student Management System",
    shortDescription: "A Next.js student-management dashboard backed by MongoDB, with Firebase authentication and Razorpay payments.",
    description: "A Next.js student-management dashboard backed by MongoDB, with Firebase authentication and Razorpay payments.",
    thumbnail: "/images/projects/student-management-system.png",
    images: ["/images/projects/student-management-system.png"],
    category: "Dashboard",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "MongoDB", "Mongoose", "Firebase Auth", "Razorpay", "React Hook Form", "Zod", "Recharts"],
    features: [],
    liveUrl: "https://student-management-system-rouge-three.vercel.app",
    githubUrl: "https://github.com/coderbit96/Student-Management-System",
    featured: true,
    year: "2026",
    status: "Live",
    problem: "",
    solution: "",
    challenges: [],
    repositoryName: "Student-Management-System",
    icon: FaLayerGroup
  },
  {
    id: "turf-booking-demo",
    slug: "turf-booking-demo",
    title: "Turf Booking Demo",
    shortDescription: "A responsive turf-booking website for exploring and reserving sports slots.",
    description: "A responsive turf-booking interface built with HTML, CSS, and JavaScript.",
    thumbnail: "",
    images: [],
    category: "Other",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    features: [],
    liveUrl: "https://turf-booking-demo-beta.vercel.app",
    githubUrl: "https://github.com/coderbit96/Turf-Booking-Demo",
    featured: false,
    year: "2026",
    status: "Live",
    problem: "",
    solution: "",
    challenges: [],
    repositoryName: "Turf-Booking-Demo",
    icon: FaLayerGroup
  },
  {
    id: "ecommerce",
    slug: "ecommerce",
    title: "Ecommerce",
    shortDescription: "A Next.js and React storefront with TypeScript and Tailwind CSS for product browsing and shopping.",
    description: "A Next.js and React storefront with TypeScript and Tailwind CSS for product browsing and shopping.",
    thumbnail: "/images/projects/ecommerce.png",
    images: ["/images/projects/ecommerce.png"],
    category: "E-Commerce",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    features: [],
    liveUrl: "https://ecommerce-psi-blush.vercel.app",
    githubUrl: "https://github.com/coderbit96/Ecommerce",
    featured: true,
    year: "2026",
    status: "Live",
    problem: "",
    solution: "",
    challenges: [],
    repositoryName: "Ecommerce",
    icon: FaShoppingCart
  },
  {
    id: "dynamic-portfolio",
    slug: "dynamic-portfolio",
    title: "Personal Portfolio",
    shortDescription: "A motion-led personal site for showcasing work, skills, and contact details.",
    description: "A Next.js and React portfolio with TypeScript, Tailwind CSS, GSAP and Framer Motion animations, and Three.js backgrounds.",
    thumbnail: "",
    images: [],
    category: "Other",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "GSAP", "Three.js", "Vanta.js", "Lenis"],
    features: ["Motion-led sections", "Reusable portfolio sections", "Frontend-only contact flow"],
    liveUrl: "https://dynamic-portfolio-liard.vercel.app",
    githubUrl: "https://github.com/coderbit96/Dynamic-Portfolio",
    featured: true,
    year: "2026",
    status: "Live",
    problem: "",
    solution: "",
    challenges: [],
    repositoryName: "Dynamic-Portfolio",
    icon: FaCode
  },
  {
    id: "rasoigo",
    slug: "rasoigo",
    title: "RasoiGo",
    shortDescription: "A Next.js and React food-discovery interface styled with Tailwind CSS.",
    description: "A Next.js and React food-discovery interface styled with Tailwind CSS.",
    thumbnail: "/images/projects/rasoigo.png",
    images: ["/images/projects/rasoigo.png"],
    category: "E-Commerce",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    features: [],
    liveUrl: "https://foodistar-lake.vercel.app",
    githubUrl: "https://github.com/coderbit96/RASOIGO",
    featured: true,
    year: "2026",
    status: "Live",
    problem: "",
    solution: "",
    challenges: [],
    repositoryName: "RASOIGO",
    icon: FaUtensils
  },
  {
    id: "employee-management",
    slug: "employee-management",
    title: "Employee Management System",
    shortDescription: "A Next.js and React dashboard styled with Tailwind CSS for employee records and workplace tasks.",
    description: "A Next.js and React dashboard styled with Tailwind CSS for employee records and workplace tasks.",
    thumbnail: "/images/projects/employee-management-system.png",
    images: ["/images/projects/employee-management-system.png"],
    category: "Dashboard",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    features: [],
    liveUrl: "https://employee-management-system-advanced.vercel.app",
    githubUrl: "https://github.com/coderbit96/Employee-Management",
    featured: true,
    year: "2026",
    status: "Live",
    problem: "",
    solution: "",
    challenges: [],
    repositoryName: "Employee-Management",
    icon: FaLayerGroup
  },
  {
    id: "global-currency-converter",
    slug: "global-currency-converter",
    title: "Global Currency Converter",
    shortDescription: "Convert currencies with live rates, offline fallback data, and recent history.",
    description: "A frontend-only currency converter with searchable currency selectors, rate details, cached fallback data, and accessible conversion controls.",
    thumbnail: "/images/projects/global-currency-converter.png",
    images: ["/images/projects/global-currency-converter.png"],
    category: "Full Stack",
    technologies: ["React", "Vite", "JavaScript", "CSS3", "Frankfurter API"],
    features: ["Live reference rates", "Offline cached fallback", "Recent conversion history"],
    liveUrl: "https://global-currency-converter-lake.vercel.app",
    githubUrl: "https://github.com/coderbit96/Global-Currency-Converter",
    featured: true,
    year: "2026",
    status: "Live",
    problem: "ShowTime presents a focused viewing interface for exploring a cinema-inspired web experience.",
    solution: "The project uses TypeScript to organise a responsive interface that can be reviewed through its public source and live deployment.",
    challenges: [],
    repositoryName: "Global-Currency-Converter",
    icon: FaMoneyBillWave
  },
  {
    id: "atmos",
    slug: "atmos",
    title: "ATMOS",
    shortDescription: "A Next.js weather dashboard with Tailwind CSS, animated interfaces, and Recharts visualizations.",
    description: "A Next.js weather dashboard with Tailwind CSS, animated interfaces, and Recharts visualizations.",
    thumbnail: "",
    images: [],
    category: "Other",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion", "Recharts", "Zod"],
    features: ["Student-focused management interface", "Responsive dashboard experience", "Public source code and live deployment"],
    liveUrl: "https://atmos-smoky.vercel.app",
    githubUrl: "https://github.com/coderbit96/ATMOS",
    featured: false,
    year: "2026",
    status: "Live",
    problem: "Student Management System explores a clearer way to present student-management workflows in a web interface.",
    solution: "Joydip implemented the project in TypeScript with a responsive dashboard-style experience available to review online.",
    challenges: [],
    repositoryName: "ATMOS",
    icon: FaCode
  },
  {
    id: "tour-expenses",
    slug: "tour-expenses",
    title: "Tour Expenses",
    shortDescription: "A Next.js travel-expense tracker using Firebase, Tailwind CSS, and Recharts.",
    description: "A Next.js travel-expense tracker using Firebase, Tailwind CSS, and Recharts.",
    thumbnail: "",
    images: [],
    category: "Dashboard",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Firebase", "shadcn/ui", "React Hook Form", "Zod", "Recharts"],
    features: ["E-commerce user interface", "Responsive marketplace experience", "Public source code and live deployment"],
    liveUrl: "https://tour-expenses.vercel.app",
    githubUrl: "https://github.com/coderbit96/Tour-Expenses",
    featured: false,
    year: "2026",
    status: "Live",
    problem: "Ecommerce explores an approachable online-shopping interface with a clear visual path through the experience.",
    solution: "The TypeScript implementation is published with a live deployment so the interface and source can be reviewed directly.",
    challenges: [],
    repositoryName: "Tour-Expenses",
    icon: FaMoneyBillWave
  },
  {
    id: "arcade-games",
    slug: "arcade-games",
    title: "Arcade Games",
    shortDescription: "Browser-based arcade games built with Next.js, Zustand, and Framer Motion.",
    description: "Browser-based arcade games built with Next.js, Zustand, and Framer Motion.",
    thumbnail: "",
    images: [],
    category: "Other",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand", "Framer Motion"],
    features: ["Food-focused browsing interface", "Responsive web experience", "Public source code and live deployment"],
    liveUrl: "https://arcade-games-topaz.vercel.app",
    githubUrl: "https://github.com/coderbit96/Arcade-Games",
    featured: false,
    year: "2026",
    status: "Live",
    problem: "RasoiGo explores a food-focused digital experience that makes menu-style content easier to browse.",
    solution: "Joydip built the TypeScript project as a responsive web experience with publicly available source and deployment links.",
    challenges: [],
    repositoryName: "Arcade-Games",
    icon: FaGamepad
  },
  {
    id: "durga",
    slug: "durga",
    title: "Durga",
    shortDescription: "A Next.js Durga Puja discovery and route-planning app with MongoDB and drag-and-drop stops.",
    description: "A Next.js Durga Puja discovery and route-planning app with MongoDB and drag-and-drop stops.",
    thumbnail: "",
    images: [],
    category: "Other",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "MongoDB", "Mongoose", "Zustand", "dnd-kit", "Zod"],
    features: ["Employee-focused management interface", "Responsive dashboard experience", "Public source code and live deployment"],
    liveUrl: "https://durga-eight.vercel.app",
    githubUrl: "https://github.com/coderbit96/Durga",
    featured: false,
    year: "2026",
    status: "Live",
    problem: "Employee Management System explores a clearer web interface for employee-management workflows.",
    solution: "The TypeScript project is delivered as a responsive dashboard-style experience with source and a public deployment for review.",
    challenges: [],
    repositoryName: "Durga",
    icon: FaHeart
  },
  {
    id: "ishani-riceceremony",
    slug: "ishani-riceceremony",
    title: "Rice Ceremony Invitation",
    shortDescription: "A personalised Bengali invitation with guest content, gallery, motion, and music.",
    description: "A data-driven Bengali invitation experience with guest personalization, motion, image galleries, and optional music.",
    thumbnail: "",
    images: [],
    category: "Other",
    technologies: ["React", "Vite", "JavaScript", "Tailwind CSS", "Framer Motion", "Swiper"],
    features: ["Guest personalization", "Motion", "Image galleries", "Optional music"],
    liveUrl: "https://ishani-annaprashan-ceremony.vercel.app",
    githubUrl: "https://github.com/coderbit96/Ishani_RiceCeremony",
    featured: false,
    year: "2026",
    status: "Live",
    problem: "Currency conversion can be difficult when people need current reference rates, searchable currencies, and a useful fallback when connectivity is limited.",
    solution: "Joydip built a React currency converter that combines Frankfurter API reference rates with searchable selectors, cached fallback data, and recent conversion history.",
    challenges: [],
    repositoryName: "Ishani_RiceCeremony",
    icon: FaHeart
  },
  {
    id: "birthday-wish-website",
    slug: "birthday-wish-website",
    title: "Wishly Birthday Creator",
    shortDescription: "Create and share animated birthday wishes with private message storage.",
    description: "A personal birthday-wish creator with animated pages, shareable links, and private wish storage through Vercel Blob.",
    thumbnail: "",
    images: [],
    category: "Other",
    technologies: ["React", "Vite", "JavaScript", "CSS3", "Vercel Blob"],
    features: ["Animated pages", "Shareable links", "Private wish storage through Vercel Blob"],
    liveUrl: "https://birthday-wish-website-pi.vercel.app",
    githubUrl: "https://github.com/coderbit96/Birthday-Wish-Website",
    featured: false,
    year: "2026",
    status: "Live",
    problem: "",
    solution: "",
    challenges: [],
    repositoryName: "Birthday-Wish-Website",
    icon: FaBirthdayCake
  },
  {
    id: "caira-automade",
    slug: "caira-automade",
    title: "Caira Automade",
    shortDescription: "An AI workspace for chat, code and image generation, and project summaries.",
    description: "A React and Express AI command workspace powered by Gemini for chat, project summaries, code generation, image generation, and enhancement.",
    thumbnail: "",
    images: [],
    category: "AI",
    technologies: ["React", "Vite", "JavaScript", "Node.js", "Express.js", "Gemini API", "Multer"],
    features: ["Chat", "Project summaries", "Code generation", "Image generation", "Enhancement"],
    liveUrl: "https://caira-automade.vercel.app",
    githubUrl: "https://github.com/coderbit96/caira-automade",
    featured: true,
    year: "2026",
    status: "Live",
    problem: "",
    solution: "",
    challenges: [],
    repositoryName: "caira-automade",
    icon: FaRobot
  },
  {
    id: "career-pilot",
    slug: "career-pilot",
    title: "Career Pilot",
    shortDescription: "An AI career platform for guided career-development workflows.",
    description: "An AI-focused career platform structured as a frontend and backend monorepo for guided career development workflows.",
    thumbnail: "",
    images: [],
    category: "AI",
    technologies: ["React", "Vite", "JavaScript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Mongoose", "Firebase Auth", "OpenAI API", "Cloudinary", "Framer Motion"],
    features: [],
    liveUrl: "",
    githubUrl: "https://github.com/coderbit96/Career-Pilot",
    featured: false,
    year: "2026",
    status: "Repository only",
    problem: "",
    solution: "",
    challenges: [],
    repositoryName: "Career-Pilot",
    icon: FaBriefcase
  },
  {
    id: "company-lead-form",
    slug: "company-lead-form",
    title: "Company Lead Form",
    shortDescription: "A conversion-focused business landing page with lead capture, pricing, and FAQs.",
    description: "A responsive business landing page with lead capture, pricing, benefits, FAQs, and conversion-focused CTAs.",
    thumbnail: "",
    images: [],
    category: "Other",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    features: ["Lead capture", "Pricing", "Benefits", "FAQs", "Conversion-focused CTAs"],
    liveUrl: "https://company-lead-form.vercel.app",
    githubUrl: "https://github.com/coderbit96/Company-Lead-Form",
    featured: false,
    year: "2026",
    status: "Live",
    problem: "",
    solution: "",
    challenges: [],
    repositoryName: "Company-Lead-Form",
    icon: FaWpforms
  },
  {
    id: "education-site",
    slug: "education-site",
    title: "Education Website",
    shortDescription: "An education website concept with simple navigation and a clear content structure.",
    description: "A structured education website concept with clear navigation, content hierarchy, and trustworthy visual tone.",
    thumbnail: "",
    images: [],
    category: "Other",
    technologies: ["HTML5", "CSS3", "JavaScript", "Font Awesome"],
    features: ["Clear navigation", "Content hierarchy"],
    liveUrl: "https://education-site-azure.vercel.app",
    githubUrl: "https://github.com/coderbit96/Education-site",
    featured: false,
    year: "2026",
    status: "Live",
    problem: "",
    solution: "",
    challenges: [],
    repositoryName: "Education-site",
    icon: FaGraduationCap
  },
  {
    id: "classic-portfolio",
    slug: "classic-portfolio",
    title: "Classic Portfolio",
    shortDescription: "A lightweight personal website for skills, work, and contact details.",
    description: "A lightweight personal portfolio built with core web technologies to present skills, work, and contact information.",
    thumbnail: "",
    images: [],
    category: "Other",
    technologies: ["HTML5", "CSS3", "JavaScript", "Font Awesome"],
    features: ["Skills presentation", "Work presentation", "Contact information"],
    liveUrl: "https://portfolio-one-plum-34.vercel.app",
    githubUrl: "https://github.com/coderbit96/Portfolio",
    featured: false,
    year: "2026",
    status: "Live",
    problem: "",
    solution: "",
    challenges: [],
    repositoryName: "Portfolio",
    icon: FaCode
  },
  {
    id: "game1",
    slug: "game1",
    title: "Rock Paper Scissors",
    shortDescription: "A quick browser game with instant results and score tracking.",
    description: "A compact interactive rock-paper-scissors game with visual choices, instant results, and score-based gameplay.",
    thumbnail: "",
    images: [],
    category: "Other",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    features: ["Visual choices", "Instant results", "Score-based gameplay"],
    liveUrl: "https://game1-rosy-chi.vercel.app",
    githubUrl: "https://github.com/coderbit96/Game1",
    featured: false,
    year: "2026",
    status: "Live",
    problem: "",
    solution: "",
    challenges: [],
    repositoryName: "Game1",
    icon: FaGamepad
  }
];

// Fallback snapshot used for the first paint (and if the live GitHub fetch
// fails). Projects.tsx replaces this with the live starred list from
// /api/github-stars once it loads, so starring/unstarring on GitHub is
// reflected here automatically without editing this file.
export const starredGithubRepositories = [
  { fullName: "coderbit96/ShowTime", repositoryName: "ShowTime", stars: 1 },
  { fullName: "coderbit96/Ecommerce", repositoryName: "Ecommerce", stars: 1 },
  { fullName: "coderbit96/Student-Management-System", repositoryName: "Student-Management-System", stars: 1 },
  { fullName: "coderbit96/Employee-Management", repositoryName: "Employee-Management", stars: 1 },
  { fullName: "coderbit96/RASOIGO", repositoryName: "RASOIGO", stars: 1 },
  { fullName: "coderbit96/Global-Currency-Converter", repositoryName: "Global-Currency-Converter", stars: 1 }
] as const;

export const starredProjects = starredGithubRepositories
  .map((repo) =>
    projects.find((project) => project.repositoryName.toLowerCase() === repo.repositoryName.toLowerCase())
  )
  .filter((project): project is Project => Boolean(project));

export interface LiveStarredRepo {
  name: string;
  fullName: string;
  description: string | null;
  homepage: string | null;
  githubUrl: string;
  language: string | null;
  stars: number;
}

/** Builds a fallback card for a starred repo that has no hand-authored entry above. */
function buildFallbackProject(repo: LiveStarredRepo): Project {
  return {
    id: repo.name.toLowerCase(),
    slug: repo.name.toLowerCase(),
    title: repo.name,
    shortDescription: repo.description ?? `A starred public repository from ${repo.fullName}.`,
    description: repo.description ?? `A starred public repository from ${repo.fullName}.`,
    thumbnail: "",
    images: [],
    category: "Other",
    technologies: repo.language ? [repo.language] : [],
    features: [],
    liveUrl: repo.homepage ?? "",
    githubUrl: repo.githubUrl,
    featured: false,
    year: String(new Date().getFullYear()),
    status: repo.homepage ? "Live" : "Repository only",
    problem: "",
    solution: "",
    challenges: [],
    repositoryName: repo.name,
    icon: FaGithub
  };
}

/** Merges live GitHub-starred repos with hand-authored project data, keeping GitHub as the source of truth for which repos appear. */
export function mergeStarredProjects(liveRepos: LiveStarredRepo[]): Project[] {
  const visibleRepos = liveRepos.filter(
    (repo) => repo.name.toLowerCase() !== "coderbit96"
  );
  const mergedProjects = visibleRepos.map((repo) => {
    const knownProject = projects.find(
      (project) => project.repositoryName.toLowerCase() === repo.name.toLowerCase()
    );

    return knownProject ?? buildFallbackProject(repo);
  });

  const currencyConverter = projects.find(
    (project) => project.repositoryName === "Global-Currency-Converter"
  );
  const hasCurrencyConverter = mergedProjects.some(
    (project) => project.repositoryName === "Global-Currency-Converter"
  );

  return currencyConverter && !hasCurrencyConverter
    ? [...mergedProjects, currencyConverter]
    : mergedProjects;
}
