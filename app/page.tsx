"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const PROJECTS = [
  {
    title: "Skinstric AI — Real-Time Skin Analysis Platform",
    description:
      "AI-powered skincare diagnostics app featuring real-time camera capture, base64 image processing, interactive demographic breakdowns, and Framer Motion transitions.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "REST APIs"],
    liveUrl: "https://skinstric-ai-snowy.vercel.app/",
    githubUrl: "https://github.com/mn106060-a11y/skinstric-ai",
    badge: "Featured AI App",
  },
  {
    title: "Summarist — Digital Book & Audio Library",
    description:
      "Full-stack subscription platform with Firebase authentication, Firestore user data, Redux state management, custom audio player controls, and dynamic search.",
    tech: ["Next.js", "Redux", "Firebase", "CSS3"],
    liveUrl: "https://summarist-internship-six.vercel.app",
    githubUrl: "https://github.com/mn106060-a11y/summarist-internship",
    badge: "Full-Stack",
  },
  {
    title: "Ultraverse NFT Marketplace",
    description:
      "Interactive NFT marketplace built with dynamic API routing, skeleton loading states, countdown timers, author profiles, and smooth scroll animations.",
    tech: ["React", "JavaScript (ES6+)", "Axios", "CSS3"],
    liveUrl: "https://ultraverse-nft-marketplace-five.vercel.app",
    githubUrl: "https://github.com/mn106060-a11y/ultraverse-nft-marketplace",
    badge: "Frontend",
  },
];

const SKILLS = [
  "JavaScript (ES6+)",
  "TypeScript",
  "React",
  "Next.js",
  "Redux",
  "Tailwind CSS",
  "HTML5 & CSS3",
  "Firebase",
  "Git & GitHub",
  "REST APIs",
  "Vercel",
];

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

const heroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: SMOOTH_EASE },
  },
};

export default function Portfolio() {
  const [copied, setCopied] = useState(false);
  const email = "mn106060@gmail.com";
  const linkedinUrl = "https://www.linkedin.com/in/miguel-navarrete-dev";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: SMOOTH_EASE }}
        className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md"
      >
        <nav className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="text-lg font-bold tracking-tight text-white">
            Miguel<span className="text-indigo-400">.dev</span>
          </a>
          <div className="flex items-center gap-6 text-sm font-medium text-slate-300">
            <a href="#projects" className="hover:text-white transition">
              Projects
            </a>
            <a href="#skills" className="hover:text-white transition">
              Tech Stack
            </a>
            <a
              href="#contact"
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition"
            >
              Contact
            </a>
          </div>
        </nav>
      </motion.header>

      <main className="flex-1 max-w-5xl mx-auto px-6">
        {/* Hero Section */}
        <motion.section
          variants={heroContainer}
          initial="hidden"
          animate="visible"
          className="py-24 md:py-32 flex flex-col items-start"
        >
          <motion.span
            variants={heroItem}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Open to Frontend & Full-Stack Opportunities
          </motion.span>

          <motion.h1
            variants={heroItem}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight"
          >
            Hi, I’m <span className="text-indigo-400">Miguel Navarrete</span>.
            <br />I build fast, responsive web applications.
          </motion.h1>

          <motion.p
            variants={heroItem}
            className="mt-6 max-w-2xl text-lg text-slate-400 leading-relaxed"
          >
            Frontend Software Engineer based in Fort Worth, TX, specializing in{" "}
            <strong className="text-slate-200">React</strong>,{" "}
            <strong className="text-slate-200">Next.js</strong>,{" "}
            <strong className="text-slate-200">Redux</strong>, and{" "}
            <strong className="text-slate-200">Tailwind CSS</strong>. I focus on turning
            complex APIs and UI designs into clean, accessible user experiences.
          </motion.p>

          <motion.div
            variants={heroItem}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#projects"
              className="px-6 py-3 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-500 transition shadow-lg shadow-indigo-600/20"
            >
              View My Work
            </motion.a>
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="https://github.com/mn106060-a11y"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-lg border border-slate-700 text-slate-200 font-semibold hover:border-slate-500 hover:bg-slate-900 transition"
            >
              GitHub
            </motion.a>
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-lg border border-slate-700 text-slate-200 font-semibold hover:border-slate-500 hover:bg-slate-900 transition"
            >
              LinkedIn
            </motion.a>
          </motion.div>
        </motion.section>

        {/* Projects Section */}
        <section id="projects" className="py-20 border-t border-slate-800/80">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: SMOOTH_EASE }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-white">Featured Projects</h2>
            <p className="mt-2 text-slate-400">
              Production web applications built with modern React and Next.js architectures.
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-1">
            {PROJECTS.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: SMOOTH_EASE,
                }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8 hover:border-indigo-500/50 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                    {project.badge}
                  </span>
                  <div className="flex items-center gap-4 text-sm font-medium">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-400 hover:text-white transition"
                    >
                      Source Code ↗
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-indigo-400 hover:text-indigo-300 transition"
                    >
                      Live Demo ↗
                    </a>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white group-hover:text-indigo-300 transition">
                  {project.title}
                </h3>
                <p className="mt-3 text-slate-400 leading-relaxed">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 rounded-md text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700/70"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Tech Stack Section */}
        <section id="skills" className="py-20 border-t border-slate-800/80">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: SMOOTH_EASE }}
          >
            <h2 className="text-3xl font-bold text-white">Tech Stack</h2>
            <p className="mt-2 text-slate-400">
              Core technologies and tools I use to build and ship web applications.
            </p>
          </motion.div>

          <div className="mt-8 flex flex-wrap gap-3">
            {SKILLS.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.035,
                  ease: SMOOTH_EASE,
                }}
                whileHover={{ y: -2, borderColor: "rgba(99, 102, 241, 0.5)" }}
                className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm font-medium text-slate-200 cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 border-t border-slate-800/80">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: SMOOTH_EASE }}
            className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-8 sm:p-12 text-center"
          >
            <h2 className="text-3xl font-bold text-white">Let’s Connect</h2>
            <p className="mt-3 max-w-xl mx-auto text-slate-400">
              Looking for a dedicated Frontend Engineer? Reach out directly or check out my
              work on GitHub and LinkedIn.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCopyEmail}
                className="px-6 py-3 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-500 transition cursor-pointer"
              >
                {copied ? "Email Copied!" : `Copy Email (${email})`}
              </motion.button>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-lg border border-slate-700 text-slate-200 font-semibold hover:bg-slate-800 transition"
              >
                Message on LinkedIn
              </motion.a>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 py-8 text-center text-sm text-slate-500">
        © 2026 Miguel Navarrete. Built with Next.js & Tailwind CSS.
      </footer>
    </div>
  );
}