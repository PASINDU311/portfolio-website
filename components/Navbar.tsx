"use client";

import React from "react";
import { motion } from "framer-motion";

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Navbar({ activeSection, setActiveSection }: NavbarProps) {
  const navItems = ["Home", "About", "Portfolio", "Contact"];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4">
      <nav className="glass-card flex items-center justify-between w-full max-w-5xl px-6 py-3 rounded-full border border-white/10 bg-black/40 backdrop-blur-md">
        {/* Logo */}
        <div className="text-lg font-bold tracking-wider text-white">
          rifqi<span className="text-gray-500">.dev</span>
        </div>

        {/* Nav Links */}
        <div className="flex items-center space-x-1 sm:space-x-2">
          {navItems.map((item) => {
            const lowerItem = item.toLowerCase();
            const isActive = activeSection === lowerItem;

            return (
              <button
                key={item}
                onClick={() => setActiveSection(lowerItem)}
                className={`relative px-4 py-1.5 text-sm font-medium transition-colors duration-200 rounded-full ${
                  isActive ? "text-white" : "text-gray-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-white/10 border border-white/20 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
}