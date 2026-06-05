import type { StaticImageData } from "next/image";
import irisImg from "@/assets/IRIS.png";
import vitalguardImg from "@/assets/Vitalguard.png";
import diasenseImg from "@/assets/Diasens.png";
import d3dlpImg from "@/assets/3DLP.png";
import medeaseImg from "@/assets/Medease.png";
import finsahibImg from "@/assets/Finsahib.png";

export interface Project {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  gradient: string;
  image: StaticImageData;
}

export const projects: Project[] = [
  {
    slug: "iris",
    title: "IRIS",
    description:
      "Medical application for monitoring blood count to help prevent anemia—hardware circuit paired with a mobile app for continuous insight.",
    tags: ["Healthcare", "Mobile", "IoT", "Hardware"],
    gradient: "from-rose-900/50 via-rose-950/30 to-transparent",
    image: irisImg,
  },
  {
    slug: "vitalguard",
    title: "Vitalguard",
    description:
      "Medical mobile app that tracks vital signs: heart rate, blood pressure, SpO₂, and temperature—built for clarity and clinical relevance.",
    tags: ["Mobile", "Health", "Sensors", "UX"],
    gradient: "from-red-900/50 via-zinc-900/30 to-transparent",
    image: vitalguardImg,
  },
  {
    slug: "diasense",
    title: "Diasense",
    description:
      "Novel device and app for early diabetic neuropathy detection by measuring average vibration perception threshold (VPT).",
    tags: ["Medical device", "Diabetes", "Diagnostics", "Research"],
    gradient: "from-violet-900/50 via-slate-900/30 to-transparent",
    image: diasenseImg,
  },
  {
    slug: "3dlp",
    title: "3DLP",
    description:
      "Online 3D platform to turn images and construction plans into 3D models with realistic illumination for visualization and projects.",
    tags: ["Web", "3D", "Visualization", "CAD"],
    gradient: "from-cyan-900/50 via-blue-950/30 to-transparent",
    image: d3dlpImg,
  },
  {
    slug: "medease",
    title: "Medease",
    description:
      "Medical chatbot focused on accessible health information and triage-style guidance with a calm, trustworthy interface.",
    tags: ["AI", "Chatbot", "Healthcare", "NLP"],
    gradient: "from-emerald-900/50 via-teal-950/30 to-transparent",
    image: medeaseImg,
  },
  {
    slug: "finsahib",
    title: "Finsahib",
    description:
      "Student-first finance app with AI assistance for budgeting, spending awareness, and money habits built around campus life.",
    tags: ["FinTech", "AI", "Mobile", "Students"],
    gradient: "from-amber-900/50 via-yellow-950/20 to-transparent",
    image: finsahibImg,
  },
];
