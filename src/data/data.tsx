import {
  AcademicCapIcon,
  ArrowDownTrayIcon,
  BuildingOffice2Icon,
  ClockIcon,
  FlagIcon,
  MapIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";

import GithubIcon from "../components/Icon/GithubIcon";
import InstagramIcon from "../components/Icon/InstagramIcon";
import LinkedInIcon from "../components/Icon/LinkedInIcon";
import StackOverflowIcon from "../components/Icon/StackOverflowIcon";
import TwitterIcon from "../components/Icon/TwitterIcon";
import heroImage from "../images/header-background.png";
import portfolioImage1 from "../images/portfolio/portfolio-1.jpg";
import portfolioImage2 from "../images/portfolio/portfolio-2.jpg";
import portfolioImage3 from "../images/portfolio/portfolio-3.jpg";
import portfolioImage4 from "../images/portfolio/portfolio-4.jpg";
import portfolioImage5 from "../images/portfolio/portfolio-5.jpg";
import portfolioImage6 from "../images/portfolio/portfolio-6.jpg";
import portfolioImage7 from "../images/portfolio/portfolio-7.jpg";
import portfolioImage8 from "../images/portfolio/portfolio-8.jpg";
import portfolioImage9 from "../images/portfolio/portfolio-9.jpg";
import portfolioImage10 from "../images/portfolio/portfolio-10.jpg";
import profilepic from "../images/profilepic.jpg";
import testimonialImage from "../images/testimonial.webp";
import {
  About,
  ContactSection,
  ContactType,
  Hero,
  HomepageMeta,
  PortfolioItem,
  SkillGroup,
  Social,
  TestimonialSection,
  TimelineItem,
} from "./dataDef";

/**
 * Page meta data
 */
export const homePageMeta: HomepageMeta = {
  title: "Muhammad Jibran Babar · Senior Software Engineer",
  description:
    "Senior full-stack engineer with 4+ years building web & mobile apps, REST APIs, SaaS platforms, and cloud solutions. Node.js, NestJS, React, Next.js, and more.",
  ogImageUrl: "/og.png",
  twitterCardType: "summary_large_image",
  twitterSite: "@MJibranBabar",
  twitterCreator: "@MJibranBabar",
};

/**
 * Section definition
 */
export const SectionId = {
  Hero: "hero",
  About: "about",
  Contact: "contact",
  Portfolio: "portfolio",
  Resume: "resume",
  Skills: "skills",
  Testimonials: "testimonials",
} as const;

export type SectionId = (typeof SectionId)[keyof typeof SectionId];

/**
 * Hero section
 */
export const heroData: Hero = {
  imageSrc: heroImage,
  name: "Muhammad Jibran Babar",
  description: (
    <>
      <p className="prose-sm text-stone-200 sm:prose-base lg:prose-lg">
        Senior Software Engineer &amp; Full-Stack Developer with{" "}
        <strong className="text-stone-100">4+ years</strong> building web and
        mobile products, REST APIs, SaaS platforms, and cloud solutions—currently
        at <strong className="text-stone-100">Sharks Stack</strong>.
      </p>
      <p className="prose-sm text-stone-200 sm:prose-base lg:prose-lg">
        I work across{" "}
        <strong className="text-stone-100">Node.js / NestJS</strong>,{" "}
        <strong className="text-stone-100">React / Next.js</strong>, and mobile
        with <strong className="text-stone-100">React Native</strong>—plus
        payments, auth, and third-party integrations from API to production.
      </p>
    </>
  ),
  actions: [
    {
      href: "/assets/resume.pdf",
      text: "Resume",
      primary: true,
      Icon: ArrowDownTrayIcon,
    },
    {
      href: `#${SectionId.Contact}`,
      text: "Contact",
      primary: false,
    },
  ],
};

/**
 * About section
 */
export const aboutData: About = {
  profileImageSrc: profilepic,
  description: `Senior Software Engineer focused on pragmatic delivery across web, mobile, and backends. I build full-stack applications, REST APIs, microservices, and cloud-ready systems—collaborating with clients and engineering teams on architecture, reviews, and production support.`,
  aboutItems: [
    { label: "Location", text: "Lahore, Pakistan", Icon: MapIcon },
    { label: "Timezone", text: "PKT (UTC+5) · open to remote", Icon: ClockIcon },
    { label: "Nationality", text: "Pakistani", Icon: FlagIcon },
    {
      label: "Interests",
      text: "Motorcycles, Muay Thai, music",
      Icon: SparklesIcon,
    },
    {
      label: "Study",
      text: "BCS · University of South Asia",
      Icon: AcademicCapIcon,
    },
    {
      label: "Employment",
      text: "Sharks Stack",
      Icon: BuildingOffice2Icon,
    },
  ],
};

/**
 * Skills section — chips (no subjective skill bars)
 */
export const skills: SkillGroup[] = [
  {
    name: "Languages",
    skills: ["JavaScript", "TypeScript", "Python", "PHP"],
  },
  {
    name: "Backend",
    skills: [
      "Node.js",
      "NestJS",
      "Express.js",
      "Fastify",
      "Laravel",
      "Django",
      "FastAPI",
    ],
  },
  {
    name: "Frontend / Mobile",
    skills: ["React", "Next.js", "React Native", "Flutter"],
  },
  {
    name: "Cloud / DevOps",
    skills: [
      "AWS",
      "GCP",
      "Docker",
      "CI/CD",
      "Vercel",
      "Railway",
      "Render",
      "Microservices",
    ],
  },
  {
    name: "Databases",
    skills: [
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "MS SQL",
      "Firebase / Firestore",
    ],
  },
  {
    name: "APIs / Engineering",
    skills: [
      "REST APIs",
      "Google APIs",
      "Payment gateways",
      "Webhooks",
      "System design",
      "Git",
      "Agile",
    ],
  },
  {
    name: "AI / Tools",
    skills: [
      "AI agents",
      "AI automation",
      "Claude",
      "Cursor",
      "Postman",
      "Linux",
    ],
  },
];

/**
 * Portfolio section — full set (CV selected projects + additional client work)
 */
export const portfolioItems: PortfolioItem[] = [
  {
    title: "Blockcircle",
    description:
      "Crypto analytics platform for market analysis and trading insights—backend services and cloud deployment on AWS.",
    url: "https://blockcircle.com/",
    image: portfolioImage7,
    projectType: "website",
    tech: ["Node.js", "Express.js", "AWS"],
  },
  {
    title: "CC Connect / CC360",
    description:
      "Enterprise intranet for communication, user management, and organizational workflows.",
    url: "https://cc360.io/",
    image: portfolioImage8,
    projectType: "website",
    tech: ["Full-stack", "Web"],
  },
  {
    title: "Aggadoo",
    description:
      "Trip planning companion: itineraries, destinations, and local discovery—focused on usability and scalable content delivery.",
    url: "https://aggadoo.com",
    image: portfolioImage4,
    projectType: "website",
    tech: ["Next.js", "Web"],
  },
  {
    title: "Calling All Kids",
    description:
      "Programs for children emphasizing confidence and communication—with a registration-friendly caregiver-facing web presence.",
    url: "https://callingallkidstoo.com/",
    image: portfolioImage3,
    projectType: "website",
    tech: ["Web"],
  },
  {
    title: "Transport 24/7",
    description:
      "Transport and ride management platform with mobile workflows and scalable APIs.",
    url: "#",
    image: portfolioImage9,
    projectType: "mobile",
    tech: ["Node.js", "React Native", "MongoDB"],
  },
  {
    title: "NeverLeft",
    description:
      "Digital cloakroom and event management platform for nightlife and entertainment venues.",
    url: "#",
    image: portfolioImage1,
    projectType: "mobile",
    tech: ["Node.js", "MongoDB", "React Native"],
  },
  {
    title: "Telemedicine",
    description:
      "Healthcare platform supporting consultations, patient management, and secure communication.",
    url: "#",
    image: portfolioImage10,
    projectType: "website",
    tech: ["Node.js", "React", "MongoDB"],
  },
  {
    title: "Reality Walk of USA",
    description:
      "Location and narrative-heavy site experience—detailed walkthrough available on request.",
    url: "#",
    image: portfolioImage5,
    projectType: "website",
    tech: ["Web"],
  },
  {
    title: "Voice Assistance",
    description:
      "Voice-led interaction patterns on mobile—flows, tooling, and store-readiness summarized on request (NDA where applicable).",
    url: "#",
    image: portfolioImage6,
    projectType: "mobile",
    tech: ["Mobile", "Voice"],
  },
  {
    title: "Plodding Isles",
    description:
      "Cross-platform mobile UX and release cadence—design notes and build artifacts available upon request.",
    url: "#",
    image: portfolioImage2,
    projectType: "mobile",
    tech: ["Mobile", "Cross-platform"],
  },
];

/**
 * Resume — full history (CV is one page; site keeps earlier roles too)
 */
export const education: TimelineItem[] = [
  {
    date: "2019 – 2023",
    location: "University of South Asia, Lahore",
    title: "Bachelor of Computer Science",
    content: (
      <p>
        Completed a BCS focused on software engineering fundamentals, data
        structures, and applied project work that led into full-stack roles.
      </p>
    ),
  },
  {
    date: "2017 – 2019",
    location: "Govt M.A.O College, Lahore",
    title: "ICS",
    content: (
      <p>
        Intermediate in Computer Science—foundation in programming and computing
        before university.
      </p>
    ),
  },
];

export const experience: TimelineItem[] = [
  {
    date: "Jul 2025 – Present",
    location: "Sharks Stack · Remote",
    title: "Senior Software Engineer",
    content: (
      <ul className="list-disc space-y-2 pl-5 text-left">
        <li>
          Build full-stack applications, backend services, REST APIs,
          microservices, and cloud solutions with Node.js, NestJS, Express.js,
          React, Next.js, and Python.
        </li>
        <li>
          Integrate payment gateways, third-party APIs, authentication, cloud
          services, webhooks, and automated workflows.
        </li>
        <li>
          Collaborate with clients and engineering teams on system architecture,
          requirements, code reviews, delivery, and production support.
        </li>
      </ul>
    ),
  },
  {
    date: "Jul 2023 – Jun 2025",
    location: "Zweidevs · Lahore, Pakistan",
    title: "Software Engineer",
    content: (
      <ul className="list-disc space-y-2 pl-5 text-left">
        <li>
          Developed full-stack applications and REST APIs using Node.js, NestJS,
          Express.js, Laravel, and React.
        </li>
        <li>
          Designed and optimized MongoDB, PostgreSQL, and MS SQL schemas and
          queries for performance and reliability.
        </li>
        <li>
          Integrated payment gateways, authentication, cloud storage, messaging
          services, and third-party APIs; supported deployments and production
          systems.
        </li>
      </ul>
    ),
  },
  {
    date: "Jun 2022 – Jul 2023",
    location: "Jinnbyte Pvt Ltd · Lahore, Pakistan",
    title: "Junior Backend Developer",
    content: (
      <ul className="list-disc space-y-2 pl-5 text-left">
        <li>
          Maintained Laravel and Node-backed services: bug fixes, feature work,
          database migrations, and APIs consumed by web and mobile clients.
        </li>
        <li>
          Built a strong foundation in backend delivery before moving into
          broader full-stack and senior responsibilities.
        </li>
      </ul>
    ),
  },
];

/**
 * Testimonial section
 */
export const testimonial: TestimonialSection = {
  imageSrc: testimonialImage,
  testimonials: [
    {
      name: "Engineering lead · client engagement",
      text: "Strong ownership on ambiguous requirements across web and mobile integrations. Reliable on delivery dates, surfaces risks early, and leaves codebases easier to evolve.",
    },
    {
      name: "Product manager · B2C launch",
      text: "Clear demos, pragmatic trade-offs, and consistent alignment between engineering execution and roadmap outcomes—especially around APIs and store-bound mobile releases.",
    },
    {
      name: "Founder · early-stage SaaS",
      text: "Stabilized APIs, polished web onboarding, and shipped mobile tweaks under tight timelines. Documentation and handoff made it easy for contractors who joined afterward.",
    },
  ],
};

/**
 * Contact section
 */
export const contact: ContactSection = {
  headerText: "Let’s talk",
  description:
    "Open to selective freelance, contract, or full-time opportunities in web & mobile engineering. Prefer a short project overview and timeline—I typically reply within two business days.",
  items: [
    {
      type: ContactType.Email,
      text: "jibranbabar67@gmail.com",
      href: "mailto:jibranbabar67@gmail.com",
    },
    {
      type: ContactType.Phone,
      text: "+92 333 4926760",
      href: "tel:+923334926760",
    },
    {
      type: ContactType.Location,
      text: "Lahore, Pakistan",
      href: "https://www.google.com/maps/search/?api=1&query=Lahore%2C+Pakistan",
    },
    {
      type: ContactType.Github,
      text: "JibranBabar",
      href: "https://github.com/JibranBabar",
    },
    {
      type: ContactType.LinkedIn,
      text: "jibranbabar",
      href: "https://www.linkedin.com/in/jibranbabar/",
    },
    {
      type: ContactType.Instagram,
      text: "@muhammadjibranofficial",
      href: "https://www.instagram.com/muhammadjibranofficial",
    },
  ],
};

/** Inbox parsed from {@link contact} for client-side mailto forms. */
export const CONTACT_INBOX_EMAIL = (
  contact.items.find((item) => item.type === ContactType.Email)?.href ??
  "mailto:jibranbabar67@gmail.com"
)
  .replace(/^mailto:/i, "")
  .split("?")[0]
  .trim();

/**
 * Social items
 */
export const socialLinks: Social[] = [
  {
    label: "Github",
    Icon: GithubIcon,
    href: "https://github.com/JibranBabar",
  },
  {
    label: "Stack Overflow",
    Icon: StackOverflowIcon,
    href: "https://stackoverflow.com/users/17863707/jibranbabar",
  },
  {
    label: "LinkedIn",
    Icon: LinkedInIcon,
    href: "https://www.linkedin.com/in/jibranbabar/",
  },
  {
    label: "Instagram",
    Icon: InstagramIcon,
    href: "https://www.instagram.com/muhammadjibranofficial",
  },
  {
    label: "Twitter",
    Icon: TwitterIcon,
    href: "https://twitter.com/MJibranBabar",
  },
];
