"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";

/* ------------------------------------------------------------------ */
/*  Scramble/decrypt text — resolves from noise into the real string    */
/* ------------------------------------------------------------------ */
function ScrambleText({ text }: { text: string }) {
  const [display, setDisplay] = useState(text);
  const glyphs = "!<>-_\\/[]{}—=+*^?#01";

  useEffect(() => {
    let frame = 0;
    const totalFrames = 16;
    const id = setInterval(() => {
      frame++;
      setDisplay(
        text
          .split("")
          .map((char, i) => {
            if (char === " ") return " ";
            const revealAt = (i / text.length) * totalFrames * 0.7;
            if (frame >= revealAt + totalFrames * 0.3) return char;
            return glyphs[Math.floor(Math.random() * glyphs.length)];
          })
          .join("")
      );
      if (frame >= totalFrames) clearInterval(id);
    }, 28);
    return () => clearInterval(id);
  }, [text]);

  return <span className="font-mono">{display}</span>;
}

/* ------------------------------------------------------------------ */
/*  Letter-by-letter rise-in for the big heading                       */
/* ------------------------------------------------------------------ */
function RevealLine({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span className="inline-block overflow-hidden align-bottom">
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{
            duration: 0.6,
            delay: delay + i * 0.035,
            ease: [0.16, 1, 0.3, 1] as const,
          }}
        >
          {ch === " " ? "\u00A0" : ch}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  const titles = [
    "Full-Stack Developer",
    "Java & Spring Boot Specialist",
    "Fresh Graduate",
    "MERN & Java Stack Developer",
    "Building Scalable Apps",
  ];
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [titles.length]);

  const techCategories = [
    {
      name: "Frontend",
      skills: ["TypeScript", "React.js", "Next.js", "Tailwind CSS", "HTML", "CSS", "JavaScript"],
    },
    {
      name: "Backend & Databases",
      skills: ["Java", "Spring Boot", "Node.js", "Express.js", "REST APIs", "MongoDB", "MySQL", "PostgreSQL"],
    },
    {
      name: "Full Stack & Concepts",
      skills: ["MERN Stack", "Spring MVC", "Microservices", "OOP", "Authentication", "CRUD Apps", "Database Management"],
    },
  ];

  /* -------------------- 3D magnetic tilt + glare -------------------- */
  const cardRef = useRef<HTMLDivElement>(null);
  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const springCfg = { stiffness: 150, damping: 18, mass: 0.6 };
  const rotateX = useSpring(useTransform(mvY, [-0.5, 0.5], [12, -12]), springCfg);
  const rotateY = useSpring(useTransform(mvX, [-0.5, 0.5], [-12, 12]), springCfg);
  const glareX = useTransform(mvX, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(mvY, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mvX.set((e.clientX - rect.left) / rect.width - 0.5);
    mvY.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleMouseLeave = () => {
    mvX.set(0);
    mvY.set(0);
  };

  /* -------------------- periodic badge-scanner sweep -------------------- */
  const [scanning, setScanning] = useState(false);
  useEffect(() => {
    const id = setInterval(() => setScanning((s) => !s), 3200);
    return () => clearInterval(id);
  }, []);

  const containerStagger = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.06, delayChildren: 0.9 },
    },
  };
  const tagVariant = {
    hidden: { opacity: 0, y: 8, scale: 0.85 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const } },
  };

  return (
    <section className="relative z-10 w-full max-w-7xl mx-auto min-h-screen flex flex-col justify-center px-6 sm:px-12 py-20 overflow-hidden">
      {/* Ambient drifting grid, purely decorative */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "42px 42px",
        }}
        initial={{ backgroundPosition: "0px 0px" }}
        animate={{ backgroundPosition: ["0px 0px", "42px 42px"] }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
      />

      {/* Grid Container for Wide Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
        
        {/* Left Column: Text Details (Spans 7 columns on large screens) */}
        <div className="lg:col-span-7 space-y-6 text-left relative z-10">
          {/* Available Badge with radar ping */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs tracking-wider uppercase"
          >
            <span className="relative flex w-2 h-2">
              <motion.span
                className="absolute inline-flex h-full w-full rounded-full bg-emerald-400"
                animate={{ scale: [1, 2.6], opacity: [0.6, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
              />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            AVAILABLE FOR WORK
          </motion.div>

          {/* Main Heading — letter rise-in */}
          <div className="space-y-1">
            <h1 className="text-5xl sm:text-7xl xl:text-8xl font-black tracking-tight text-white leading-none">
              <RevealLine text="Full-Stack" delay={0.1} />
            </h1>
            <h1 className="text-5xl sm:text-7xl xl:text-8xl font-black tracking-tight text-white/90 leading-none">
              <RevealLine text="Developer" delay={0.4} />
            </h1>
          </div>

          {/* Scramble-decrypt subtitle */}
          <div className="h-8 flex items-center">
            <AnimatePresence mode="wait">
              <motion.span
                key={currentTitleIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="text-lg sm:text-xl font-medium text-gray-400"
              >
                <ScrambleText text={titles[currentTitleIndex]} />
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Bio Description */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="text-gray-400 max-w-2xl text-sm sm:text-base leading-relaxed"
          >
            Building modern, responsive, and user-focused web applications from frontend interfaces to scalable backend systems using Node.js and Java Spring Boot. I enjoy transforming ideas into clean, functional, and engaging digital experiences while continuously learning new technologies.
          </motion.p>

          {/* Categorized Tech Stack Badges — staggered entrance */}
          <motion.div
            className="space-y-4 pt-2 max-w-2xl"
            variants={containerStagger}
            initial="hidden"
            animate="show"
          >
            {techCategories.map((cat) => (
              <div key={cat.name} className="space-y-1.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 block">
                  {cat.name}
                </span>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((tech) => (
                    <motion.span
                      key={tech}
                      variants={tagVariant}
                      whileHover={{ y: -2, borderColor: "rgba(52,211,153,0.5)", color: "#fff" }}
                      className="px-3 py-1 text-xs font-mono text-gray-300 rounded-md bg-white/5 border border-white/10 transition-colors"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Footer Subtext */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.6 }}
            className="pt-4 text-xs text-gray-500 space-y-1 font-mono"
          >
            <p>✦ Explore my work below</p>
            <p>✦ Open to full-time &amp; freelance opportunities</p>
          </motion.div>
        </div>

        {/* Right Column: ID Badge Component (Spans 5 columns on large screens) */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end items-center w-full z-10" style={{ perspective: 1000 }}>
          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative w-full max-w-sm sm:w-80 h-[420px] glass-card rounded-2xl p-5 border border-white/10 shadow-2xl flex flex-col items-center justify-between cursor-pointer overflow-hidden bg-neutral-900/80"
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* Moving glare/sheen that tracks the cursor */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-20"
              style={{
                background: useTransform(
                  [glareX, glareY],
                  ([gx, gy]) =>
                    `radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.18), transparent 45%)`
                ),
              }}
            />

            {/* Lanyard Strap Link */}
            <motion.div
              className="absolute -top-12 left-1/2 -translate-x-1/2 flex flex-col items-center origin-top"
              style={{ rotateZ: useTransform(mvX, [-0.5, 0.5], [-6, 6]) }}
            >
              <div className="w-8 h-4 bg-gray-800 rounded-t-lg border border-white/20" />
              <div className="w-12 h-1 bg-white/30" />
              <div className="w-4 h-8 bg-black/60 border-x border-white/10" />
            </motion.div>

            {/* ID Card Header */}
            <div className="w-full flex justify-between items-center text-[10px] font-mono text-gray-400 border-b border-white/10 pb-2 z-10">
              <span>FULLSTACK CARD</span>
              <motion.span
                animate={scanning ? { opacity: [1, 0.2, 1] } : { opacity: 1 }}
                transition={{ duration: 0.6 }}
                className={scanning ? "text-emerald-400 font-bold" : ""}
              >
                {scanning ? "SCANNING" : "01"}
              </motion.span>
            </div>

            {/* ID Card Image Frame with scan sweep */}
            <div className="relative w-full h-64 rounded-xl overflow-hidden border border-white/10 bg-black/50 my-2 group z-10">
              <img
                src="https://github.com/PASINDU311.png"
                alt="Profile"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
              />
              <AnimatePresence>
                {scanning && (
                  <motion.div
                    key="scanline"
                    initial={{ top: "0%", opacity: 0 }}
                    animate={{ top: "100%", opacity: [0, 1, 1, 0] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.1, ease: "easeInOut" }}
                    className="absolute left-0 right-0 h-8 -mt-4"
                    style={{
                      background:
                        "linear-gradient(to bottom, transparent, rgba(52,211,153,0.55), transparent)",
                      boxShadow: "0 0 12px 2px rgba(52,211,153,0.5)",
                    }}
                  />
                )}
              </AnimatePresence>
              {/* corner brackets, like a viewfinder */}
              <div className="absolute inset-2 border border-emerald-400/0 group-hover:border-emerald-400/40 rounded-lg transition-colors duration-300 pointer-events-none" />
            </div>

            {/* ID Card Footer */}
            <div className="w-full text-center space-y-1 pt-2 border-t border-white/10 z-10">
              <p className="text-xs font-bold tracking-widest text-white uppercase">PASINDU GIMHAN</p>
              <p className="text-[10px] text-gray-400 font-mono">ID: 2026-DEV-09</p>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}