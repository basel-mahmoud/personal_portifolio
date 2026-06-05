import type { StaticImageData } from "next/image";
import eyedxImage from "@/assets/eyedxpreview.png";
import diasenseImage from "@/assets/Diasens.png";
import finsahibImage from "@/assets/Finsahibpreview.png";
import threeDlpImage from "@/assets/3DLPpreview.png";
import irisLogo from "@/assets/irislogo.png";

export interface Project {
  slug: string;
  title: string;
  year: string;
  description: string;
  tags: string[];
  image?: string | StaticImageData;
  placeholderImage: string;
  placeholderNote?: string;
  badge?: string;
  statusTag?: string;
  gradient: string;
  imageFit?: "cover" | "contain";
  imageBackground?: string;
  imageOverlayClassName?: string;
  scope: string;
  development: string[];
  workflow: string[];
  videoLinks: string[];
  websiteUrl?: string;
  downloadUrl?: string;
  downloadLabel?: string;
}

export const projects: Project[] = [
  {
    slug: "eyedx",
    title: "Eyedx",
    year: "2026",
    description:
      "Retinal imaging platform that captures fundus photos and uses AI to assist screening for cataracts, diabetic retinopathy, and related eye conditions.",
    tags: ["Python", "PyTorch", "FastAPI", "React"],
    image: eyedxImage,
    placeholderImage: "/placeholders/project-image-placeholder.svg",
    badge: "Lead Case",
    gradient: "from-slate-950/50 via-cyan-950/25 to-transparent",
    imageOverlayClassName: "bg-background/20 group-hover:bg-background/35",
    scope:
      "Eyedx is a fundus imaging pipeline built for screening workflows. Technicians capture retinal photos; the backend preprocesses images, runs multi-label classification for common pathologies, and returns confidence-scored findings with highlighted regions of interest. Output is decision support for clinicians — not an autonomous diagnosis.",
    development: [
      "Image quality gate before inference (focus, exposure, field-of-view checks)",
      "Preprocessing pipeline: normalization, cropping, and augmentation for model stability",
      "Multi-label classifiers for cataracts, diabetic retinopathy, and related retinal findings",
      "Heatmap / ROI overlays for explainability in the review UI",
      "Audit logging with model version, timestamps, and clinician override actions",
    ],
    workflow: [
      "Defined label taxonomy with clinical advisors and mapped it to model outputs",
      "Curated training sets with strict train/validation splits to avoid patient leakage",
      "Benchmarked models against reference reads and tuned thresholds per finding",
      "Deployed inference API with timeout handling and graceful degradation",
      "Shipped clinician review UI with accept / override / escalate actions",
    ],
    videoLinks: [],
  },
  {
    slug: "vitalguard",
    title: "Vitalguard",
    year: "2025",
    description:
      "Medical mobile app that aggregates heart rate, blood pressure, SpO2, and temperature from connected devices into a single vitals timeline.",
    tags: ["React Native", "Node.js", "MQTT", "MongoDB"],
    placeholderImage: "/placeholders/project-image-placeholder.svg",
    placeholderNote: "Replace with Vitalguard mobile UI screenshot.",
    gradient: "from-emerald-900/40 via-teal-800/20 to-transparent",
    scope:
      "Vitalguard connects wearable and bedside sensors over IoT protocols, normalizes incoming vitals into a shared schema, and surfaces trends plus threshold-based alerts on mobile. The goal is at-a-glance monitoring for patients and caregivers without juggling multiple device apps.",
    development: [
      "MQTT / BLE payload parsers mapped to a unified vitals schema",
      "Real-time sync layer with offline buffering on the mobile client",
      "Threshold engine for heart rate, BP, SpO2, and temperature anomalies",
      "Timeline UI with sparkline trends and severity-coded alerts",
      "Noise filtering for dropped packets and out-of-range sensor readings",
    ],
    workflow: [
      "Documented device payload formats from each supported sensor vendor",
      "Built ingestion service and normalized storage in MongoDB",
      "Implemented push notifications for critical threshold breaches",
      "Designed mobile dashboard for quick status checks",
      "Stress-tested sync reliability across intermittent connectivity",
    ],
    videoLinks: [],
  },
  {
    slug: "diasense",
    title: "Diasens",
    year: "2025",
    description:
      "Patent-pending medical device and companion app for early diabetic neuropathy screening via calibrated vibration perception threshold (VPT) testing.",
    tags: ["Embedded C", "Flutter", "Signal Processing", "Bluetooth LE"],
    image: diasenseImage,
    placeholderImage: "/placeholders/project-image-placeholder.svg",
    badge: "Patent Pending",
    gradient: "from-rose-900/40 via-pink-800/20 to-transparent",
    scope:
      "Diasens pairs custom vibration-sensing hardware with a mobile app to measure a patient's average VPT — the clinical standard for detecting peripheral neuropathy. The device delivers calibrated stimuli, acquires threshold responses, and the app tracks sessions over time to flag early nerve-function decline in diabetic patients before symptoms become severe.",
    development: [
      "Vibration actuator control with calibration routines for stimulus consistency",
      "On-device ADC sampling and signal conditioning for threshold detection",
      "Bluetooth LE pairing and secure data transfer to the companion app",
      "Flutter app with guided test protocol and session state management",
      "Longitudinal scoring: average VPT, trend deltas, and exportable clinical reports",
    ],
    workflow: [
      "Researched VPT clinical protocols and defined a repeatable home/clinic test flow",
      "Prototyped hardware through calibration iterations until stimulus output stabilized",
      "Built firmware acquisition pipeline and validated against reference measurements",
      "Developed app UX for patient onboarding, test guidance, and result review",
      "Filed USPTO utility patent application No. 19/428,231 for the integrated sensing approach",
    ],
    videoLinks: [],
  },
  {
    slug: "iris",
    title: "IRIS",
    year: "2026",
    description:
      "Mobile application for non-invasive anemia screening using smartphone-based analysis of conjunctival pallor.",
    tags: ["Flutter", "Mobile Application", "Python", "IoT"],
    image: irisLogo,
    placeholderImage: "/placeholders/project-image-placeholder.svg",
    imageFit: "contain",
    imageBackground: "#ffffff",
    gradient: "from-neutral-900/30 via-zinc-700/20 to-transparent",
    scope:
      "IRIS is a finished Flutter mobile app for anemia screening. Users follow a guided capture flow; the app evaluates conjunctival pallor and maps the reading to a hemoglobin estimate. Output is a screening result for follow-up blood work — not a clinical diagnosis.",
    development: [
      "Flutter UI with guided screening flow, history, and result screens",
      "Camera capture module with framing, lighting, and quality checks",
      "Pallor-based hemoglobin estimation and risk band logic",
      "Local session storage for offline use and repeat screenings",
      "Production Android build packaged for direct install",
    ],
    workflow: [
      "Reviewed anemia screening literature and defined the in-app test flow",
      "Built Flutter screens for capture, results, and session history",
      "Calibrated pallor analysis against reference hemoglobin values",
      "Tested capture reliability across different lighting conditions",
      "Shipped Android release (v1.1.1) with end-to-end screening flow",
    ],
    videoLinks: [],
    downloadUrl: "/downloads/iris-v1.1.1.apk",
    downloadLabel: "Download Android APK (v1.1.1)",
  },
  {
    slug: "3dlp",
    title: "3DLP",
    year: "2025",
    description:
      "Web platform that converts 2D plans and reference images into interactive 3D models with real-time lighting controls for project visualization.",
    tags: ["Three.js", "React", "WebGL", "Node.js"],
    image: threeDlpImage,
    placeholderImage: "/placeholders/project-image-placeholder.svg",
    badge: "Runner-up",
    statusTag: "Work In Progress",
    gradient: "from-violet-900/40 via-purple-800/20 to-transparent",
    scope:
      "3DLP takes architectural plans and reference photos as input, generates a navigable 3D scene in the browser, and lets users adjust lighting presets to preview how a space will look under different conditions. Target users are architects and clients who need quick spatial visualization without desktop CAD tooling.",
    development: [
      "2D-to-3D conversion pipeline from plan uploads and image references",
      "Three.js scene graph with orbit controls, section cuts, and measurement overlays",
      "Lighting engine with preset positions, intensity sliders, and shadow toggling",
      "Asset loading strategy with progressive LOD for large models",
      "Export snapshots for client presentations",
    ],
    workflow: [
      "Defined supported input formats and quality requirements for plan uploads",
      "Built geometry extraction and mesh generation backend service",
      "Implemented browser renderer with performance profiling on mid-range hardware",
      "Added lighting UI with save/load preset functionality",
      "Validated output fidelity against sample architectural projects",
    ],
    videoLinks: [],
  },
  {
    slug: "medease",
    title: "Medease",
    year: "2024",
    description:
      "Healthcare chatbot that routes patient questions through intent classification and returns structured, safety-filtered guidance.",
    tags: ["Python", "FastAPI", "LangChain", "React"],
    placeholderImage: "/placeholders/project-image-placeholder.svg",
    placeholderNote: "Replace with Medease conversation UI screenshot.",
    gradient: "from-sky-900/40 via-blue-800/20 to-transparent",
    scope:
      "Medease handles common healthcare queries — symptom triage pointers, medication reminders, appointment guidance — through a conversational interface. Responses pass through intent routing, context-aware generation, and safety filters that block diagnostic claims and redirect to professional care when appropriate.",
    development: [
      "Intent classifier for symptom, medication, appointment, and general health queries",
      "Conversation memory with session-scoped context windows",
      "Safety layer: blocked diagnostic language, escalation prompts, and fallback responses",
      "React chat UI with typing indicators, quick-reply chips, and source citations",
      "Admin panel for reviewing flagged conversations and tuning response templates",
    ],
    workflow: [
      "Catalogued top user intents from healthcare FAQ datasets",
      "Built routing pipeline with per-intent prompt templates",
      "Added confidence scoring with automatic fallback to generic safe responses",
      "Ran red-team tests for harmful or misleading medical advice scenarios",
      "Refined UI copy for trust signals and clear non-diagnostic disclaimers",
    ],
    videoLinks: [],
  },
  {
    slug: "finsahib",
    title: "Finsahib",
    year: "2025",
    description:
      "Mobile finance app for students with budgeting tools and an AI assistant for contextual spending guidance.",
    tags: ["React Native", "Node.js", "OpenAI API", "PostgreSQL"],
    image: finsahibImage,
    placeholderImage: "/placeholders/project-image-placeholder.svg",
    gradient: "from-cyan-900/40 via-indigo-800/20 to-transparent",
    scope:
      "Finsahib helps students track income and expenses, set savings goals, and get AI-generated advice grounded in their actual spending patterns. The assistant explains trade-offs in plain language — not generic finance tips — and the budgeting module surfaces category-level trends over time.",
    development: [
      "Transaction categorization with manual override and recurring expense detection",
      "Goal-tracking module with progress bars and projected completion dates",
      "AI assistant with user-context injection (balances, categories, recent transactions)",
      "Spending insight cards: week-over-week deltas and category alerts",
      "Auth, onboarding, and profile management via Node.js REST API",
    ],
    workflow: [
      "Interviewed student users on budgeting pain points and daily money habits",
      "Built core ledger and categorization engine with PostgreSQL",
      "Shipped mobile UI for add-transaction, dashboard, and goal views",
      "Integrated OpenAI assistant with structured context and response guardrails",
      "Iterated on insight relevance through user feedback sessions",
    ],
    videoLinks: [],
    websiteUrl: "https://finsahib.com",
  },
];
