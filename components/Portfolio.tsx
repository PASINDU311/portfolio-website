"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState<"projects" | "tech">("projects");

  // 🚀 Projects Data (මෙතැනට ඔයාගේ Projects එකතු කරගන්න)
  const projects = [
    {
      id: "1",
      title: "OmniHealth- Hospital Management System (HMS)",
      description:
        "Designed and implemented a full-stack, enterprise-grade Hospital Management System featuring role-based portals for Patients, Doctors, and Administrators.Secured authentication and authorization workflows using JWT and Spring Security for protected routes and user roles.",
      tags: ["React.js", "Node.js", "Express", " MySQL", "Java","Spring Boot"],
      image: "/projects/project1.JPG", 
      githubUrl: "https://github.com/PASINDU311/hospital-management-system",
      demoUrl: "",
    },
    {
      id: "2",
      title: "Explore-Lanka - Travel & Tourism Website",
      description:
        "Developed a full-stack web application designed for Sri Lankan tourism, featuring destination discovery, driver bookings, and custom itinerary management.",
      tags: ["Node.js", "JavaScript", "Tailwind CSS","Express.js", "MongoDB"],
      image: "/projects/project2.JPG",
      githubUrl: "https://github.com/PASINDU311/explore-lanka",
      demoUrl: "",
    },
    {
      id: "3", 
      title: "Task Management System",
      description: "A task management application that allows users to securely create, organize, update, delete, and track their tasks. Users can search and filter tasks by status and priority through a responsive and user-friendly dashboard.",
      tags: ["React","TypeScript", "Express.js", "MySQL,"], // භාවිත කරපු Tech stack
      image: "/projects/project3.JPG", // Photo එකේ Path එක
      githubUrl: "hhttps://github.com/PASINDU311/task-management-system", // GitHub Link
      demoUrl: "", // Live URL එක
    },

    {
      id: "4",
      title: "Annex Rental Management System",
      description:
        "Developed an annex viewing and booking system that allows users to explore annex details, browse image galleries, view amenities and reviews, check locations on an interactive map, and search or filter available annexes by price and room type.",
      tags: [" React.js", "JavaScript", "Express.js", "MongoDB"],
      image: "/projects/project4.JPG",
      githubUrl: "https://github.com/Akila-Perera/annex-rental-system",
      demoUrl: "",
    },
    {
      id: "5",
      title: "SafeHer- Womens Safety Companion Mobile App",
      description:
        "Built a mobile application with secure authentication, smooth screen navigation, and a modern Glassmorphism interface. Includes Dark/Light mode, animated splash screen, and seamless navigation between authentication and main app screens.",
      tags: [" React Native", "TypeScript", "Expo"],
      image: "/projects/project5.JPG",
      githubUrl: "https://github.com/PASINDU311/safeher-app",
      demoUrl: "",
    },
  ];

  // 🛠️ Tech Stack Data
  const techStack = [
    { name: "React.js", icon: "⚛️", color: "from-cyan-500/20 to-blue-500/10" },
    { name: "TypeScript", icon: "TS", color: "from-blue-600/20 to-blue-400/10" },
    { name: "Tailwind CSS", icon: "🌊", color: "from-teal-500/20 to-cyan-500/10" },
    { name: "Next.js", icon: "N", color: "from-neutral-500/20 to-neutral-800/10" },
    { name: "Node.js", icon: "🟢", color: "from-green-500/20 to-emerald-500/10" },
    { name: "Express.js", icon: "🚂", color: "from-gray-500/20 to-slate-500/10" },
    { name: "MongoDB", icon: "🍃", color: "from-emerald-500/20 to-teal-500/10" },
    { name: "JavaScript", icon: "JS", color: "from-yellow-500/20 to-amber-500/10" },
    { name: "HTML 5", icon: "5️⃣", color: "from-orange-500/20 to-red-500/10" },
    { name: "CSS 3", icon: "3️⃣", color: "from-blue-500/20 to-indigo-500/10" },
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
          Explore my journey through full-stack projects and technical expertise.
        </p>
      </div>

      {/* Tab Controls */}
      <div className="flex justify-center mb-8">
        <div className="glass-card p-1.5 rounded-2xl flex space-x-2 border border-white/10">
          {[
            { id: "projects", label: "Projects" },
            { id: "tech", label: "Tech Stack" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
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
                {/* Project Image Preview */}
                <div className="h-48 rounded-xl bg-neutral-900 border border-white/10 overflow-hidden relative group">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = "none";
                    }}
                  />
                  <div className="absolute inset-0 bg-neutral-900/80 flex items-center justify-center text-gray-500 font-mono text-xs -z-10">
                    [ Project Preview Image ]
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white">{proj.title}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    {proj.description}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {proj.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-gray-300 border border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex items-center justify-between pt-3 border-t border-white/10">
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors"
                    >
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                      Code Repo
                    </a>
                  )}
                  {proj.demoUrl && (
                    <a
                      href={proj.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:underline ml-auto"
                    >
                      Live Demo <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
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
    </motion.section>
  );
}