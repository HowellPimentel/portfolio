// All site content lives here. Edit this file to change text, projects,
// skills, experience, and links without touching any component.
// Lines marked TODO hold placeholder details you should replace.

export type Link = { label: string; href: string };

export type SkillGroup = {
  category: string;
  items: string[];
};

export type Project = {
  title: string;
  problem: string;
  result: string;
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

export type Site = {
  name: string;
  shortName: string;
  initials: string;
  role: string;
  valueStatement: string;
  description: string; // used for SEO and link previews
  about: [string, string];
  email: string;
  socials: Link[];
  cv?: string; // path to a PDF in public/; leave unset to hide the button
  skills: SkillGroup[];
  projects: Project[];
  experience: ExperienceItem[];
  copyrightYear: number;
};

export const site: Site = {
  name: "Howell Griff M. Pimentel",
  shortName: "Howell Pimentel",
  initials: "HP",
  role: "IT support and network technician",
  valueStatement:
    "I build small networks that stay up and fix the computers people depend on, then document every fix.",
  description:
    "Portfolio of Howell Griff M. Pimentel, a BS Information Technology student focused on IT support, networking, and systems administration.",

  about: [
    "I am a 4th year BS Information Technology student. Outside class I build networks in Cisco Packet Tracer, run a Windows Server domain on my home lab, and repair laptops for classmates and family.",
    "I like problems with a clear cause. A user can't print, a VLAN can't reach its gateway, a PC won't boot. I check each layer until I find the fault, fix it, and write down the steps so the next person spends five minutes on it instead of an hour.",
  ],

  email: "you@example.com", // TODO
  socials: [
    { label: "GitHub", href: "https://github.com/your-handle" }, // TODO
    { label: "LinkedIn", href: "https://www.linkedin.com/in/your-handle" }, // TODO
  ],
  // cv: "/resume.pdf", // uncomment after adding public/resume.pdf

  skills: [
    {
      category: "Networking",
      items: ["TCP/IP", "Subnetting and VLSM", "VLANs and trunking", "OSPF", "DHCP and DNS", "Cisco IOS", "Packet Tracer"],
    },
    {
      category: "Systems",
      items: ["Windows 10/11", "Windows Server", "Active Directory", "Group Policy", "Ubuntu Linux"],
    },
    {
      category: "Support",
      items: ["Hardware repair", "OS imaging", "Printer setup", "Ticket handling", "User documentation"],
    },
    {
      category: "Tools",
      items: ["Wireshark", "PowerShell", "Bash", "VirtualBox", "VMware", "Git"],
    },
  ],

  // TODO: replace with your real projects.
  projects: [
    {
      title: "Three-building campus network",
      problem:
        "A school needed separate networks for staff, students, and computer labs without buying a router for each building.",
      result: "12 VLANs on one routed core. Students lose access to staff hosts, and every VLAN keeps internet access.",
      tech: ["Packet Tracer", "VLSM", "Inter-VLAN routing", "OSPF", "DHCP"],
      links: [],
    },
    {
      title: "Home lab Windows domain",
      problem: "I wanted daily practice with the directory and policy tools that office IT teams run.",
      result: "New domain users get mapped drives, a set wallpaper, and blocked Control Panel on first login.",
      tech: ["Windows Server 2022", "Active Directory", "Group Policy", "VirtualBox"],
      links: [],
    },
    {
      title: "Computer lab ticketing app",
      problem: "Broken lab PCs were reported by word of mouth and often stayed broken for weeks.",
      result: "Used by our lab for one semester. Average time to close a ticket dropped from 9 days to 2.",
      tech: ["PHP", "MySQL", "HTML", "CSS"],
      links: [],
    },
    {
      title: "Office uptime monitoring",
      problem: "A six-person office learned about outages only when someone complained.",
      result: "Email alert within 60 seconds of any switch, printer, or access point going offline.",
      tech: ["Ubuntu Server", "SNMP", "Zabbix"],
      links: [],
    },
  ],

  // TODO: replace with your real history. Newest first.
  experience: [
    {
      period: "2025 to present",
      role: "Student lab assistant",
      org: "College of Computing, Your University",
      summary: "Prepare 40 lab PCs before classes, reimage machines each term, and resolve student hardware reports.",
    },
    {
      period: "2024",
      role: "Freelance PC technician",
      org: "Self-employed",
      summary: "Cleaned, upgraded, and reinstalled Windows on more than 30 laptops for students and local families.",
    },
    {
      period: "2023 to 2027",
      role: "BS Information Technology",
      org: "Your University",
      summary: "Coursework in networking, systems administration, and databases. Capstone: add your title here.",
    },
  ],

  copyrightYear: 2026,
};

export const navLinks: Link[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
