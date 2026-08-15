"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

/* ------------------------------------------------------------------ */
/*  Magnetic wrapper — button eases toward the cursor within its box   */
/* ------------------------------------------------------------------ */
function Magnetic({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPos({ x: x * 0.35, y: y * 0.35 });
  };
  const reset = () => setPos({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 200, damping: 14, mass: 0.4 }}
    >
      {children}
    </motion.div>
  );
}

export default function Navbar({ activeSection, setActiveSection }: NavbarProps) {
  const navItems = ["Home", "About", "Portfolio", "Contact"];
  const [scrolled, setScrolled] = useState(false);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4"
    >
      <motion.nav
        layout
        animate={{
          paddingTop: scrolled ? 8 : 12,
          paddingBottom: scrolled ? 8 : 12,
          backgroundColor: scrolled ? "rgba(0,0,0,0.65)" : "rgba(0,0,0,0.4)",
          boxShadow: scrolled
            ? "0 8px 30px rgba(0,0,0,0.35), 0 0 0 1px rgba(52,211,153,0.08)"
            : "0 0 0 rgba(0,0,0,0)",
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className={`glass-card flex items-center justify-between w-full px-6 rounded-full border border-white/10 backdrop-blur-md transition-all duration-300 ${
          scrolled ? "max-w-[720px]" : "max-w-[896px]"
        }`}
      >
        {/* Logo — terminal-style with blinking cursor + status dot */}
        <div className="flex items-center gap-2 text-sm font-bold tracking-wider text-white font-mono">
          <span className="relative flex w-1.5 h-1.5">
            <motion.span
              className="absolute inline-flex h-full w-full rounded-full bg-emerald-400"
              animate={{ scale: [1, 2.4], opacity: [0.6, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
            />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
          </span>
          <span className="text-gray-300">PG</span>
          <motion.span
            className="text-emerald-400"
            animate={{ opacity: [1, 1, 0, 0] }}
            transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
          >
            _
          </motion.span>
        </div>

        {/* Nav Links */}
        <div className="flex items-center space-x-1 sm:space-x-2">
          {navItems.map((item) => {
            const lowerItem = item.toLowerCase();
            const isActive = activeSection === lowerItem;

            return (
              <Magnetic key={item}>
                <button
                  onClick={() => setActiveSection(lowerItem)}
                  className={`relative px-4 py-1.5 text-sm font-medium transition-colors duration-200 rounded-full ${
                    isActive ? "text-white" : "text-gray-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-white/10 border border-emerald-400/30 rounded-full"
                      style={{ boxShadow: "0 0 14px rgba(52,211,153,0.25)" }}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item}</span>
                  {!isActive && (
                    <motion.span
                      className="absolute left-4 right-4 -bottom-0.5 h-px bg-white/40 origin-left"
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                    />
                  )}
                </button>
              </Magnetic>
            );
          })}
        </div>
      </motion.nav>
    </motion.header>
  );
}