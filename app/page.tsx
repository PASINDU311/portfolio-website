"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");

  return (
    <main className="min-h-screen bg-grid-pattern text-white relative overflow-hidden flex flex-col items-center justify-center p-6 pt-24">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-radial from-transparent via-[#080808]/60 to-[#080808] pointer-events-none" />

      {/* Navigation Bar */}
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Temp Content for Testing */}
      <div className="relative z-10 glass-card p-8 rounded-2xl max-w-md text-center shadow-2xl">
        <h1 className="text-2xl font-bold mb-2">Current Active Tab:</h1>
        <span className="text-xl font-extrabold text-blue-400 capitalize">{activeSection}</span>
      </div>
    </main>
  );
}