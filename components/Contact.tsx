"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, Heart, Image as ImageIcon } from "lucide-react";

// Social SVG Icons
const GithubIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

const GmailIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
  </svg>
);

const WhatsappIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
  </svg>
);

export default function Contact() {
  const [comments, setComments] = useState([
    {
      id: 1,
      name: "Pasindu",
      comment: "Thanks for visiting my portfolio! Feel free to drop a message or comment below.",
      isPinned: true,
      likes: 5,
    },
  ]);

  const [authorName, setAuthorName] = useState("");
  const [commentText, setCommentText] = useState("");

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !commentText.trim()) return;

    const newComment = {
      id: Date.now(),
      name: authorName,
      comment: commentText,
      isPinned: false,
      likes: 0,
    };

    setComments([newComment, ...comments]);
    setCommentText("");
    setAuthorName("");
  };

  const handleLike = (id: number) => {
    setComments(
      comments.map((c) => (c.id === id ? { ...c, likes: c.likes + 1 } : c))
    );
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative z-10 w-full max-w-5xl mx-auto min-h-[80vh] flex flex-col justify-center px-6 py-8 space-y-12"
    >
      {/* Title */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Contact Me
        </h1>
        <p className="text-gray-400 text-xs sm:text-sm max-w-md mx-auto">
          Have a project in mind, a question, or just want to say hi? Let&apos;s connect!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* LEFT COLUMN: Contact Form & Social Links */}
        <div className="space-y-6">
          <div className="glass-card p-6 rounded-2xl border border-white/10 space-y-4">
            <h2 className="text-xl font-bold text-white">Get In Touch</h2>
            <p className="text-gray-400 text-xs">
              Fill out the form below or reach out via social media.
            </p>

            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-gray-500 focus:outline-none focus:border-white/30"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-gray-500 focus:outline-none focus:border-white/30"
              />
              <textarea
                rows={3}
                placeholder="Your Message"
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-gray-500 focus:outline-none focus:border-white/30 resize-none"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-white/10 border border-white/20 text-white font-semibold text-xs flex items-center justify-center gap-2 hover:bg-white/20 transition-all"
              >
                <Send className="w-3.5 h-3.5" /> Send Message
              </button>
            </form>
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
              Connect With Me
            </span>
            <div className="grid grid-cols-2 gap-3">
              {[
                { name: "LinkedIn", icon: <LinkedinIcon />, link: "https://linkedin.com/in/your-profile" },
                { name: "GitHub", icon: <GithubIcon />, link: "https://github.com/PASINDU311" },
                //{ name: "Gmail", icon: <GmailIcon />, link: "gpasindu47@gmail.com" },
                { name: "WhatsApp", icon: <WhatsappIcon />, link: "https://wa.me/94763985938" },
              ].map((soc) => (
                <a
                  key={soc.name}
                  href={soc.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card p-3 rounded-xl border border-white/10 flex items-center gap-3 hover:border-white/20 transition-colors text-xs text-gray-300 font-medium"
                >
                  <div className="p-2 rounded-lg bg-white/5">{soc.icon}</div>
                  {soc.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Comments System */}
        <div className="glass-card p-6 rounded-2xl border border-white/10 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-bold text-white">Public Wall</h2>
              <p className="text-gray-400 text-xs">Leave a message or feedback for everyone to see</p>
            </div>

            {/* Comment Post Form */}
            <form onSubmit={handleAddComment} className="space-y-3">
              <input
                type="text"
                placeholder="Your Name"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-gray-500 focus:outline-none focus:border-white/30"
              />
              <textarea
                rows={2}
                placeholder="Write a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-gray-500 focus:outline-none focus:border-white/30 resize-none"
              />
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  className="flex items-center gap-1 text-[10px] text-gray-400 hover:text-white"
                >
                  <ImageIcon className="w-3.5 h-3.5" /> Upload Image
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-xl bg-white text-black font-bold text-xs hover:bg-gray-200 transition-colors"
                >
                  Post Comment
                </button>
              </div>
            </form>

            {/* Comments Feed */}
            <div className="space-y-2 pt-2 max-h-60 overflow-y-auto pr-1">
              {comments.map((c) => (
                <div
                  key={c.id}
                  className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-start justify-between gap-2"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white">{c.name}</span>
                      {c.isPinned && (
                        <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                          PINNED
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-400">{c.comment}</p>
                  </div>

                  <button
                    onClick={() => handleLike(c.id)}
                    className="flex items-center gap-1 text-xs text-gray-500 hover:text-rose-400 transition-colors"
                  >
                    <Heart className="w-3.5 h-3.5" />
                    <span>{c.likes}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}