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
    shortDescription: "A luxury hotel booking platform with live availability, payments, guest accounts, and a full admin back office.",
    description: "Greenova is a production-ready hotel website and room-booking management system for a luxury retreat and spa. It combines a marketing site with live room availability, online payments, guest accounts, and an admin back office.",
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
    solution: "A single platform pairs the public marketing site with real-time availability, online payments, and an admin back office, keeping reservations and room management in one system.",
    challenges: [],
    repositoryName: "Greenova",
    icon: FaHotel
  },
  {
    id: "healthcare",
    slug: "healthcare",
    title: "Health Care Pvt. Ltd.",
    shortDescription: "A hospital management system with a public site and role-based clinical workspaces for eight user roles.",
    description: "This healthcare website and hospital operations system serves a single hospital. It pairs a public marketing site with secure workspaces for administrators, doctors, nurses, receptionists, HR, lab technicians, pharmacists, and patients.",
    thumbnail: "/images/projects/healthcare.png",
    images: ["/images/projects/healthcare.png"],
    category: "Full Stack",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "MongoDB", "Mongoose", "Firebase Auth", "Framer Motion", "GSAP", "Docker"],
    features: [
      "Role-based access control across eight user roles",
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
    description: "ShowTime is a Next.js ticket-booking platform built with MongoDB, Firebase Authentication, and Razorpay payments.",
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
    description: "The Student Management System is a Next.js dashboard backed by MongoDB, with Firebase Authentication and Razorpay payments.",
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
    description: "This responsive turf-booking interface is built with HTML, CSS, and JavaScript.",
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
    description: "This e-commerce storefront uses Next.js, React, TypeScript, and Tailwind CSS to support product browsing and shopping.",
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
    description: "This portfolio uses Next.js and React with TypeScript and Tailwind CSS. GSAP and Framer Motion power its animations, while Three.js provides its backgrounds.",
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
    shortDescription: "A food-discovery interface built with Next.js and React and styled with Tailwind CSS.",
    description: "RasoiGo is a food-discovery interface built with Next.js and React, styled with Tailwind CSS.",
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
    description: "This Next.js and React dashboard uses Tailwind CSS to organize employee records and workplace tasks.",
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
    description: "This frontend-only currency converter includes searchable currency selectors, rate details, cached fallback data, and accessible conversion controls.",
    thumbnail: "/images/projects/global-currency-converter.png",
    images: ["/images/projects/global-currency-converter.png"],
    category: "Other",
    technologies: ["React", "Vite", "JavaScript", "CSS3", "Frankfurter API"],
    features: ["Live reference rates", "Offline cached fallback", "Recent conversion history"],
    liveUrl: "https://global-currency-converter-lake.vercel.app",
    githubUrl: "https://github.com/coderbit96/Global-Currency-Converter",
    featured: true,
    year: "2026",
    status: "Live",
    problem: "People converting currencies need current reference rates, an easy way to select currencies, and useful results when they are offline.",
    solution: "The interface supplements live reference rates with cached fallback data and a recent-history view, so useful conversion details remain available when connectivity drops.",
    challenges: [],
    repositoryName: "Global-Currency-Converter",
    icon: FaMoneyBillWave
  },
  {
    id: "atmos",
    slug: "atmos",
    title: "ATMOS",
    shortDescription: "A Next.js weather dashboard with Tailwind CSS, animated interfaces, and Recharts visualizations.",
    description: "ATMOS is a Next.js weather dashboard with Tailwind CSS, animated interfaces, and Recharts visualizations.",
    thumbnail: "",
    images: [],
    category: "Other",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion", "Recharts", "Zod"],
    features: ["Weather conditions presented in a dashboard", "Animated, responsive interface", "Weather data visualizations with Recharts"],
    liveUrl: "https://atmos-smoky.vercel.app",
    githubUrl: "https://github.com/coderbit96/ATMOS",
    featured: false,
    year: "2026",
    status: "Live",
    problem: "People checking the weather need a clear view of current conditions and trends.",
    solution: "ATMOS brings current weather information and charted trends together in a responsive dashboard.",
    challenges: [],
    repositoryName: "ATMOS",
    icon: FaCode
  },
  {
    id: "tour-expenses",
    slug: "tour-expenses",
    title: "Tour Expenses",
    shortDescription: "A Next.js travel-expense tracker using Firebase, Tailwind CSS, and Recharts.",
    description: "Tour Expenses is a Next.js travel-expense tracker built with Firebase, Tailwind CSS, and Recharts.",
    thumbnail: "",
    images: [],
    category: "Dashboard",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Firebase", "shadcn/ui", "React Hook Form", "Zod", "Recharts"],
    features: ["Record and review trip expenses", "Visualize spending with Recharts", "Firebase-backed data in a responsive interface"],
    liveUrl: "https://tour-expenses.vercel.app",
    githubUrl: "https://github.com/coderbit96/Tour-Expenses",
    featured: false,
    year: "2026",
    status: "Live",
    problem: "Travelers may find it difficult to track how much they have spent and where their money went.",
    solution: "Travelers can review expense entries alongside spending visualizations in an interface backed by Firebase.",
    challenges: [],
    repositoryName: "Tour-Expenses",
    icon: FaMoneyBillWave
  },
  {
    id: "arcade-games",
    slug: "arcade-games",
    title: "Arcade Games",
    shortDescription: "Browser-based arcade games built with Next.js, Zustand, and Framer Motion.",
    description: "Arcade Games is a collection of browser-based games built with Next.js, Zustand, and Framer Motion.",
    thumbnail: "",
    images: [],
    category: "Other",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand", "Framer Motion"],
    features: ["Browser-based arcade games", "Game state managed with Zustand", "Animated interactions with Framer Motion"],
    liveUrl: "https://arcade-games-topaz.vercel.app",
    githubUrl: "https://github.com/coderbit96/Arcade-Games",
    featured: false,
    year: "2026",
    status: "Live",
    problem: "Players want quick access to small interactive games without installing an app.",
    solution: "The collection brings browser-based games together and uses Zustand for game state and Framer Motion for transitions.",
    challenges: [],
    repositoryName: "Arcade-Games",
    icon: FaGamepad
  },
  {
    id: "durga",
    slug: "durga",
    title: "Durga",
    shortDescription: "A Next.js Durga Puja discovery and route-planning app with MongoDB and drag-and-drop stops.",
    description: "Durga is a Next.js app for discovering Durga Puja pandals and planning routes, with MongoDB and drag-and-drop stops.",
    thumbnail: "",
    images: [],
    category: "Other",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "MongoDB", "Mongoose", "Zustand", "dnd-kit", "Zod"],
    features: ["Discover Durga Puja pandals", "Arrange route stops with drag and drop", "Responsive interface built with Next.js and MongoDB"],
    liveUrl: "https://durga-eight.vercel.app",
    githubUrl: "https://github.com/coderbit96/Durga",
    featured: false,
    year: "2026",
    status: "Live",
    problem: "Planning a Durga Puja outing can involve choosing multiple pandals and arranging the stops into a practical route.",
    solution: "Visitors can arrange route stops by dragging them into place, with pandal discovery and route planning in one app.",
    challenges: [],
    repositoryName: "Durga",
    icon: FaHeart
  },
  {
    id: "ishani-riceceremony",
    slug: "ishani-riceceremony",
    title: "Rice Ceremony Invitation",
    shortDescription: "A personalized Bengali invitation with guest content, a gallery, motion, and music.",
    description: "A data-driven Bengali invitation for sharing rice-ceremony details with guests.",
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
    problem: "Families need a personal, shareable invitation that brings ceremony details and photos together for their guests.",
    solution: "It pairs guest-specific content with image galleries, motion, and optional music.",
    challenges: [],
    repositoryName: "Ishani_RiceCeremony",
    icon: FaHeart
  },
  {
    id: "birthday-wish-website",
    slug: "birthday-wish-website",
    title: "Wishly Birthday Creator",
    shortDescription: "Create and share animated birthday wishes with private message storage.",
    description: "Wishly lets people create personal birthday wishes with animated pages, shareable links, and private storage through Vercel Blob.",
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
    shortDescription: "An AI workspace for chat, project summaries, code generation, and image generation.",
    description: "Caira Automade is a React and Express AI workspace powered by Gemini for chat, project summaries, code generation, image generation, and image enhancement.",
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
    description: "Career Pilot is an AI-focused career platform organized as a frontend-and-backend monorepo for guided career-development workflows.",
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
    description: "This responsive business landing page supports lead capture and includes pricing, benefits, FAQs, and conversion-focused calls to action.",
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
    description: "This education website concept features clear navigation, a well-structured content hierarchy, and a trustworthy visual style.",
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
    description: "This lightweight personal portfolio uses core web technologies to present skills, work, and contact information.",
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
    description: "Rock Paper Scissors is a compact browser game with visual choices, instant results, and score tracking.",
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
