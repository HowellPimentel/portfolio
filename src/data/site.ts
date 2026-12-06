// All site content lives here. Edit this file to change text, projects,
// skills, experience, and links without touching any component.

export type Link = { label: string; href: string };

export type SkillGroup = {
  category: string;
  items: string[];
};

export type Project = {
  title: string;
  category: string;
  description: string;
  contribution: string;
  tech: string[];
  image?: { src: string; alt: string }; // file in public/, e.g. "/projects/campus.png"
  links: Link[]; // only real URLs; an empty list shows no links
};

export type ExperienceItem = {
  period: string;
  role: string;
  org: string;
  summary: string;
};

export type EducationItem = {
  period: string;
  degree: string;
  institution: string;
  summary: string;
};

export type Certificate = {
  title: string;
  issuer: string;
  completed: string;
  href: string;
};

export type FocusArea = {
  label: string;
  period: string;
  heading: string;
  summary: string;
  details: string[];
};

export type Site = {
  name: string;
  shortName: string;
  initials: string;
  role: string;
  location: string;
  profileImage: { src: string; alt: string };
  focusAreas: FocusArea[];
  valueStatement: string;
  description: string; // used for SEO and link previews
  about: [string, string];
  email: string;
  socials: Link[];
  cv?: string; // path to a PDF in public/; leave unset to hide the button
  skills: SkillGroup[];
  projects: Project[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certificates: Certificate[];
  copyrightYear: number;
};

export const site: Site = {
  name: "Howell Griff M. Pimentel",
  shortName: "Howell Pimentel",
  initials: "HP",
  role: "BS Information Technology student",
  location: "Malaybalay City, Bukidnon",
  profileImage: {
    src: "/howell-profile.png",
    alt: "Howell Griff Pimentel wearing a graduation cap and gown",
  },
  focusAreas: [
    {
      label: "User support",
      period: "Work immersion · 2023",
      heading: "Start with the issue the person is facing.",
      summary:
        "Helped students, faculty, and staff troubleshoot hardware, software, and network issues.",
      details: ["Accounts and printers", "Classroom equipment", "Basic network troubleshooting"],
    },
    {
      label: "Web projects",
      period: "Academic team projects · 2024–2025",
      heading: "Build useful systems with a team.",
      summary:
        "Contributed to development work on Hanzo Cakery and SBorrowHub, two systems built around everyday workflows.",
      details: ["Bakery orders and inventory", "Resource borrowing", "Feature implementation"],
    },
    {
      label: "Coordination",
      period: "OncoCare capstone · 2026–present",
      heading: "Keep requirements and people in sync.",
      summary:
        "Support documentation and project coordination while working with the client, statistician, and other stakeholders.",
      details: ["Technical documentation", "Requirements and deliverables", "Stakeholder coordination"],
    },
  ],
  valueStatement:
    "I have experience supporting users, contributing to web applications, and coordinating academic projects, and I am ready to bring that practical, collaborative approach to an IT team.",
  description:
    "Portfolio of Howell Griff M. Pimentel, a fourth-year BS Information Technology student at Bukidnon State University with experience in IT support, software development, project coordination, and networking fundamentals.",

  about: [
    "I am a fourth-year BS Information Technology student at Bukidnon State University with experience in help desk support, software development, and academic project coordination.",
    "My experience includes troubleshooting hardware, software, and network issues; assisting with application development and testing; and coordinating capstone documentation and project requirements with stakeholders.",
  ],

  email: "pimentelhowell992@gmail.com",
  socials: [{ label: "GitHub", href: "https://github.com/HowellPimentel" }],

  skills: [
    {
      category: "Web development",
      items: ["HTML", "CSS", "JavaScript", "PHP"],
    },
    {
      category: "Programming",
      items: ["Python (basic)", "Java (basic)"],
    },
    {
      category: "Networking",
      items: [
        "Switching and routing fundamentals",
        "Wireless fundamentals",
        "Basic network troubleshooting",
        "CCNA Switching, Routing, and Wireless Essentials coursework",
      ],
    },
    {
      category: "IT support and tools",
      items: [
        "Hardware and software troubleshooting",
        "Computer, account, and printer setup",
        "Visual Studio Code",
        "Git and GitHub",
        "MongoDB and MySQL",
        "Canva",
      ],
    },
  ],

  projects: [
    {
      title: "Hanzo Cakery",
      category: "Academic team project · Bakery management system",
      description:
        "A web-based bakery system for browsing products, placing and tracking orders, and managing products, inventory, customers, and orders.",
      contribution:
        "Contributed to product, inventory, customer, and order-management features as a development team member.",
      tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "JWT", "PHPMailer"],
      image: {
        src: "/projects/hanzo-cakery-home.png",
        alt: "Hanzo Cakery storefront home page",
      },
      links: [
        {
          label: "GitHub repository",
          href: "https://github.com/HowellPimentel/hanzo-cakery",
        },
      ],
    },
    {
      title: "SBorrowHub",
      category: "Academic team project · Borrowing management system",
      description:
        "A web application for managing item-borrowing requests, tracking borrowed resources, and coordinating returns.",
      contribution:
        "Supported development tasks and implementation across system modules as a development team member.",
      tech: [
        "React",
        "Tailwind CSS",
        "Express",
        "Node.js",
        "MongoDB",
        "Mongoose",
        "Cloudinary",
        "Google OAuth",
      ],
      image: {
        src: "/projects/sborrowhub-login.png",
        alt: "SBorrowHub sign-in screen with email, student ID, and Google sign-in options",
      },
      links: [
        {
          label: "GitHub repository",
          href: "https://github.com/oneetnwt/SBorrowHub",
        },
      ],
    },
  ],

  experience: [
    {
      period: "2026–Present",
      role: "Project Coordinator & Documentation Support",
      org: "OncoCare Capstone Project · Bukidnon State University",
      summary:
        "Support project financial coordination, technical documentation, and requirements and deliverables organization. Coordinate with the client, statistician, and other stakeholders during development and evaluation.",
    },
    {
      period: "2023",
      role: "Help Desk Support Intern — Work Immersion",
      org: "Bukidnon State University",
      summary:
        "Provided hardware, software, and network troubleshooting for students, faculty, and staff. Assisted with user accounts, printers, and classroom equipment.",
    },
    {
      period: "2023",
      role: "Software Development Intern — Work Immersion",
      org: "Bukidnon State University",
      summary:
        "Assisted with small coding projects for research and administrative purposes, tested applications, and helped identify and resolve errors.",
    },
  ],

  education: [
    {
      period: "August 2023–Expected 2027",
      degree: "Bachelor of Science in Information Technology",
      institution: "Bukidnon State University — College of Technologies",
      summary: "Consistent Dean's Lister, 2024–Present.",
    },
  ],

  certificates: [
    {
      title: "CCNA: Switching, Routing, and Wireless Essentials",
      issuer: "Bukidnon State University through Cisco Networking Academy",
      completed: "December 23, 2025",
      href: "/certificates/ccna-switching-routing-wireless-essentials.pdf",
    },
    {
      title: "Introduction to AI Literacy and Responsible Use",
      issuer:
        "Handog ng Pangulo Caravan: ACHIEVE-ing Future-Ready Skills through Micro-credentials",
      completed: "September 14, 2026",
      href: "/certificates/introduction-to-ai-literacy-responsible-use.pdf",
    },
  ],

  copyrightYear: 2026,
};

export const navLinks: Link[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];
