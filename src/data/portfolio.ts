export const profile = {
  name: "Ashish Pal",
  role: "Full Stack Developer",
  location: "Mumbai, India",
  tagline: "Building modern web experiences & scalable applications.",
  intro:
    "I build responsive interfaces, powerful backend systems and meaningful digital products.",
  availability: "AVAILABLE FOR OPPORTUNITIES",
  heroTech: ["React", "Next.js", "Node.js"],
  company: "RIAB Technologies Pvt. Ltd.",
  experiencePeriod: "April 2024 – Present",
};

export const contact = {
  email: "palashish212@gmail.com",
  phone: "+91-8742951247",
  github: "https://github.com/NA-star",
  linkedin: "https://linkedin.com/in/ashish-pal-9305ba155",
  leetcode: "https://leetcode.com/palashish212",
};

export const resumeUrl = "/Ashish_Pal_Resume.pdf";

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
] as const;

export const codeSnippet = {
  name: "Ashish Pal",
  role: "Full Stack Developer",
  passion: "Building Better Web",
};

export const about = {
  eyebrow: "ABOUT ME",
  title: "A little about",
  highlight: "me.",
  paragraphs: [
    "I'm a Full Stack Developer with 2.5+ years of experience building, deploying and maintaining production web and mobile applications using React.js, Next.js, Node.js, Express.js and React Native (Expo).",
    "I own features end to end, from UI to database to deployment on AWS, with a focus on clean REST APIs, authentication and Supabase-based backends.",
  ],
  stats: [
    { title: "2.5+ Years", subtitle: "Experience" },
    { title: "3 Key Projects", subtitle: "Built & Deployed" },
    { title: "10+ Technologies", subtitle: "Tech Stack" },
  ],
};

export const skillsSection = {
  eyebrow: "TECHNICAL SKILLS",
  title: "My Tech",
  highlight: "Stack.",
  description: "Technologies I work with to build modern applications.",
};

// Main grid (resume se)
export const skills = [
  { name: "React.js", mark: "Re" },
  { name: "Next.js", mark: "N" },
  { name: "JavaScript", mark: "JS" },
  { name: "TypeScript", mark: "TS" },
  { name: "Node.js", mark: "No" },
  { name: "Express.js", mark: "ex" },
  { name: "React Native", mark: "RN" },
  { name: "Expo", mark: "Ex" },
  { name: "MongoDB", mark: "Mo" },
  { name: "MySQL", mark: "My" },
  { name: "Supabase", mark: "Sb" },
  { name: "AWS", mark: "AW" },
];

// Resume ke baaki skills
export const otherSkills = [
  "C",
  "C++",
  "SQL",
  "HTML5",
  "CSS",
  "PHP",
  "CodeIgniter",
  "REST APIs",
  "API Integration",
  "Axios",
];

export const experienceSection = {
  eyebrow: "PROFESSIONAL EXPERIENCE",
  title: "Work",
  highlight: "Experience.",
};

export const experience = {
  company: "RIAB Technologies Private Limited",
  role: "Software Development Engineer – I",
  period: "April 2024 – Present",
  location: "Mumbai, India",
  points: [
    "Design, develop and deploy full stack web and mobile applications using React.js, Next.js, Node.js, Express.js and React Native (Expo)",
    "Own features end to end: UI, REST API development, database design, integration and production deployment on AWS",
    "Developed REST APIs and improved system performance and efficiency",
    "Integrated backend services using Supabase for database and authentication, with Axios for API communication",
    "Collaborated with cross-functional teams and used AI tools to speed up development and improve code quality",
  ],
};

export interface Project {
  slug: string;
  title: string;
  summary: string; // card ke liye chhota text
  tagline: string; // detail page ke upar
  overview: string[]; // detail page ke paragraphs
  features: string[]; // "What it does" list
  tech: string[];
  type: string;
  role: string;
  status: string;
  image?: string;
  gallery?: string[]; // extra screenshots, jaise ["/projects/bajaj-2.png"]
  liveUrl?: string;
  githubUrl?: string;
}

export const projectsSection = {
  eyebrow: "FEATURED PROJECTS",
  title: "Selected",
  highlight: "Works.",
  description:
    "A selection of projects I've worked on, combining design, engineering and problem-solving.",
};

export const projects: Project[] = [
  {
    slug: "bajaj-support-portal",
    title: "Bajaj Support Portal",
    summary:
      "Customer support portal to streamline service requests and ticket management, actively used in production by Bajaj.",
    tagline: "A customer support portal for service requests and ticket management.",
    overview: [
      "The Bajaj Support Portal was built to streamline how service requests and tickets are handled. It combines authentication, ticket tracking and real-time notifications with an admin dashboard for managing everything in one place.",
      "The backend uses Supabase for database management and authentication, with APIs integrated through Axios. The portal is deployed on AWS for scalable and reliable production use and is actively used in production by Bajaj.",
    ],
    features: [
      "Service request and ticket management",
      "Secure authentication",
      "Ticket tracking",
      "Real-time notifications",
      "Admin dashboard",
      "Supabase for database and authentication, Axios for API integration",
      "Deployed on AWS for scalable, reliable production use",
    ],
    tech: ["Next.js", "React", "Node.js", "Express.js", "REST APIs", "Axios", "Supabase", "AWS"],
    type: "Web application",
    role: "Software Development Engineer – I, RIAB Technologies",
    status: "In production",
    image: "/projects/bajaj-portal.png",
    liveUrl: "https://support.koanpay.com/",
  },
  {
    slug: "koanpay-tms",
    title: "Koanpay – Terminal Management System",
    summary:
      "Terminal Management System to manage payment devices and transactions, used internally by RIAB Technologies.",
    tagline: "A Terminal Management System (TMS) for payment devices and transactions.",
    overview: [
      "Koanpay TMS is a Terminal Management System built to manage payment devices and their transactions. It supports multiple user roles, over-the-air (OTA) updates and transaction analytics.",
      "Supabase powers the backend services and database operations, with Axios handling API communication. It is deployed on AWS for high availability and scalability, and is used internally by RIAB Technologies to manage devices and operations.",
    ],
    features: [
      "Management of payment devices and transactions",
      "Multi-role authentication",
      "OTA (over-the-air) updates",
      "Transaction analytics",
      "Supabase backend services and database operations",
      "Deployed on AWS for high availability and scalability",
    ],
    tech: ["Next.js", "React", "React Native", "Node.js", "TypeScript", "Expo", "REST APIs", "Supabase", "Axios", "AWS"],
    type: "Management platform",
    role: "Software Development Engineer – I, RIAB Technologies",
    status: "In production",
    image: "/projects/koanpay-tms.png",
    liveUrl: "https://service.riab.co.in/",
  },
  {
    slug: "ils-merchant-app",
    title: "ILS Merchant App",
    summary:
      "Android merchant app for real-time payment transaction monitoring and soundbox-style announcements.",
    tagline: "An Android merchant app with real-time transaction alerts and audio announcements.",
    overview: [
      "The ILS Merchant App is an Android application focused on real-time payment transaction monitoring and soundbox-style transaction announcements for merchants.",
      "It receives transaction events through both MQTT-based real-time messaging and API-based updates, then triggers timely in-app notifications and audio announcements. Background MQTT connectivity and merchant/device identification (MID/TID) keep events flowing continuously.",
    ],
    features: [
      "Real-time payment transaction monitoring",
      "Soundbox-style audio announcements for transactions",
      "MQTT messaging plus API-based transaction updates",
      "Multiple announcement sounds with different audio patterns",
      "Background MQTT connectivity for continuous event delivery",
      "Merchant and device identification using MID/TID",
      "Configurable notification and sound behaviour",
    ],
    tech: ["React Native", "Expo", "TypeScript", "REST APIs", "Axios", "MQTT"],
    type: "Android mobile app",
    role: "Software Development Engineer – I, RIAB Technologies",
    status: "In development",
    image: "/projects/ils-merchant.png",
    githubUrl: "https://github.com/NA-star/ils-merchant-app",
  },
];

export const processSection = {
  eyebrow: "HOW I WORK",
  title: "How I Build",
  highlight: "Things.",
};

export const processSteps = [
  {
    title: "Understand",
    text: "Understanding requirements and identifying the right solution.",
  },
  {
    title: "Design",
    text: "Planning clean interfaces and application architecture.",
  },
  {
    title: "Develop",
    text: "Building responsive, scalable and maintainable applications.",
  },
  {
    title: "Deliver",
    text: "Testing, optimizing and delivering reliable products.",
  },
];

export const contactSection = {
  eyebrow: "GET IN TOUCH",
  title: "Have a project in mind? Let's build something",
  highlight: "great together.",
  text: "Feel free to reach out for collaborations, opportunities or just a friendly hello!",
};

export const footerText = {
  role: "Full Stack Developer",
  tagline: "Building better digital experiences.",
};