"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Check,
  X,
  Terminal,
  Sparkles,
  Layers,
  Cpu,
  ExternalLink,
} from "lucide-react";

interface Project {
  id: string;
  index: string;
  category: string;
  title: string;
  watermark: string;
  shortDesc: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  accent: string;
  phonePreview: {
    header: string;
    tag: string;
    headline: string;
    subtext: string;
    cta: string;
    gradient: string;
  };
  caseStudy: {
    objective: string;
    architecture: string[];
    metrics: { label: string; value: string }[];
  };
}

const PROJECTS: Project[] = [
  {
    id: "skinstric",
    index: "01",
    category: "AI DIAGNOSTICS // NEURAL VISION",
    title: "Skinstric AI — Real-Time Skin Analysis",
    watermark: "ANALYZE YOUR SKIN IN REAL TIME",
    shortDesc:
      "AI-powered skincare diagnostics platform featuring live webcam capture, Base64 image encoding, interactive demographic telemetry, and Framer Motion transitions.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "REST APIs"],
    liveUrl: "https://skinstric-ai-snowy.vercel.app/",
    githubUrl: "https://github.com/mn106060-a11y/skinstric-ai",
    accent: "#38bdf8",
    phonePreview: {
      header: "SKINSTRIC.AI",
      tag: "NEURAL SCAN ACTIVE",
      headline: "Sophisticated skincare.",
      subtext: "Real-time facial telemetry & demographic AI breakdown.",
      cta: "BEGIN ANALYSIS",
      gradient: "from-sky-950 via-slate-950 to-cyan-950",
    },
    caseStudy: {
      objective:
        "Engineer a multi-step clinical skincare onboarding experience capable of capturing live camera frames or uploaded portraits, encoding them to Base64, and visualizing AI demographic predictions smoothly.",
      architecture: [
        "Built hardware-accelerated camera capture & file upload pipelines with instant Base64 payload encoding.",
        "Designed interactive SVG/CSS radial and bar telemetry readouts for age, gender, and ethnicity confidence scores.",
        "Choreographed multi-stage Framer Motion page and modal transitions with zero layout shift.",
      ],
      metrics: [
        { label: "Frame Pipeline", value: "Base64 / Live Cam" },
        { label: "UI Motion", value: "Framer Motion 60fps" },
        { label: "Deployment", value: "Vercel Edge" },
      ],
    },
  },
  {
    id: "summarist",
    index: "02",
    category: "FULL-STACK // AUDIO & KNOWLEDGE VAULT",
    title: "Summarist — Digital Book & Audio Library",
    watermark: "GAIN MORE KNOWLEDGE IN LESS TIME",
    shortDesc:
      "Full-stack subscription platform with Firebase Authentication, Firestore user persistence, Redux global state management, and a custom interactive audio player.",
    tech: ["Next.js", "Redux", "Firebase", "TypeScript"],
    liveUrl: "https://summarist-internship-six.vercel.app",
    githubUrl: "https://github.com/mn106060-a11y/summarist-internship",
    accent: "#f5c542",
    phonePreview: {
      header: "SUMMARIST",
      tag: "AUDIO BRIEFING READY",
      headline: "15-minute key insights.",
      subtext: "Stream curated non-fiction summaries with synced progress.",
      cta: "START LISTENING",
      gradient: "from-amber-950 via-slate-950 to-stone-950",
    },
    caseStudy: {
      objective:
        "Build a complete SaaS reading and audio-streaming web application supporting authenticated user sessions, gated subscription tiers, and persistent personal libraries.",
      architecture: [
        "Integrated Firebase Auth (email/password + instant guest access) and Firestore real-time library syncing.",
        "Architected centralized Redux slices to manage playback state, search debouncing, and modal states.",
        "Engineered a custom HTML5 audio controller with scrubbable progress bars, ±10s skip controls, and skeleton loaders.",
      ],
      metrics: [
        { label: "Auth & DB", value: "Firebase + Firestore" },
        { label: "State Store", value: "Redux Toolkit" },
        { label: "UX Polish", value: "Skeleton Shimmers" },
      ],
    },
  },
  {
    id: "ultraverse",
    index: "03",
    category: "WEB3 INTERFACE // DYNAMIC MARKETPLACE",
    title: "Ultraverse NFT Marketplace",
    watermark: "EXPLORE COLLECT SELL DIGITAL ASSETS",
    shortDesc:
      "Interactive digital asset marketplace built with dynamic API routing, live countdown timers, author profiles, skeleton loading states, and scroll-triggered reveals.",
    tech: ["React", "JavaScript (ES6+)", "Axios", "CSS3"],
    liveUrl: "https://ultraverse-nft-marketplace-five.vercel.app",
    githubUrl: "https://github.com/mn106060-a11y/ultraverse-nft-marketplace",
    accent: "#a78bfa",
    phonePreview: {
      header: "ULTRAVERSE",
      tag: "LIVE AUCTION // 04H 19M",
      headline: "Create, sell or collect digital items.",
      subtext: "Dynamic creator routing & live countdown auction feeds.",
      cta: "EXPLORE ITEMS",
      gradient: "from-violet-950 via-slate-950 to-indigo-950",
    },
    caseStudy: {
      objective:
        "Transform a static NFT marketplace template into a live, API-driven React application with dynamic item/author routes and responsive loading states.",
      architecture: [
        "Connected multiple REST endpoints via Axios with dynamic URL parameters for individual items and creators.",
        "Built real-time interval countdown timers and interactive carousel sliders across hot collections.",
        "Replaced blank loading screens with custom shimmer skeleton placeholders to eliminate Cumulative Layout Shift.",
      ],
      metrics: [
        { label: "Data Layer", value: "REST API / Axios" },
        { label: "Routing", value: "Dynamic React Routes" },
        { label: "Performance", value: "Zero-CLS Skeletons" },
      ],
    },
  },
];

const SKILLS = [
  { name: "JavaScript (ES6+)", tier: "EXOTIC" },
  { name: "TypeScript", tier: "EXOTIC" },
  { name: "React", tier: "EXOTIC" },
  { name: "Next.js", tier: "EXOTIC" },
  { name: "Redux", tier: "LEGENDARY" },
  { name: "Tailwind CSS", tier: "EXOTIC" },
  { name: "HTML5 & CSS3", tier: "LEGENDARY" },
  { name: "Firebase", tier: "LEGENDARY" },
  { name: "Framer Motion", tier: "LEGENDARY" },
  { name: "REST APIs", tier: "LEGENDARY" },
  { name: "Git & GitHub", tier: "LEGENDARY" },
  { name: "Vercel", tier: "LEGENDARY" },
];

// Destiny Traveler + Ghost built out of HTML & React code tokens
const TRAVELER_CODE_LINES = [
  "           <html lang='en'>           ",
  "       <head><title>GUARDIAN</title>    ",
  "    <NextJS version='16' mode='edge'>   ",
  "  <React hooks={['useState','useEffect']}>",
  " <TypeScript strict={true} target='ESNext'>",
  "<Tailwind className='grid-cols-12 gap-6'> ",
  "<FramerMotion animate={{ opacity: 1 }} /> ",
  "<Firebase auth={true} firestore='live' /> ",
  " <Redux store={appStore} dispatch={fn} /> ",
  "  <REST method='GET' status={200} json /> ",
  "    <Git branch='main' commit='HEAD' />   ",
  "       <Vercel deploy='production' />     ",
  "           </html> // LIGHT: 2026       ",
];

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);

  const email = "mn106060@gmail.com";
  const linkedinUrl = "https://www.linkedin.com/in/miguel-navarrete-dev";
  const githubUrl = "https://github.com/mn106060-a11y";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#06080d] text-slate-100 selection:bg-amber-400/30 selection:text-amber-200 overflow-x-hidden">
      {/* Subtle Destiny Starfield & Tactical Grid Background */}
      <div
        className="fixed inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 75% 22%, rgba(56, 189, 248, 0.14), transparent 35%), radial-gradient(circle at 20% 75%, rgba(245, 197, 66, 0.08), transparent 40%), linear-gradient(to right, rgba(148, 163, 184, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.05) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 100% 100%, 64px 64px, 64px 64px",
        }}
      />

      {/* Top Vanguard HUD Navigation */}
      <motion.header
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: SMOOTH_EASE }}
        className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#06080d]/85 backdrop-blur-md"
      >
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            {/* Tricorn-inspired geometric emblem */}
            <span className="w-8 h-8 rounded-md border border-amber-400/50 bg-amber-400/10 flex items-center justify-center text-amber-300 font-mono text-xs font-bold group-hover:bg-amber-400 group-hover:text-slate-950 transition">
              MN
            </span>
            <span className="font-mono text-sm tracking-wider text-slate-200">
              {"<MiguelNavarrete.dev />"}
            </span>
          </a>

          <div className="flex items-center gap-6 text-sm font-medium text-slate-300">
            <a href="#work" className="hover:text-amber-300 transition">
              Work
            </a>
            <a href="#arsenal" className="hover:text-amber-300 transition">
              Tech Stack
            </a>
            <a
              href="#contact"
              className="px-4 py-1.5 rounded-full border border-amber-400/60 bg-amber-400/10 text-amber-300 hover:bg-amber-400 hover:text-slate-950 font-semibold transition"
            >
              Contact
            </a>
          </div>
        </nav>
      </motion.header>

      <main className="relative z-10 max-w-6xl mx-auto px-6">
        {/* HERO SECTION: Bio on Left + Interactive HTML Traveler & Ghost Orb on Right */}
        <section className="py-20 md:py-28 grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: SMOOTH_EASE }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full border border-sky-400/30 bg-sky-400/10 text-sky-300 font-mono text-xs tracking-widest uppercase mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>// CLASS: FRONTEND ENGINEER • FORT WORTH, TX</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
              Hi, I’m{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-sky-300">
                Miguel Navarrete
              </span>
              .
              <br />I build fast, high-craft web applications.
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-lg text-slate-400 leading-relaxed">
              Frontend Software Engineer specializing in{" "}
              <strong className="text-slate-200">React</strong>,{" "}
              <strong className="text-slate-200">Next.js</strong>,{" "}
              <strong className="text-slate-200">TypeScript</strong>, and{" "}
              <strong className="text-slate-200">Tailwind CSS</strong>. I turn complex APIs
              and UI designs into responsive, production-grade digital experiences.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#work"
                className="px-6 py-3 rounded-lg bg-amber-400 text-slate-950 font-bold tracking-wide hover:bg-amber-300 transition shadow-lg shadow-amber-400/20"
              >
                Explore Missions
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 rounded-lg border border-slate-700 bg-slate-900/70 text-slate-200 font-semibold hover:border-sky-400/50 hover:text-white transition inline-flex items-center gap-2"
              >
                <Github className="w-4 h-4" />
                GitHub
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 rounded-lg border border-slate-700 bg-slate-900/70 text-slate-200 font-semibold hover:border-sky-400/50 hover:text-white transition inline-flex items-center gap-2"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </motion.a>
            </div>
          </motion.div>

          {/* Destiny Traveler & Ghost Rendered in Interactive HTML/Code Art */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: SMOOTH_EASE }}
            className="lg:col-span-5 flex flex-col items-center justify-center relative"
          >
            {/* Outer Orbital Director Rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
              className="absolute w-[340px] h-[340px] sm:w-[390px] sm:h-[390px] rounded-full border border-dashed border-sky-400/25 pointer-events-none"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
              className="absolute w-[295px] h-[295px] sm:w-[335px] sm:h-[335px] rounded-full border border-amber-400/20 pointer-events-none"
            />

            {/* The Traveler Sphere Built of HTML Syntax */}
            <motion.div
              whileHover={{ scale: 1.04 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="relative w-[275px] h-[275px] sm:w-[310px] sm:h-[310px] rounded-full overflow-hidden border border-sky-300/40 bg-gradient-to-b from-slate-900 via-[#0a1220] to-[#05070c] shadow-[0_0_70px_rgba(56,189,248,0.22)] flex flex-col items-center justify-center p-4 cursor-crosshair select-none group"
            >
              {/* Atmospheric Glow */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_25%,rgba(255,255,255,0.16),transparent_60%)] pointer-events-none" />

              {/* HTML Code Lines Forming the Sphere */}
              <div className="font-mono text-[9px] sm:text-[10px] leading-[1.35] tracking-tight text-sky-300/80 group-hover:text-amber-300 transition-colors duration-500 text-center whitespace-pre">
                {TRAVELER_CODE_LINES.map((line, idx) => (
                  <div key={idx}>{line}</div>
                ))}
              </div>

              {/* Traveler Bottom Energy Cradle */}
              <div className="absolute bottom-0 inset-x-0 h-14 bg-gradient-to-t from-sky-400/25 via-sky-500/5 to-transparent pointer-events-none" />
            </motion.div>

            {/* Floating Ghost Companion Badge */}
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="mt-5 px-4 py-2 rounded-xl border border-slate-800 bg-slate-900/90 backdrop-blur-md flex items-center gap-3 shadow-xl"
            >
              {/* Mini Ghost Shell Icon */}
              <div className="w-6 h-6 rotate-45 border-2 border-amber-400 bg-slate-950 flex items-center justify-center">
                <div className="-rotate-45 w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
              </div>
              <div className="font-mono text-xs">
                <span className="text-amber-300 font-semibold">GHOST // </span>
                <span className="text-slate-400">Click any mission card below to inspect</span>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* FEATURED MISSIONS (Side-by-Side Phone Mockup + Clickable Dark Showcase Box) */}
        <section id="work" className="py-20 border-t border-slate-800/80">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: SMOOTH_EASE }}
            className="flex flex-wrap items-end justify-between gap-4 mb-16"
          >
            <div>
              <p className="font-mono text-xs tracking-widest uppercase text-amber-400 mb-2">
                // DIRECTOR // SELECTED DEPLOYMENTS
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Featured Projects
              </h2>
            </div>
            <p className="text-sm text-slate-400 font-mono">
              [ CLICK ANY DARK SHOWCASE PANEL TO LAUNCH CASE STUDY ]
            </p>
          </motion.div>

          <div className="space-y-24">
            {PROJECTS.map((project, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, ease: SMOOTH_EASE }}
                  className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center"
                >
                  {/* Mobile Device Frame Preview (Alternates Left / Right) */}
                  <div
                    className={`lg:col-span-4 flex justify-center ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <motion.div
                      whileHover={{ y: -6, rotate: isReversed ? 1 : -1 }}
                      transition={{ type: "spring", stiffness: 250, damping: 20 }}
                      onClick={() => setSelectedProject(project)}
                      className="w-[245px] rounded-[34px] border-[5px] border-slate-800 bg-[#090d16] p-3 shadow-[0_25px_60px_rgba(0,0,0,0.85)] cursor-pointer relative overflow-hidden group"
                    >
                      {/* Phone Speaker Notch */}
                      <div className="w-20 h-3.5 bg-slate-950 rounded-full mx-auto mb-3 border border-slate-800/80" />

                      {/* Phone Inner Screen */}
                      <div
                        className={`rounded-[22px] bg-gradient-to-b ${project.phonePreview.gradient} border border-white/10 p-4 h-[350px] flex flex-col justify-between relative overflow-hidden`}
                      >
                        <div>
                          <div className="flex items-center justify-between text-[10px] font-mono text-slate-300 border-b border-white/10 pb-2">
                            <span className="font-bold tracking-wider">
                              {project.phonePreview.header}
                            </span>
                            <span className="px-1.5 py-0.5 rounded bg-white/10 text-[9px]">
                              LIVE
                            </span>
                          </div>

                          <span
                            className="inline-block mt-4 font-mono text-[9px] tracking-widest uppercase px-2 py-0.5 rounded"
                            style={{
                              backgroundColor: `${project.accent}20`,
                              color: project.accent,
                            }}
                          >
                            {project.phonePreview.tag}
                          </span>

                          <h4 className="mt-3 text-xl font-extrabold text-white leading-snug">
                            {project.phonePreview.headline}
                          </h4>
                          <p className="mt-2 text-xs text-slate-300/80 leading-relaxed">
                            {project.phonePreview.subtext}
                          </p>
                        </div>

                        <div className="space-y-2.5">
                          <div className="h-16 rounded-xl border border-white/10 bg-black/30 p-2.5 flex items-center justify-between">
                            <div className="space-y-1.5">
                              <div className="w-20 h-2 rounded bg-white/30" />
                              <div className="w-14 h-2 rounded bg-white/15" />
                            </div>
                            <span
                              className="w-7 h-7 rounded-full flex items-center justify-center text-slate-950 font-bold text-xs"
                              style={{ backgroundColor: project.accent }}
                            >
                              ↗
                            </span>
                          </div>

                          <div
                            className="w-full py-2 rounded-full text-center font-mono text-[10px] font-bold tracking-wider text-slate-950"
                            style={{ backgroundColor: project.accent }}
                          >
                            {project.phonePreview.cta}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Clickable Dark Showcase Card (Matches Screenshot Style) */}
                  <div
                    className={`lg:col-span-8 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <motion.div
                      whileHover={{ y: -5, scale: 1.01 }}
                      whileTap={{ scale: 0.995 }}
                      transition={{ type: "spring", stiffness: 260, damping: 22 }}
                      onClick={() => setSelectedProject(project)}
                      className="group relative rounded-2xl border border-slate-800 hover:border-amber-400/60 bg-[#0d1017] p-8 sm:p-12 min-h-[340px] flex flex-col justify-end overflow-hidden cursor-pointer shadow-2xl transition-colors"
                    >
                      {/* Angled Oversized Background Watermark Typography */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none select-none absolute -top-4 right-2 sm:right-6 font-black text-4xl sm:text-6xl leading-none tracking-tighter uppercase text-white/[0.04] group-hover:text-white/[0.07] transition-all duration-500 max-w-[360px] text-right"
                      >
                        {project.watermark}
                      </div>

                      {/* Subtle Top-Right Interactive Prompt Badge */}
                      <div className="absolute top-6 right-6 px-3 py-1 rounded-full border border-slate-700/80 bg-slate-900/80 font-mono text-[11px] text-slate-300 group-hover:border-amber-400/60 group-hover:text-amber-300 transition flex items-center gap-1.5">
                        <Sparkles className="w-3 h-3" />
                        <span>Inspect Mission</span>
                      </div>

                      {/* Project Telemetry Header */}
                      <div className="relative z-10">
                        <div className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase mb-3">
                          <span style={{ color: project.accent }} className="font-bold">
                            {project.index}
                          </span>
                          <span className="text-slate-400">{project.category}</span>
                        </div>

                        <h3 className="text-2xl sm:text-4xl font-extrabold text-white group-hover:text-amber-300 transition-colors">
                          {project.title}
                        </h3>

                        <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-300/90 leading-relaxed">
                          {project.shortDesc}
                        </p>

                        {/* Bullet-Separated Tech Row */}
                        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-slate-400">
                          {project.tech.map((item, i) => (
                            <span key={item} className="inline-flex items-center gap-3">
                              {i > 0 && <span className="text-slate-600">•</span>}
                              <span>{item}</span>
                            </span>
                          ))}
                        </div>

                        {/* Action Links (Stop Propagation so direct external links open cleanly) */}
                        <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-wrap items-center gap-6 text-sm font-semibold">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedProject(project);
                            }}
                            className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 transition cursor-pointer"
                          >
                            Case study <ArrowUpRight className="w-4 h-4" />
                          </button>
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-white hover:text-sky-300 transition"
                          >
                            Live site <ArrowUpRight className="w-4 h-4" />
                          </a>
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition"
                          >
                            <Github className="w-4 h-4" />
                            GitHub <ArrowUpRight className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* TECH STACK / GUARDIAN ARSENAL */}
        <section id="arsenal" className="py-20 border-t border-slate-800/80">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: SMOOTH_EASE }}
          >
            <p className="font-mono text-xs tracking-widest uppercase text-sky-400 mb-2">
              // LOADOUT // CORE TECHNOLOGIES
            </p>
            <h2 className="text-3xl font-bold text-white">Tech Stack</h2>
            <p className="mt-2 text-slate-400">
              Languages, frameworks, and cloud tools I use to architect and ship web applications.
            </p>
          </motion.div>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
            {SKILLS.map((skill, index) => {
              const isExotic = skill.tier === "EXOTIC";
              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.03,
                    ease: SMOOTH_EASE,
                  }}
                  whileHover={{ y: -3 }}
                  className={`p-4 rounded-xl border bg-slate-900/60 flex flex-col justify-between ${
                    isExotic
                      ? "border-amber-400/35 hover:border-amber-400"
                      : "border-purple-400/25 hover:border-purple-400/70"
                  } transition-colors`}
                >
                  <span
                    className={`font-mono text-[10px] tracking-widest uppercase ${
                      isExotic ? "text-amber-300" : "text-purple-300"
                    }`}
                  >
                    {skill.tier}
                  </span>
                  <span className="mt-1.5 text-sm font-bold text-slate-100">
                    {skill.name}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* CONTACT / TOWER COMMS */}
        <section id="contact" className="py-20 border-t border-slate-800/80">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: SMOOTH_EASE }}
            className="rounded-2xl border border-slate-800 bg-gradient-to-br from-[#0e131f] to-[#07090f] p-8 sm:p-12 text-center relative overflow-hidden"
          >
            <p className="font-mono text-xs tracking-widest uppercase text-amber-400 mb-3">
              // OPEN CHANNEL // AVAILABLE FOR HIRE
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Let’s Connect</h2>
            <p className="mt-3 max-w-xl mx-auto text-slate-400">
              Looking for a dedicated Frontend Software Engineer? Reach out directly or
              inspect my repositories and profile below.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCopyEmail}
                className="px-6 py-3 rounded-lg bg-amber-400 text-slate-950 font-bold hover:bg-amber-300 transition inline-flex items-center gap-2 cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
                {copied ? "Email Copied!" : `Copy Email (${email})`}
              </motion.button>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-lg border border-slate-700 bg-slate-900 text-slate-200 font-semibold hover:border-sky-400/50 transition inline-flex items-center gap-2"
              >
                <Linkedin className="w-4 h-4" />
                Message on LinkedIn
              </motion.a>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-slate-800/80 py-8 text-center font-mono text-xs text-slate-500">
        © 2026 MIGUEL NAVARRETE // BUILT WITH NEXT.JS, TAILWIND CSS & FRAMER MOTION
      </footer>

      {/* INTERACTIVE MISSION CASE STUDY MODAL (Opens when clicking any dark project box) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.35, ease: SMOOTH_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl border border-amber-400/40 bg-[#0b0f19] p-6 sm:p-8 shadow-[0_0_80px_rgba(0,0,0,0.9)] relative max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
                className="absolute top-5 right-5 w-9 h-9 rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:text-white hover:border-amber-400 flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Header */}
              <div className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase mb-2">
                <span style={{ color: selectedProject.accent }} className="font-bold">
                  MISSION {selectedProject.index}
                </span>
                <span className="text-slate-400">// {selectedProject.category}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white pr-8">
                {selectedProject.title}
              </h3>

              {/* Telemetry Metrics Bar */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                {selectedProject.caseStudy.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-slate-800 bg-slate-900/70 p-3"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {metric.label}
                    </div>
                    <div className="mt-1 text-xs sm:text-sm font-bold text-white">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Mission Objective */}
              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-widest text-amber-300 flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5" /> Mission Objective
                </h4>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {selectedProject.caseStudy.objective}
                </p>
              </div>

              {/* Engineering Highlights */}
              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-widest text-sky-300 flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5" /> Engineering & Architecture
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
                  {selectedProject.caseStudy.architecture.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="text-amber-400 font-mono mt-0.5">▹</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Tags */}
              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-widest text-slate-400 flex items-center gap-2 mb-2.5">
                  <Layers className="w-3.5 h-3.5" /> Loadout Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-md font-mono text-xs bg-slate-900 border border-slate-700 text-slate-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Launch Actions */}
              <div className="mt-8 pt-5 border-t border-slate-800 flex flex-wrap gap-3">
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-lg bg-amber-400 text-slate-950 font-bold text-sm hover:bg-amber-300 transition inline-flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  Launch Live Site
                </a>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-lg border border-slate-700 bg-slate-900 text-white font-semibold text-sm hover:border-sky-400 transition inline-flex items-center gap-2"
                >
                  <Github className="w-4 h-4" />
                  View Source Code
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}