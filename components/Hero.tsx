"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Hero() {
  const titles = ["Junior Programmer", "Fresh Graduate", "Happy coding"];
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitleIndex((prevIndex) => (prevIndex + 1) % titles.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [titles.length]);

  return (
    <section className="relative z-10 w-full max-w-5xl mx-auto min-h-[80vh] flex flex-col md:flex-row items-center justify-between px-6 py-12 gap-10">
      {/* Left Column: Text Details */}
      <div className="flex-1 space-y-6 text-left">
        {/* Available Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs tracking-wider uppercase">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          AVAILABLE FOR WORK
        </div>

        {/* Main Heading */}
        <div className="space-y-1">
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-none">
            Frontend
          </h1>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white/90 leading-none">
            Developer
          </h1>
        </div>

        {/* Animated Subtitle Badge */}
        <div className="h-8 flex items-center">
          <motion.span
            key={currentTitleIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="text-lg font-medium text-gray-400"
          >
            {titles[currentTitleIndex]}
          </motion.span>
        </div>

        {/* Short Bio (Indonesian/English Description from Video style) */}
        <p className="text-gray-400 max-w-md text-sm leading-relaxed">
          Creating modern web apps with clean, responsive, and elegant UI designs. Turning complex code into engaging user experiences.
        </p>

        {/* Tech Stack Badges */}
        <div className="flex flex-wrap gap-2 pt-2">
          {["TypeScript", "React.js", "Tailwind"].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-mono text-gray-300 rounded-md bg-white/5 border border-white/10"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Footer Subtext */}
        <div className="pt-4 text-xs text-gray-500 space-y-1">
          <p>✦ explore my work below</p>
          <p>✦ open to full-time & freelance opportunities</p>
        </div>
      </div>

      {/* Right Column: ID Badge Component */}
      <div className="flex-1 flex justify-center items-center w-full">
        <motion.div
          className="relative w-64 h-96 glass-card rounded-2xl p-4 border border-white/10 shadow-2xl flex flex-col items-center justify-between cursor-pointer"
          whileHover={{ rotate: [-1, 2, -1], transition: { repeat: Infinity, duration: 2 } }}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {/* Lanyard Strap Link */}
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex flex-col items-center">
            <div className="w-8 h-4 bg-gray-800 rounded-t-lg border border-white/20" />
            <div className="w-12 h-1 bg-white/30" />
            <div className="w-4 h-8 bg-black/60 border-x border-white/10" />
          </div>

          {/* ID Card Header */}
          <div className="w-full flex justify-between items-center text-[10px] font-mono text-gray-400 border-b border-white/10 pb-2">
            <span>SD CARD</span>
            <span>01</span>
          </div>

          {/* ID Card Image Frame */}
          <div className="relative w-full h-56 rounded-xl overflow-hidden border border-white/10 bg-black/50 my-2 group">
            {/* Oya ge photo එක public folder එකට දාලා /profile.jpg විදිහට path එක වෙනස් කරගන්න puluwan */}
            <div className="w-full h-full bg-gradient-to-tr from-gray-900 to-gray-800 flex items-center justify-center text-gray-500">
              <span className="text-xs font-mono">[ Profile Image ]</span>
            </div>
          </div>

          {/* ID Card Footer */}
          <div className="w-full text-center space-y-1 pt-1 border-t border-white/10">
            <p className="text-xs font-bold tracking-widest text-white uppercase">M. RIFQI</p>
            <p className="text-[10px] text-gray-400 font-mono">ID: 2026-DEV-09</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}