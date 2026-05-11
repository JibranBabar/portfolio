import {
  AcademicCapIcon,
  ArrowDownTrayIcon,
  BuildingOffice2Icon,
  CalendarIcon,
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
import porfolioImage1 from "../images/portfolio/portfolio-1.jpg";
import porfolioImage2 from "../images/portfolio/portfolio-2.jpg";
import porfolioImage3 from "../images/portfolio/portfolio-3.jpg";
import porfolioImage4 from "../images/portfolio/portfolio-4.jpg";
import porfolioImage5 from "../images/portfolio/portfolio-5.jpg";
import porfolioImage6 from "../images/portfolio/portfolio-6.jpg";
// import porfolioImage7 from '../images/portfolio/portfolio-7.jpg';
// import porfolioImage8 from '../images/portfolio/portfolio-8.jpg';
// import porfolioImage9 from '../images/portfolio/portfolio-9.jpg';
// import porfolioImage10 from '../images/portfolio/portfolio-10.jpg';
// import porfolioImage11 from '../images/portfolio/portfolio-11.jpg';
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
  title: "Jibran Babar · Software Engineer",
  description:
    "Full-stack software engineer focused on Node.js backends, Next.js web apps, and mobile (React Native & Flutter) for Android and iOS.",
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
  Stats: "stats",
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
        Full-stack engineer building{" "}
        <strong className="text-stone-100">
          backends, APIs, and web experiences
        </strong>{" "}
        with <strong className="text-stone-100">Node.js</strong>,{" "}
        <strong className="text-stone-100">Next.js</strong>, and modern
        JavaScript tooling—plus{" "}
        <strong className="text-stone-100">mobile apps</strong> using{" "}
        <strong className="text-stone-100">React Native</strong> &{" "}
        <strong className="text-stone-100">Flutter</strong> targeting{" "}
        <strong className="text-stone-100">Android</strong> &{" "}
        <strong className="text-stone-100">iOS</strong>.
      </p>
      <p className="prose-sm text-stone-200 sm:prose-base lg:prose-lg">
        I ship maintainable solutions, collaborate well across teams, and care
        about performance, clarity, and user experience—from API design to App
        Store–ready builds.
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
  description: `Software engineer focused on pragmatic delivery across web and mobile. I collaborate in fast-paced environments, communicate clearly with stakeholders, and leverage strong fundamentals in APIs, frontend architecture, React Native / Flutter builds, and cloud-ready backends.`,
  aboutItems: [
    { label: "Location", text: "Lahore, Pakistan", Icon: MapIcon },
    { label: "Age", text: "25", Icon: CalendarIcon },
    { label: "Nationality", text: "Pakistani", Icon: FlagIcon },
    {
      label: "Interests",
      text: "Motorcycles, Muay Thai, music",
      Icon: SparklesIcon,
    },
    { label: "Study", text: "University of South Asia", Icon: AcademicCapIcon },
    {
      label: "Employment",
      text: "Zweidevs Pvt Ltd",
      Icon: BuildingOffice2Icon,
    },
  ],
};

/**
 * Skills section
 */
export const skills: SkillGroup[] = [
  {
    name: "Mobile development (Android & iOS)",
    skills: [
      { name: "React Native", level: 8 },
      { name: "Flutter", level: 7 },
      { name: "Android (native tooling & stores)", level: 7 },
      { name: "iOS (native tooling & stores)", level: 7 },
      { name: "REST / GraphQL for mobile clients", level: 8 },
    ],
  },
  {
    name: "Web & frontend",
    skills: [
      { name: "Next.js", level: 8 },
      { name: "React", level: 8 },
      { name: "TypeScript", level: 8 },
      { name: "JavaScript", level: 8 },
      { name: "HTML & CSS / Tailwind", level: 8 },
      { name: "GraphQL", level: 6 },
    ],
  },
  {
    name: "Backend development",
    skills: [
      { name: "Node.js", level: 8 },
      { name: "Laravel", level: 6 },
      { name: "Python", level: 5 },
      { name: "REST APIs & integrations", level: 8 },
    ],
  },
  {
    name: "Databases, cloud & tooling",
    skills: [
      { name: "MongoDB", level: 8 },
      { name: "MySQL", level: 8 },
      { name: "NoSQL concepts", level: 7 },
      { name: "Firebase", level: 6 },
      { name: "AWS", level: 6 },
      { name: "Git / GitHub", level: 8 },
    ],
  },
];

/**
 * Portfolio section
 */
export const portfolioItems: PortfolioItem[] = [
  {
    title: "Aggadoo",
    description:
      "Trip planning companion: itineraries, destinations, and local discovery—focused on usability and scalable content delivery.",
    url: "https://aggadoo.com",
    image: porfolioImage4,
    projectType: "website",
  },
  {
    title: "Calling All Kids",
    description:
      "Programs for children emphasizing confidence and communication—with a registration-friendly caregiver-facing web presence.",
    url: "https://callingallkidstoo.com/",
    image: porfolioImage3,
    projectType: "website",
  },
  {
    title: "Reality Walk of USA",
    description:
      "Location and narrative-heavy site experience—public URL pending; detailed walkthrough on request.",
    url: "#",
    image: porfolioImage5,
    projectType: "website",
  },
  {
    title: "Voice Assistance",
    description:
      "Voice-led interaction patterns (mobile)—flows, tooling, and store-readiness summarized on request under NDA where applicable.",
    url: "#",
    image: porfolioImage6,
    projectType: "mobile",
  },
  {
    title: "Never Left",
    description:
      "Mobile product work—architecture, KPIs, and store assets available under NDA; happy to demo for serious inquiries.",
    url: "#",
    image: porfolioImage1,
    projectType: "mobile",
  },
  {
    title: "Plodding Isles",
    description:
      "Cross-platform UX and release cadence—design notes and build artifacts available upon request.",
    url: "#",
    image: porfolioImage2,
    projectType: "mobile",
  },
];

/**
 * Resume section -- TODO: Standardize resume contact format or offer MDX
 */
export const education: TimelineItem[] = [
  {
    date: "January 2023",
    location: "University of South Asia",
    title: "Bachelor of Computer Science",
    content: (
      <p>
        At the University of South Asia, I pursued a Bachelor of Computer
        Science degree. This educational journey has equipped me with valuable
        knowledge and skills to excel in the field of computer science and
        technology, providing a strong foundation for my future career.
      </p>
    ),
  },
  {
    date: "September 2018",
    location: "Govt M.A.O College, Lahore",
    title: "ICS",
    content: (
      <p>
        While attending Government M.A.O College in Lahore, I completed my
        Intermediate in Computer Science (ICS). This educational experience
        enhanced my understanding of computer science and paved the way for my
        academic and professional growth.
      </p>
    ),
  },
];

export const experience: TimelineItem[] = [
  {
    date: "June 2023 - Present",
    location: "Zweidevs Pvt Ltd",
    title: "Software Engineer",
    content: (
      <p>
        Full-stack contributor since June 2023: REST/GraphQL services, Next.js
        and React dashboards, integrations, and collaborative delivery alongside
        design and QA. Experience shipping features that span web clients and
        mobile app surfaces consuming the same backends.
      </p>
    ),
  },
  {
    date: "June 2022 - July 2023",
    location: "Jinnbyte Pvt Ltd",
    title: "Junior Backend Developer",
    content: (
      <p>
        Maintained Laravel and Node-backed services: bug fixes, feature work,
        database migrations, and API consumption by web/mobile clients—building
        a strong foundation before moving into broader full-stack
        responsibilities.
      </p>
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
      name: "Engineering lead · client engagement (NDA)",
      text: "Strong ownership on ambiguous requirements across web & mobile integrations. Reliable on delivery dates, proactively surfaces risks early, and leaves codebases easier to evolve than before.",
    },
    {
      name: "Product manager · B2C launch",
      text: "Great partner for shipping iterative releases: clear demos, pragmatic trade-offs, and consistent alignment between engineering execution and roadmap outcomes rather than chasing perfection for its own sake.",
    },
    {
      name: "Founder · early-stage SaaS",
      text: "Provided API stabilization, web onboarding polish, and store-bound mobile tweaks. Documentation and handoff made it painless for contractors who joined afterward.",
    },
  ],
};

/**
 * Contact section
 */

export const contact: ContactSection = {
  headerText: "Let’s talk",
  description:
    "Open to selective freelance, contract, or full-time opportunities in web & mobile engineering. Prefer email with a brief project overview and timeline—I typically reply within two business days.",
  items: [
    {
      type: ContactType.Email,
      text: "jibranbabar67@gmail.com",
      href: "mailto:jibranbabar67@gmail.com",
    },
    {
      type: ContactType.Location,
      text: "Lahore, Pakistan",
      href: "https://www.google.com/maps/search/?api=1&query=Johar+Town%2C+Lahore%2C+Pakistan",
    },
    {
      type: ContactType.Instagram,
      text: "@muhammadjibranofficial",
      href: "https://www.instagram.com/muhammadjibranofficial",
    },
    {
      type: ContactType.Github,
      text: "JibranBabar",
      href: "https://github.com/JibranBabar",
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
