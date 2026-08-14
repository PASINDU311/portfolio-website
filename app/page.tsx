"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");

  return (
    <main className="min-h-screen bg-grid-pattern text-white relative overflow-x-hidden flex flex-col items-center justify-start p-6 pt-28">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-radial from-transparent via-[#080808]/60 to-[#080808] pointer-events-none" />

      {/* Navigation Bar */}
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Active Section Rendering */}
      {activeSection === "home" && <Hero />}
      {activeSection === "about" && <About setActiveSection={setActiveSection} />}
      {activeSection === "portfolio" && <Portfolio />}
      {activeSection === "contact" && <Contact />}
    </main>
  );
}