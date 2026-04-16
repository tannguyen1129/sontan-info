import { Code2, Cpu, Server, Shield, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { siteConfig } from "../lib/site";

export type Experience = {
  role: string;
  org: string;
  logo: string | null;
  logoFallback: string;
  period: string;
  summary: string;
  tags: string[];
};

export type Project = {
  name: string;
  period: string;
  description: string;
  tags: string[];
  link: string;
  accent: string;
};

export type SkillGroup = {
  title: string;
  icon: LucideIcon;
  items: string[];
};

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export const heroStats = [
  { k: "CGPA", v: "3.77/4.0" },
  { k: "Scholarship", v: "360M VND" },
  { k: "Olympiad", v: "2024-2025" },
];

export const heroCapabilities = [
  "Backend Engineering",
  "DevOps Mindset",
  "Network & Systems",
  "AI Prototyping",
];

export const experiences: Experience[] = [
  {
    role: "Software Engineer Intern",
    org: "Motorola Solutions Vietnam R&D Center",
    logo: "/images/motorola.png",
    logoFallback: "MS",
    period: "Oct 2025 – Dec 2025",
    summary:
      "Contributed to SmartShip, a microservices-based delivery management platform for real-time shipment tracking. Built and tested RESTful APIs for authentication, shipment management, and GPS location while supporting Docker-based development workflows.",
    tags: ["Node.js", "PostgreSQL", "Docker", "Next.js", "Flutter", "Redis"],
  },
  {
    role: "Network & System Engineer Intern",
    org: "Toan Thang System Integration Co., Ltd",
    logo: "/images/ttsi.png",
    logoFallback: "TT",
    period: "Sep 2025 – Jan 2026",
    summary:
      "Supported infrastructure operations across LAN/WAN, VPN, firewall, and server environments. Strengthened practical troubleshooting, monitoring, and incident-handling skills relevant to SRE and DevOps workflows.",
    tags: ["Networking", "Firewall", "VPN", "Servers", "Monitoring"],
  },
  {
    role: "IT & Digital Transformation Intern",
    org: "University of Management and Technology (UMT)",
    logo: "/images/umt.png",
    logoFallback: "UMT",
    period: "Nov 2024 – Jul 2025",
    summary:
      "Assisted with system and network operations, security hardening, VLAN and firewall rule support, and log monitoring for internal services in a Linux-centric environment.",
    tags: ["Linux", "VLAN", "Security", "Troubleshooting", "Operations"],
  },
  {
    role: "AI Code Trainer (Software Engineering Tasks)",
    org: "Outlier AI",
    logo: null,
    logoFallback: "OA",
    period: "Dec 2024 – Apr 2025",
    summary:
      "Completed 30+ software engineering tasks focused on debugging, refactoring, testing, and documenting Python/Django code with attention to modularity, performance, and edge-case handling.",
    tags: ["Python", "Django", "Testing", "Optimization", "Documentation"],
  },
];

export const projects: Project[] = [
  {
    name: "UMT Online Judge Platform (UMTOJ)",
    period: "Jun 2024 – Aug 2024",
    description:
      "Built and operated an online judge platform for programming contest training and official contest delivery for the School of Technology. Handled backend features, deployment workflows, and Linux/Docker operations on VPS.",
    tags: ["Python", "Django", "Docker", "Linux", "VPS"],
    link: "https://sot.umtoj.edu.vn",
    accent: "from-sky-400/20 via-cyan-300/10 to-transparent",
  },
  {
    name: "VeraGuard: AI-powered Transaction Anomaly Detection",
    period: "May 2025 – Jul 2025",
    description:
      "Built for VPBank Technology Hackathon 2025, achieving Top 98/258. Designed an end-to-end fraud and anomaly detection pipeline with hybrid risk scoring, explainability using SHAP, and Dockerized API-first delivery.",
    tags: ["Python", "Flask", "LightGBM", "SHAP", "AWS", "Docker"],
    link: "#",
    accent: "from-blue-400/20 via-cyan-400/10 to-transparent",
  },
  {
    name: "Green-AQI Navigator",
    period: "Oct 2025 – Dec 2025",
    description:
      "Built a microservices-based air quality monitoring and forecasting platform using NestJS, Orion-LD, ST-GNN/LSTM, PostGIS, Flutter, and Next.js. Deployed the full stack with Docker Compose.",
    tags: ["NestJS", "Next.js", "Flutter", "PostgreSQL", "Python", "Docker"],
    link: siteConfig.github,
    accent: "from-emerald-400/20 via-cyan-400/10 to-transparent",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming",
    icon: Code2,
    items: ["Python", "JavaScript", "TypeScript"],
  },
  {
    title: "Backend & Data",
    icon: Server,
    items: ["Django", "Flask", "Node.js", "NestJS", "PostgreSQL", "MongoDB", "SQLite"],
  },
  {
    title: "DevOps & Infra",
    icon: Wrench,
    items: ["Docker", "Linux", "Git", "VPS", "WSL", "Google Colab", "Ansible"],
  },
  {
    title: "Cloud & Adjacent",
    icon: Cpu,
    items: ["AWS", "Google Cloud", "Redis", "Next.js", "TensorFlow"],
  },
  {
    title: "System / Network",
    icon: Shield,
    items: ["VLAN", "VMware", "Firewall", "VPN", "Troubleshooting", "Monitoring"],
  },
];

export const awards = [
  "Third Prize – The 34th Viet Nam IT Student Olympiad 2025 (Software Open Source)",
  "Consolation Prize – The 33rd Viet Nam IT Student Olympiad 2024 (Software Open Source)",
  "Third Prize – UMT 2025 Student Scientific Research Competition",
  "Global Scholarship – 360 million VND",
];

