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
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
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
  title: string;
  description: string;
  tech: string[];
  status?: string;
  image?: string; // screenshot ka path, jaise "/projects/bajaj-portal.png"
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
    title: "Bajaj Support Portal",
    description:
      "Customer support portal to streamline service requests and ticket management, with authentication, ticket tracking, real-time notifications and an admin dashboard. Deployed on AWS and actively used in production by Bajaj.",
    tech: ["Next.js", "React", "Node.js", "Express.js", "Supabase", "AWS", "Axios"],
    status: "In production",
    image: "/projects/bajaj-portal.png",
    liveUrl: "https://support.koanpay.com/",
  },
  {
    title: "Koanpay – Terminal Management System",
    description:
      "Terminal Management System to manage payment devices and transactions, with multi-role authentication, OTA updates and transaction analytics. Used internally by RIAB Technologies.",
    tech: ["Next.js", "React", "React Native", "Node.js", "TypeScript", "Expo", "Supabase", "AWS"],
    status: "In production",
    image: "/projects/koanpay-tms.png",
    liveUrl: "https://service.riab.co.in/",
  },
  {
    title: "ILS Merchant App",
    description:
      "Android merchant app for real-time payment transaction monitoring and soundbox-style announcements, using MQTT messaging and API-based transaction updates.",
    tech: ["React Native", "Expo", "TypeScript", "MQTT", "Axios"],
    status: "In development",
    image: "/projects/ils-merchant.png",
    githubUrl: "https://github.com/NA-star/ils-merchant-app.git",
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