"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Briefcase,
  Mail,
  Check,
  X,
  Terminal,
  Sparkles,
  Layers,
  Cpu,
  ExternalLink,
  FastForward,
  Rewind,
} from "lucide-react";

interface Project {
  id: string;
  index: string;
  category: string;
  title: string;
  backdropTitle: string;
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
  backdropPreview: {
    navItems: string[];
    heroTag: string;
    heroHeadline: string;
    cards: { title: string; meta: string; color: string }[];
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
    backdropTitle: "REAL-TIME FACIAL TELEMETRY",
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
    backdropPreview: {
      navItems: ["SKINSTRIC", "INTRO", "ANALYSIS", "DEMOGRAPHICS"],
      heroTag: "A.I. SKIN DIAGNOSTICS",
      heroHeadline: "Sophisticated skincare.",
      cards: [
        { title: "Age Prediction", meta: "20–29 • 94% CONF", color: "#38bdf8" },
        { title: "Gender Metric", meta: "MALE • 98% CONF", color: "#0ea5e9" },
        { title: "Ethnicity Index", meta: "HISPANIC • 91% CONF", color: "#22d3ee" },
        { title: "Base64 Capture", meta: "LIVE WEBCAM READY", color: "#0284c7" },
      ],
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
    backdropTitle: "GAIN MORE KNOWLEDGE IN LESS TIME",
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
    backdropPreview: {
      navItems: ["SUMMARIST", "FOR YOU", "MY LIBRARY", "SETTINGS"],
      heroTag: "SELECTED JUST FOR YOU",
      heroHeadline: "Atomic Habits • 15 min Audio",
      cards: [
        { title: "The Lean Startup", meta: "ERIC RIES • 14 MIN", color: "#f5c542" },
        { title: "Deep Work", meta: "CAL NEWPORT • 16 MIN", color: "#eab308" },
        { title: "Zero to One", meta: "PETER THIEL • 12 MIN", color: "#fbbf24" },
        { title: "Can't Hurt Me", meta: "DAVID GOGGINS • 18 MIN", color: "#d97706" },
      ],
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
    backdropTitle: "EXPLORE COLLECT SELL DIGITAL ASSETS",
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
    backdropPreview: {
      navItems: ["ULTRAVERSE", "EXPLORE", "COLLECTIONS", "AUTHORS"],
      heroTag: "HOT COLLECTIONS // LIVE",
      heroHeadline: "Digital Art & Rare Collectibles",
      cards: [
        { title: "Pinky Ocean #402", meta: "3.08 ETH • 04H 19M", color: "#a78bfa" },
        { title: "Deep Sea Phantasy", meta: "1.45 ETH • 02H 51M", color: "#8b5cf6" },
        { title: "Rainbow Style", meta: "2.10 ETH • 06H 12M", color: "#6366f1" },
        { title: "Two Tigers #19", meta: "4.25 ETH • 01H 08M", color: "#c084fc" },
      ],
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

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * LEMMiNO "Shouting at Stars" Inspired Interactive Spiral Galaxy & Pulsar Map
 */
function GalacticPulsarCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [reverseTime, setReverseTime] = useState(false);
  const reverseRef = useRef(false);

  useEffect(() => {
    reverseRef.current = reverseTime;
  }, [reverseTime]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = 460;
    const height = 400;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Generate 1,100 spiral galaxy star particles across 4 logarithmic arms
    const stars: {
      radius: number;
      baseAngle: number;
      speed: number;
      size: number;
      alpha: number;
      hue: number;
    }[] = [];

    const numStars = 1100;
    const arms = 4;
    for (let i = 0; i < numStars; i++) {
      const armIndex = i % arms;
      const distRatio = Math.pow(Math.random(), 0.72);
      const radius = 12 + distRatio * 175;
      const armOffset = (armIndex / arms) * Math.PI * 2;
      const spiralTwist = distRatio * 3.4;
      const scatter = (Math.random() - 0.5) * (0.45 + distRatio * 0.55);
      stars.push({
        radius,
        baseAngle: armOffset + spiralTwist + scatter,
        speed: 0.0022 + (1 - distRatio) * 0.0028,
        size: Math.random() < 0.14 ? 2.1 : 1.15,
        alpha: 0.25 + Math.random() * 0.7,
        hue: Math.random() < 0.75 ? 205 : 192, // Deep LEMMiNO cobalt & cyan blues
      });
    }

    // Pioneer/Voyager Pulsar Vector Map rays (relative to origin)
    const pulsarRays = [
      { angle: -0.62, length: 138, label: "" },
      { angle: -2.42, length: 58, label: "" },
      { angle: 2.35, length: 64, label: "" },
      { angle: 1.48, length: 78, label: "" },
      { angle: 0.04, length: 92, label: "PULSAR" },
      { angle: -0.18, length: 52, label: "" },
    ];

    let simYear = 3146;
    let sunAngle = 2.65;
    let mapAngle = 2.65;

    const cx = width * 0.55;
    const cy = height * 0.48;
    const tilt = 0.54; // Isometric galaxy tilt

    const render = () => {
      const dir = reverseRef.current ? -1 : 1;
      simYear += dir * 18420;
      if (simYear < 3146) simYear = 3146;

      // Clear background with deep cosmic indigo-black
      ctx.fillStyle = "#060812";
      ctx.fillRect(0, 0, width, height);

      // Galactic core ambient glow
      const coreGlow = ctx.createRadialGradient(cx, cy, 4, cx, cy, 155);
      coreGlow.addColorStop(0, "rgba(56, 189, 248, 0.34)");
      coreGlow.addColorStop(0.35, "rgba(29, 78, 216, 0.16)");
      coreGlow.addColorStop(1, "rgba(6, 8, 18, 0)");
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, 155, 0, Math.PI * 2);
      ctx.fill();

      // Draw spiral galaxy particles
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.baseAngle += s.speed * dir;
        const x = cx + Math.cos(s.baseAngle) * s.radius;
        const y = cy + Math.sin(s.baseAngle) * s.radius * tilt;

        ctx.fillStyle = `hsla(${s.hue}, 92%, 64%, ${s.alpha})`; ctx.beginPath(); ctx.arc(x, y, s.size, 0, Math.PI * 2); ctx.fill(); }  // Orbit the Sun & nearby bright stars around the galactic center sunAngle += 0.0031 * dir; // Map reference origin drifts slightly over millions of years just like LEMMiNO's simulation mapAngle += 0.0022 * dir;  const sunOrbitR = 96; const sunX = cx + Math.cos(sunAngle) * sunOrbitR; const sunY = cy + Math.sin(sunAngle) * sunOrbitR * tilt;  const mapX = cx + Math.cos(mapAngle) * sunOrbitR; const mapY = cy + Math.sin(mapAngle) * sunOrbitR * tilt;  // Draw nearby bright stellar cluster around SUN const companions = [ { dx: -14, dy: 9, r: 2.2 }, { dx: 18, dy: -7, r: 2.0 }, { dx: 11, dy: 14, r: 1.8 }, { dx: -22, dy: -11, r: 1.7 }, ]; companions.forEach((c) => { ctx.fillStyle = "rgba(224, 242, 254, 0.85)"; ctx.beginPath(); ctx.arc(sunX + c.dx, sunY + c.dy, c.r, 0, Math.PI * 2); ctx.fill(); });  // Draw Pioneer/Voyager Pulsar Triangulation Lines ctx.save(); ctx.strokeStyle = "rgba(94, 234, 212, 0.78)"; ctx.lineWidth = 1.15;  pulsarRays.forEach((ray) => { const endX = mapX + Math.cos(ray.angle) * ray.length; const endY = mapY + Math.sin(ray.angle) * ray.length * 0.78;  ctx.beginPath(); ctx.moveTo(mapX, mapY); ctx.lineTo(endX, endY); ctx.stroke();  // Pulsar endpoint ring ctx.fillStyle = "#060812"; ctx.beginPath(); ctx.arc(endX, endY, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();  if (ray.label) { ctx.fillStyle = "rgba(226, 232, 240, 0.9)"; ctx.font = "600 9px ui-monospace, SFMono-Regular, Menlo, monospace"; ctx.fillText(ray.label, endX - 16, endY + 13); } }); ctx.restore();  // Draw glowing SUN beacon const sunHalo = ctx.createRadialGradient(sunX, sunY, 1, sunX, sunY, 16); sunHalo.addColorStop(0, "rgba(255, 255, 255, 1)"); sunHalo.addColorStop(0.4, "rgba(125, 211, 252, 0.65)"); sunHalo.addColorStop(1, "rgba(56, 189, 248, 0)"); ctx.fillStyle = sunHalo; ctx.beginPath(); ctx.arc(sunX, sunY, 16, 0, Math.PI * 2); ctx.fill();  ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(sunX, sunY, 3.4, 0, Math.PI * 2); ctx.fill();  // "SUN" HUD Label ctx.fillStyle = "#ffffff"; ctx.font = "700 10px ui-monospace, SFMono-Regular, Menlo, monospace"; ctx.fillText("SUN", sunX - 10, sunY - 10);  // Top-Left "YEAR" Telemetry Counter (LEMMiNO style) ctx.fillStyle = "rgba(241, 245, 249, 0.92)"; ctx.font = "700 12px ui-monospace, SFMono-Regular, Menlo, monospace"; ctx.fillText(`YEAR  ${Math.floor(simYear)}`, 18, 26);

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div className="relative rounded-2xl border border-sky-400/25 bg-[#060812] p-2 shadow-[0_0_70px_rgba(37,99,235,0.22)] overflow-hidden">
      <canvas
        ref={canvasRef}
        className="w-full max-w-[460px] h-auto rounded-xl block"
      />

      {/* Interactive Time-Direction Control (Matches Fast-Forward / Rewind HUD in Video) */}
      <button
        type="button"
        onClick={() => setReverseTime((prev) => !prev)}
        title="Toggle Galactic Orbit Direction"
        className="absolute top-4 right-4 px-2.5 py-1.5 rounded-lg border border-sky-400/30 bg-slate-950/80 text-sky-300 hover:border-amber-400 hover:text-amber-300 font-mono text-[10px] inline-flex items-center gap-1.5 backdrop-blur-md transition cursor-pointer"
      >
        {reverseTime ? (
          <>
            <Rewind className="w-3.5 h-3.5" />
            <span>REWIND</span>
          </>
        ) : (
          <>
            <FastForward className="w-3.5 h-3.5" />
            <span>ORBIT</span>
          </>
        )}
      </button>

      {/* Bottom Telemetry Caption */}
      <div className="px-3 py-2 flex items-center justify-between font-mono text-[10px] text-slate-400 border-t border-slate-800/70">
        <span className="text-sky-300">PIONEER PULSAR MAP // MILKY WAY</span>
        <span>SOLAR APEX DRIFT</span>
      </div>
    </div>
  );
}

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
      {/* Subtle Cosmic Grid Background */}
      <div
        className="fixed inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 75% 22%, rgba(56, 189, 248, 0.14), transparent 35%), radial-gradient(circle at 20% 75%, rgba(245, 197, 66, 0.08), transparent 40%), linear-gradient(to right, rgba(148, 163, 184, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.05) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 100% 100%, 64px 64px, 64px 64px",
        }}
      />

      {/* Top HUD Navigation */}
      <motion.header
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: SMOOTH_EASE }}
        className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#06080d]/85 backdrop-blur-md"
      >
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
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
        {/* HERO SECTION: Bio on Left + LEMMiNO Spiral Galaxy Pulsar Map on Right */}
        <section className="py-20 md:py-28 grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: SMOOTH_EASE }}
            className="lg:col-span-6 flex flex-col items-start"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full border border-sky-400/30 bg-sky-400/10 text-sky-300 font-mono text-xs tracking-widest uppercase mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>// FRONTEND SOFTWARE ENGINEER • FORT WORTH, TX</span>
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
                Explore Projects
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 rounded-lg border border-slate-700 bg-slate-900/70 text-slate-200 font-semibold hover:border-sky-400/50 hover:text-white transition inline-flex items-center gap-2"
              >
                <Code2 className="w-4 h-4" />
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
                <Briefcase className="w-4 h-4" />
                LinkedIn
              </motion.a>
            </div>
          </motion.div>

          {/* Right Side: Live Spiral Galaxy & Pulsar Triangulation Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: SMOOTH_EASE }}
            className="lg:col-span-6 flex justify-center"
          >
            <GalacticPulsarCanvas />
          </motion.div>
        </section>

        {/* FEATURED PROJECTS (Hover-Reveal Dark Showcase Boxes + Mobile Mockups) */}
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
                // SELECTED DEPLOYMENTS
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Featured Projects
              </h2>
            </div>
            <p className="text-sm text-slate-400 font-mono">
              [ HOVER OR CLICK ANY DARK CARD TO INSPECT ]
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
                  {/* Mobile Device Mockup (Alternates Left / Right) */}
                  <div
                    className={`lg:col-span-4 flex justify-center ${ isReversed ? "lg:order-2" : "lg:order-1" }`} > <motion.div whileHover={{ y: -6, rotate: isReversed ? 1 : -1 }} transition={{ type: "spring", stiffness: 250, damping: 20 }} onClick={() => setSelectedProject(project)} className="w-[245px] rounded-[34px] border-[5px] border-slate-800 bg-[#090d16] p-3 shadow-[0_25px_60px_rgba(0,0,0,0.85)] cursor-pointer relative overflow-hidden" > <div className="w-20 h-3.5 bg-slate-950 rounded-full mx-auto mb-3 border border-slate-800/80" />  <div className={`rounded-[22px] bg-gradient-to-b ${project.phonePreview.gradient} border border-white/10 p-4 h-[350px] flex flex-col justify-between relative overflow-hidden`}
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
                              backgroundColor: `${project.accent}20`, color: project.accent, }} > {project.phonePreview.tag} </span>  <h4 className="mt-3 text-xl font-extrabold text-white leading-snug"> {project.phonePreview.headline} </h4> <p className="mt-2 text-xs text-slate-300/80 leading-relaxed"> {project.phonePreview.subtext} </p> </div>  <div className="space-y-2.5"> <div className="h-16 rounded-xl border border-white/10 bg-black/30 p-2.5 flex items-center justify-between"> <div className="space-y-1.5"> <div className="w-20 h-2 rounded bg-white/30" /> <div className="w-14 h-2 rounded bg-white/15" /> </div> <span className="w-7 h-7 rounded-full flex items-center justify-center text-slate-950 font-bold text-xs" style={{ backgroundColor: project.accent }} > ↗ </span> </div>  <div className="w-full py-2 rounded-full text-center font-mono text-[10px] font-bold tracking-wider text-slate-950" style={{ backgroundColor: project.accent }} > {project.phonePreview.cta} </div> </div> </div> </motion.div> </div>  {/* Dark Showcase Card with Hover-Reveal Backdrop & Smooth Info Slide-Up */} <div className={`lg:col-span-8 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <motion.div
                      whileHover={{ y: -6 }}
                      whileTap={{ scale: 0.995 }}
                      transition={{ type: "spring", stiffness: 260, damping: 22 }}
                      onClick={() => setSelectedProject(project)}
                      className="group relative rounded-2xl border border-slate-800 hover:border-amber-400/60 bg-[#0b0e15] p-8 sm:p-11 min-h-[370px] flex flex-col justify-end overflow-hidden cursor-pointer shadow-2xl transition-colors duration-500"
                    >
                      {/* Animated App UI Backdrop Layer (Zooms & Brightens on Hover) */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none select-none absolute inset-0 p-6 sm:p-8 flex flex-col justify-between opacity-25 scale-100 group-hover:opacity-60 group-hover:scale-[1.04] transition-all duration-700 ease-out"
                      >
                        {/* Mock Browser Top Bar */}
                        <div>
                          <div className="flex items-center justify-between border-b border-white/10 pb-3 text-[10px] font-mono text-slate-300">
                            <div className="flex items-center gap-4">
                              {project.backdropPreview.navItems.map((nav, i) => (
                                <span
                                  key={nav}
                                  className={i === 0 ? "font-bold text-white" : "text-slate-400"}
                                >
                                  {nav}
                                </span>
                              ))}
                            </div>
                            <span
                              className="px-2 py-0.5 rounded text-[9px] font-bold text-slate-950"
                              style={{ backgroundColor: project.accent }}
                            >
                              LIVE APP
                            </span>
                          </div>

                          <div className="mt-4">
                            <div
                              className="font-mono text-[10px] tracking-widest uppercase"
                              style={{ color: project.accent }}
                            >
                              {project.backdropPreview.heroTag}
                            </div>
                            <div className="mt-1 text-2xl sm:text-3xl font-black tracking-tight text-white/70">
                              {project.backdropPreview.heroHeadline}
                            </div>
                          </div>
                        </div>

                        {/* Bottom Mini Feature Cards Row (Matches Screenshot Thumbnail Strip) */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
                          {project.backdropPreview.cards.map((card) => (
                            <div
                              key={card.title}
                              className="rounded-lg border border-white/10 bg-slate-900/90 p-3 backdrop-blur-sm"
                            >
                              <div
                                className="w-6 h-1 rounded-full mb-2"
                                style={{ backgroundColor: card.color }}
                              />
                              <div className="text-xs font-bold text-white truncate">
                                {card.title}
                              </div>
                              <div className="mt-0.5 font-mono text-[9px] text-slate-400 truncate">
                                {card.meta}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Dark Gradient Scrim Over Backdrop (Softens slightly on Hover so UI shines through) */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090c13] via-[#090c13]/90 to-[#090c13]/55 group-hover:via-[#090c13]/82 group-hover:to-[#090c13]/35 transition-all duration-500"
                      />

                      {/* Top-Right Hover Status Pill */}
                      <div className="absolute top-6 right-6 z-20 px-3 py-1 rounded-full border border-slate-700/80 bg-slate-950/85 font-mono text-[11px] text-slate-300 group-hover:border-amber-400/70 group-hover:text-amber-300 transition flex items-center gap-1.5">
                        <Sparkles className="w-3 h-3" />
                        <span>Case Study</span>
                      </div>

                      {/* Foreground Project Info (Glides Up Smoothly on Hover) */}
                      <div className="relative z-10 transform translate-y-1 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                        <div className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase mb-2.5">
                          <span style={{ color: project.accent }} className="font-bold">
                            {project.index}
                          </span>
                          <span className="text-slate-400">|</span>
                          <span className="text-slate-300">{project.category}</span>
                        </div>

                        <h3 className="text-2xl sm:text-4xl font-extrabold text-white group-hover:text-amber-300 transition-colors duration-300">
                          {project.title}
                        </h3>

                        <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-300 leading-relaxed">
                          {project.shortDesc}
                        </p>

                        {/* Tech Bullets */}
                        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-slate-400">
                          {project.tech.map((item, i) => (
                            <span key={item} className="inline-flex items-center gap-3">
                              {i > 0 && <span className="text-slate-600">•</span>}
                              <span>{item}</span>
                            </span>
                          ))}
                        </div>

                        {/* Action Links */}
                        <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-6 text-sm font-semibold">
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
                            <Code2 className="w-4 h-4" />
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

        {/* TECH STACK */}
        <section id="arsenal" className="py-20 border-t border-slate-800/80">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: SMOOTH_EASE }}
          >
            <p className="font-mono text-xs tracking-widest uppercase text-sky-400 mb-2">
              // CORE TECHNOLOGIES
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

        {/* CONTACT */}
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
                <Briefcase className="w-4 h-4" />
                Message on LinkedIn
              </motion.a>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-slate-800/80 py-8 text-center font-mono text-xs text-slate-500">
        © 2026 MIGUEL NAVARRETE // BUILT WITH NEXT.JS, TAILWIND CSS & FRAMER MOTION
      </footer>

      {/* INTERACTIVE CASE STUDY MODAL */}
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
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
                className="absolute top-5 right-5 w-9 h-9 rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:text-white hover:border-amber-400 flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase mb-2">
                <span style={{ color: selectedProject.accent }} className="font-bold">
                  PROJECT {selectedProject.index}
                </span>
                <span className="text-slate-400">// {selectedProject.category}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white pr-8">
                {selectedProject.title}
              </h3>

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

              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-widest text-amber-300 flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5" /> Project Objective
                </h4>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {selectedProject.caseStudy.objective}
                </p>
              </div>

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

              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-widest text-slate-400 flex items-center gap-2 mb-2.5">
                  <Layers className="w-3.5 h-3.5" /> Tech Stack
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
                  <Code2 className="w-4 h-4" />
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