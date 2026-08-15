import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/Preloader"; // 👈 Preloader component එක import කරගත්තා

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pasindu Gimhan | Full-Stack Developer",
  description: "Portfolio of Pasindu Gimhan - Full-Stack Developer & Software Engineer",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white">
        {/* 🚀 Preloader එකෙන් children wrap කළා */}
        <Preloader>
          {children}
        </Preloader>
      </body>
    </html>
  );
}