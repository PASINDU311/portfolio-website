"use client";

import React from "react";
import { motion } from "framer-motion";
import { Download, ExternalLink, FolderGit2, Award, CheckCircle2 } from "lucide-react";

interface AboutProps {
  setActiveSection?: (section: string) => void;
}

export default function About({ setActiveSection }: AboutProps) {
  const stats = [
    {
      id: 1,
      title: "PROJECTS",
      count: "3+",
      icon: <FolderGit2 className="w-5 h-5 text-gray-400" />,
    },
    {
      id: 2,
      title: "CERTIFICATES",
      count: "1+",
      icon: <Award className="w-5 h-5 text-gray-400" />,
    },
    {
      id: 3,
      title: "COMPLETED WORKS",
      count: "2+",
      icon: <CheckCircle2 className="w-5 h-5 text-gray-400" />,
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative z-10 w-full max-w-5xl mx-auto min-h-[75vh] flex flex-col justify-center px-6 py-8"
    >
      {/* Section Subtitle Tag */}
      <span className="text-xs font-mono tracking-widest text-gray-500 uppercase mb-2">
        ABOUT ME
      </span>

      <div className="flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Left Column: Information & Actions */}
        <div className="flex-1 space-y-6">
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Pasindu Gimhan <br />
            <span className="text-gray-400">Umayanga</span>
          </h1>

          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Information Technology undergraduate with a strong foundation in full-stack MERN development. Experienced in developing web and mobile applications using modern frontend and backend technologies, RESTful APIs, database systems, authentication, and responsive user interfaces. Seeking a Software Engineering Internship to apply technical knowledge, gain industry experience, and contribute to real-world software solutions.
          </p>

          {/* Quote Badge */}
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs italic text-gray-300">
            &ldquo;Passionate about building scalable full-stack applications and creating seamless user experiences.&rdquo;
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="/pasindu-cv.pdf"
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black font-semibold text-sm hover:bg-gray-200 transition-colors shadow-lg"
            >
              <Download className="w-4 h-4" />
              Download CV
            </a>

            {setActiveSection && (
              <button
                onClick={() => setActiveSection("portfolio")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass-card text-white font-semibold text-sm hover:bg-white/10 transition-colors border border-white/15"
              >
                View Projects
                <ExternalLink className="w-4 h-4 text-gray-400" />
              </button>
            )}
          </div>
        </div>

        {/* Right Column: Profile Image Preview Frame */}
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full overflow-hidden border-2 border-white/10 bg-black/40 flex items-center justify-center shadow-2xl group">
          <img
            src="https://github.com/PASINDU311.png"
            alt="Pasindu Gimhan Umayanga"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>

      {/* Stats Counter Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className="glass-card p-4 rounded-2xl border border-white/10 flex items-center justify-between group hover:border-white/20 transition-all duration-200"
          >
            <div className="space-y-1">
              <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">
                {stat.title}
              </span>
              <p className="text-2xl font-bold text-white">{stat.count}</p>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              {stat.icon}
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}