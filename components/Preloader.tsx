"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAME = "PASINDU GIMHAN";
const TAGLINE = "Crafting Digital Experiences";

// Circular progress ring math
const RADIUS = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export default function Preloader({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2400; // ms
    const start = performance.now();
    let raf: number;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const pct = Math.round(easeOutCubic(t) * 100);
      setProgress(pct);

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setIsLoading(false), 350);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const offset = CIRCUMFERENCE - (progress / 100) * CIRCUMFERENCE;

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <React.Fragment key="preloader">
            {/* Split curtain panels */}
            <motion.div
              key="curtain-left"
              exit={{ x: "-100%" }}
              transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}
              className="fixed inset-y-0 left-0 z-[9999] w-1/2 bg-[#050505]"
            />
            <motion.div
              key="curtain-right"
              exit={{ x: "100%" }}
              transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}
              className="fixed inset-y-0 right-0 z-[9999] w-1/2 bg-[#050505]"
            />

            {/* Content layer */}
            <motion.div
              key="preloader-content"
              exit={{ opacity: 0, scale: 1.06, filter: "blur(14px)" }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="fixed inset-0 z-[10000] flex items-center justify-center overflow-hidden text-white"
            >
              {/* Ambient background */}
              <div className="pointer-events-none absolute inset-0">
                <motion.div
                  animate={{
                    x: ["-10%", "10%", "-10%"],
                    y: ["-5%", "8%", "-5%"],
                  }}
                  transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/20 blur-[100px]"
                />
                <div
                  className="absolute inset-0 opacity-[0.07]"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                    maskImage:
                      "radial-gradient(ellipse at center, black 40%, transparent 75%)",
                    WebkitMaskImage:
                      "radial-gradient(ellipse at center, black 40%, transparent 75%)",
                  }}
                />
              </div>

              {/* HUD corner brackets */}
              {[
                "top-8 left-8 border-t border-l",
                "top-8 right-8 border-t border-r",
                "bottom-8 left-8 border-b border-l",
                "bottom-8 right-8 border-b border-r",
              ].map((pos, i) => (
                <motion.span
                  key={pos}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.4 }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                  className={`absolute h-6 w-6 border-emerald-400/60 ${pos}`}
                />
              ))}

              {/* Center stack */}
              <div className="relative flex flex-col items-center gap-6">
                {/* Circular progress ring */}
                <div className="relative flex h-36 w-36 items-center justify-center">
                  <svg className="absolute inset-0 -rotate-90" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r={RADIUS}
                      fill="none"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="1.5"
                    />
                    {/* 🚀 initial={{ strokeDashoffset: CIRCUMFERENCE }} එකතු කළා */}
                    <motion.circle
                      cx="60"
                      cy="60"
                      r={RADIUS}
                      fill="none"
                      stroke="url(#ringGradient)"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeDasharray={CIRCUMFERENCE}
                      initial={{ strokeDashoffset: CIRCUMFERENCE }}
                      animate={{ strokeDashoffset: offset }}
                      transition={{ ease: "linear", duration: 0.1 }}
                    />
                    <defs>
                      <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#34d399" />
                        <stop offset="100%" stopColor="#a7f3d0" />
                      </linearGradient>
                    </defs>
                  </svg>

                  <motion.span
                    key={progress}
                    initial={{ opacity: 0.6, y: 2 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.15 }}
                    className="font-mono text-3xl font-semibold tabular-nums"
                  >
                    {progress}
                    <span className="text-base text-emerald-400">%</span>
                  </motion.span>
                </div>

                {/* Letter-by-letter name reveal */}
                <div className="flex overflow-hidden">
                  {NAME.split("").map((char, i) => (
                    <motion.span
                      key={i}
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        delay: 0.4 + i * 0.035,
                        duration: 0.5,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="inline-block font-mono text-xl font-bold tracking-[0.15em] sm:text-2xl"
                    >
                      {char === " " ? "\u00A0" : char}
                    </motion.span>
                  ))}
                </div>

                {/* Expanding divider */}
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 56, opacity: 1 }}
                  transition={{ delay: 1.1, duration: 0.6, ease: "easeOut" }}
                  className="h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent"
                />

                {/* Tagline */}
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 0.55, y: 0 }}
                  transition={{ delay: 1.2, duration: 0.6 }}
                  className="font-mono text-[11px] uppercase tracking-[0.35em] text-gray-400"
                >
                  {TAGLINE}
                </motion.p>
              </div>
            </motion.div>
          </React.Fragment>
        )}
      </AnimatePresence>

      {/* Main site content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.7, delay: isLoading ? 0 : 0.3 }}
      >
        {children}
      </motion.div>
    </>
  );
}