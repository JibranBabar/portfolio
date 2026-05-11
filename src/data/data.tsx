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
  ogImageUrl: "/icon-512.png",
  twitterCardType: "summary_large_image",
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
      "Aggadoo is your ultimate travel companion, simplifying trip planning. Discover new destinations, create itineraries, and access local insights effortlessly. Embark on unforgettable adventures with Aggadoo, your personalized travel planner.",
    url: "https://aggadoo.com",
    image: porfolioImage4,
  },
  {
    title: "Never Left",
    description:
      "Mobile-forward product work—details and case study shared on request.",
    url: "#",
    image: porfolioImage1,
  },
  {
    title: "Calling All Kids",
    description:
      "Children's program emphasizing confidence, communication, and decision-making—inclusive web presence for caregivers and registrations.",
    url: "https://callingallkidstoo.com/",
    image: porfolioImage3,
  },
  {
    title: "Plodding Isles",
    description:
      "Cross-platform UX—technical write-up and link available upon request.",
    url: "#",
    image: porfolioImage2,
  },
  {
    title: "Reality Walk of USA",
    description:
      "Web/mobile-adjacent project—portfolio entry pending final public URL.",
    url: "#",
    image: porfolioImage5,
  },
  {
    title: "Voice Assistance",
    description:
      "Voice-assisted experience—architecture and screenshots available on request.",
    url: "#",
    image: porfolioImage6,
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
      name: "John Doe",
      text: "Use this as an opportunity to promote what it is like to work with you. High value testimonials include ones from current or past co-workers, managers, or from happy clients.",
      image:
        "https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/169.jpg",
    },
    {
      name: "Jane Doe",
      text: "Here you should write some nice things that someone has said about you. Encourage them to be specific and include important details (notes about a project you were on together, impressive quality produced, etc).",
      image:
        "https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/14.jpg",
    },
    {
      name: "Someone else",
      text: "Add several of these, and keep them as fresh as possible, but be sure to focus on quality testimonials with strong highlights of your skills/work ethic.",
      image:
        "https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/69.jpg",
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
