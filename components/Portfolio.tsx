"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState<"projects" | "certificates" | "tech">("projects");
  const [selectedCert, setSelectedCert] = useState<string | null>(null);

  // Projects Data
  const projects = [
    {
      id: "1",
      title: "Project Portofolio",
      description:
        "Portofolio adalah kumpulan dokumen, karya, proyek, atau pencapaian terbaik seseorang yang disusun secara sistematis.",
      tags: ["Next.js", "Tailwind", "TypeScript"],
      features: ["Website full minimalis", "Keren dan simpel", "Fitur lengkap"],
      image: "/project-preview.png",
    },
  ];

  // Tech Stack Data
  const techStack = [
    { name: "React.js", icon: "⚛️", color: "from-cyan-500/20 to-blue-500/10" },
    { name: "TypeScript", icon: "TS", color: "from-blue-600/20 to-blue-400/10" },
    { name: "Tailwind", icon: "🌊", color: "from-teal-500/20 to-cyan-500/10" },
    { name: "HTML 5", icon: "5️⃣", color: "from-orange-500/20 to-red-500/10" },
    { name: "CSS 3", icon: "3️⃣", color: "from-blue-500/20 to-indigo-500/10" },
    { name: "PHP", icon: "🐘", color: "from-indigo-500/20 to-purple-500/10" },
    { name: "Laravel", icon: "🔴", color: "from-red-500/20 to-rose-500/10" },
    { name: "Next.js", icon: "N", color: "from-neutral-500/20 to-neutral-800/10" },
    { name: "JavaScript", icon: "JS", color: "from-yellow-500/20 to-amber-500/10" },
    { name: "MySQL", icon: "🐬", color: "from-sky-500/20 to-blue-600/10" },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative z-10 w-full max-w-5xl mx-auto min-h-[75vh] flex flex-col justify-center px-6 py-8"
    >
      {/* Title Header */}
      <div className="text-center space-y-2 mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Portfolio Showcase
        </h1>
        <p className="text-gray-400 text-xs sm:text-sm max-w-md mx-auto">
          Explore my journey through projects, certifications, and technical expertise.
        </p>
      </div>

      {/* Tab Controls */}
      <div className="flex justify-center mb-8">
        <div className="glass-card p-1.5 rounded-2xl flex space-x-2 border border-white/10">
          {[
            { id: "projects", label: "Projects" },
            { id: "certificates", label: "Certificates" },
            { id: "tech", label: "Tech Stack" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-white/15 text-white shadow-md border border-white/20"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Contents */}
      <div className="min-h-[350px]">
        {/* PROJECTS TAB */}
        {activeTab === "projects" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="glass-card rounded-2xl p-5 border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between space-y-4"
              >
                <div className="h-44 rounded-xl bg-neutral-900 border border-white/10 overflow-hidden flex items-center justify-center text-gray-500 font-mono text-xs">
                  [ Project Banner / Preview ]
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white">{proj.title}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">
                    {proj.description}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-white/10">
                  <div className="flex gap-2">
                    {proj.tags.map((t) => (
                      <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-gray-300">
                        {t}
                      </span>
                    ))}
                  </div>
                  <button className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:underline">
                    Details <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CERTIFICATES TAB */}
        {activeTab === "certificates" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              onClick={() => setSelectedCert("/cert-sample.jpg")}
              className="glass-card rounded-2xl p-4 border border-white/10 hover:border-white/20 transition-all cursor-pointer group"
            >
              <div className="h-48 rounded-xl bg-neutral-900 border border-white/10 overflow-hidden flex items-center justify-center text-gray-400 font-mono text-xs mb-3 group-hover:opacity-90">
                [ Certificate Preview ]
              </div>
              <h4 className="text-sm font-bold text-white">SERTIFIKAT PKL PT. CAKRAWALA GLOBAL YAKSA</h4>
              <p className="text-xs text-gray-500">Click to view full certificate</p>
            </div>
          </div>
        )}

        {/* TECH STACK TAB */}
        {activeTab === "tech" && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {techStack.map((tech) => (
              <div
                key={tech.name}
                className={`glass-card p-4 rounded-2xl border border-white/10 bg-gradient-to-br ${tech.color} flex flex-col items-center justify-center space-y-2 hover:scale-105 transition-transform`}
              >
                <span className="text-2xl font-bold">{tech.icon}</span>
                <span className="text-xs font-semibold text-gray-200">{tech.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Certificate Modal Popup */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
          >
            <div className="relative glass-card p-2 rounded-2xl max-w-2xl w-full border border-white/20 overflow-hidden">
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="w-full h-96 bg-neutral-900 rounded-xl flex items-center justify-center text-gray-400 font-mono text-sm">
                [ Full Size Certificate Image Viewer ]
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}