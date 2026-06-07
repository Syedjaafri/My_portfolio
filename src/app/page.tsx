"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { Cpu, Terminal, Shield, Download, Mail, ArrowRight, Star, ExternalLink } from "lucide-react";
import SkillsGalaxy from "@/components/SkillsGalaxy";
import ProjectCard3D from "@/components/ProjectCard3D";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import RecruiterMetrics from "@/components/RecruiterMetrics";
import FuturisticContact from "@/components/FuturisticContact";

export default function Home() {
  // Subtitle typing loop
  const roles = ["AI Engineer", "AI Agent Developer", "Full Stack Developer", "Data Analyst"];
  const [roleIdx, setRoleIdx] = useState(0);
  const [roleText, setRoleText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullText = roles[roleIdx];
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setRoleText((prev) => prev.slice(0, -1));
      }, 50);
    } else {
      timer = setTimeout(() => {
        setRoleText(currentFullText.slice(0, roleText.length + 1));
      }, 100);
    }

    if (!isDeleting && roleText === currentFullText) {
      timer = setTimeout(() => setIsDeleting(true), 1500); // Wait before backspacing
    } else if (isDeleting && roleText === "") {
      setIsDeleting(false);
      setRoleIdx((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [roleText, isDeleting, roleIdx]);

  // Background video: play exactly 2 times
  const videoRef = useRef<HTMLVideoElement>(null);
  const playCountRef = useRef(0);

  const handleVideoEnded = useCallback(() => {
    playCountRef.current += 1;
    if (playCountRef.current < 2 && videoRef.current) {
      videoRef.current.play();
    }
  }, []);

  // Certifications list
  const CERTIFICATIONS = [
    { name: "TATA GenAI Powered Data Analytics", issuer: "Tata / Forage", date: "2025" },
    { name: "Data / Business Analytics", issuer: "Edutanr Bangalore", date: "2025" },
    { name: "Get Started With Web Development", issuer: "Astonish Infotech", date: "2024" },
    { name: "SQL Fundamentals", issuer: "HackerRank", date: "2024" },
  ];

  return (
    <div className="relative min-h-screen text-slate-200">
      
      {/* Complete Video Background — plays exactly 2 times */}
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        onEnded={handleVideoEnded}
        className="fixed inset-0 w-full h-full object-cover z-[-30] pointer-events-none opacity-65"
      >
        <source src="/video_background.mp4" type="video/mp4" />
      </video>

      {/* Subtle overlay grid & vignette on top of video */}
      <div className="fixed inset-0 z-[-25] bg-radial from-transparent via-black/30 to-[#030305]/90 pointer-events-none" />

      {/* High-Tech HUD Navigation Bar */}
      <header className="sticky top-0 w-full z-40 bg-black/90 backdrop-blur-md border-b border-white/15 px-6 py-5 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-2">
          <Cpu className="w-6 h-6 text-white animate-pulse" />
          <span className="font-orbitron font-bold text-base tracking-wider text-white">
            SYED AHAMED JAAFRI A
          </span>
        </div>
        
        {/* Navigation items in neat boxes */}
        <nav className="hidden lg:flex items-center gap-3 font-mono text-xs tracking-wider">
          <a href="#about" className="px-3.5 py-2 rounded-lg border border-white/10 hover:border-white/40 hover:bg-white/5 text-slate-200 transition-all uppercase">ABOUT</a>
          <a href="#skills" className="px-3.5 py-2 rounded-lg border border-white/10 hover:border-white/40 hover:bg-white/5 text-slate-200 transition-all uppercase">SKILLS</a>
          <a href="#projects" className="px-3.5 py-2 rounded-lg border border-white/10 hover:border-white/40 hover:bg-white/5 text-slate-200 transition-all uppercase">PROJECTS</a>
          <a href="#experience" className="px-3.5 py-2 rounded-lg border border-white/10 hover:border-white/40 hover:bg-white/5 text-slate-200 transition-all uppercase">EXPERIENCE</a>
          <a href="#recruiter" className="px-3.5 py-2 rounded-lg border border-white/10 hover:border-white/40 hover:bg-white/5 text-slate-200 transition-all uppercase">RECRUITER</a>
          <a href="#contact" className="px-3.5 py-2 rounded-lg border border-white/10 hover:border-white/40 hover:bg-white/5 text-slate-200 transition-all uppercase">CONTACT</a>
        </nav>

        {/* Global Connection Badge */}
        <div className="flex items-center gap-2 bg-black/40 border border-white/15 px-4 py-2 rounded-full font-mono text-xs text-slate-200">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span>SYS_STATUS: ACTIVE</span>
        </div>
      </header>

      {/* Main Content Sections */}
      <main className="max-w-[1200px] mx-auto px-6 py-12 flex flex-col gap-28">

        {/* HERO SECTION */}
        <section id="hero" className="flex flex-col items-center justify-center min-h-[75vh] py-16">
          {/* Hero Content */}
          <div className="flex flex-col items-center text-center gap-8 max-w-[900px] mx-auto">
            <div className="flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full w-fit font-mono text-xs text-white tracking-wider">
              <Shield className="w-4 h-4 animate-pulse" />
              <span>CLASSIFIED: ATS-COMPLIANT EXECUTIVE NODE</span>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-mono text-sm text-slate-400 tracking-widest uppercase">
                SYSTEM INTERN ENTRY // B.TECH 2022-2026
              </span>
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold font-orbitron tracking-tight leading-[1.05] text-white">
                SYED AHAMED JAAFRI A
              </h1>
            </div>

            {/* Typing Subtitle */}
            <div className="h-10 flex items-center justify-center">
              <span className="font-mono text-base sm:text-lg md:text-xl lg:text-2xl text-slate-200 font-semibold tracking-wide">
                &gt; {roleText}
                <span className="w-2.5 h-5 bg-white ml-1.5 inline-block animate-pulse" />
              </span>
            </div>

            <p className="text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-[650px] mx-auto font-sans">
              Specializing in AI Agent architectures, semantic document indexing (RAG), and scalable Full Stack web solutions. Dedicated to deploying performant code at 60fps.
            </p>

            {/* Hero CTAs */}
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              <a
                href="#projects"
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white hover:bg-white/90 text-black text-sm font-mono tracking-widest uppercase transition-all duration-300 font-bold border border-white"
              >
                <span>VIEW_PROJECTS</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-transparent border border-white/20 hover:border-white/50 hover:bg-white/5 text-sm font-mono text-slate-200 transition-all font-bold"
              >
                <Mail className="w-4 h-4 text-white" />
                <span>HIRE_ME</span>
              </a>

              <button
                onClick={() => {
                  const link = document.createElement("a");
                  link.href = "#";
                  link.download = "Syed_Ahamed_Jaafri_A_Resume.pdf";
                  link.click();
                }}
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-transparent border border-white/20 hover:border-white/50 hover:bg-white/5 text-sm font-mono text-slate-200 transition-all font-bold"
              >
                <Download className="w-4 h-4 text-white animate-bounce" />
                <span>RESUME.PDF</span>
              </button>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="glass-panel border border-white/10 rounded-2xl p-8 md:p-10 relative overflow-hidden">
          
          <div className="absolute inset-0 bg-radial from-white/5 via-transparent to-transparent pointer-events-none" />
          <div className="absolute top-4 left-4 font-mono text-xs text-slate-500 tracking-wider">
            SYS_MODULE: PROFILE_MANIFEST
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mt-6">
            <div className="md:col-span-4 flex flex-col gap-4">
              <div>
                <span className="font-mono text-sm text-slate-400 tracking-wider uppercase block mb-1">
                  Overview
                </span>
                <h2 className="text-3xl font-bold font-orbitron text-white">
                  Credentials Profile
                </h2>
              </div>
              
              {/* Dynamic image card for further scrollings */}
              <div className="relative group overflow-hidden rounded-xl border border-white/15 aspect-[3/4] max-w-[220px] shadow-2xl transition-all duration-300 hover:border-white/30 hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
                <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-black/60 border border-white/5 rounded text-[8px] font-mono text-slate-300 z-20">
                  SYS_PORTRAIT_B
                </div>
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-white animate-scan z-10" />
                <img
                  src="/profile_new.png"
                  alt="Syed Ahamed Jaafri A - Professional Portrait"
                  className="w-full h-full object-cover object-top transition-transform duration-75 group-hover:scale-105"
                />
              </div>
            </div>
            
            <div className="md:col-span-8 flex flex-col gap-6">
              <p className="text-slate-200 text-sm sm:text-base md:text-lg leading-relaxed font-sans">
                Results-driven Software Engineer and Data Analyst specializing in Artificial Intelligence, Data Science, Machine Learning, Full Stack Development, and AI Agents.
              </p>
              <p className="text-slate-200 text-sm sm:text-base md:text-lg leading-relaxed font-sans">
                Experienced in Python, Java, SQL, Power BI, React JS, Node.js, MongoDB, Machine Learning, Data Analytics, and AI Systems. Focused on building intelligent software, autonomous AI agents, automated pipelines, and scalable web structures.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mt-4 font-mono text-xs">
                <div className="p-4 bg-black/40 border border-white/10 rounded-xl">
                  <span className="text-slate-400 uppercase block mb-1">Education Node</span>
                  <span className="text-white font-bold block">B.Tech AI & Data Science</span>
                  <span className="text-slate-200">Anna University (2022-2026)</span>
                </div>
                <div className="p-4 bg-black/40 border border-white/10 rounded-xl">
                  <span className="text-slate-400 uppercase block mb-1">Contact Handshake</span>
                  <span className="text-white font-bold block">jaafri474@gmail.com</span>
                  <span className="text-slate-200">+91 6369407226</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="flex flex-col gap-6">
          <SkillsGalaxy />
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="flex flex-col gap-6">
          <div className="text-center max-w-[800px] mx-auto mb-10">
            <span className="font-mono text-sm text-slate-400 tracking-wider uppercase mb-1.5 block">
              Core Modules
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold font-orbitron tracking-tight text-white mb-4">
              Production Projects
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
              Explore my structured system deployments, covering NLP engines, document parsers, database pipelines, and full-stack client dashboards.
            </p>
          </div>

          <ProjectCard3D />
        </section>

        {/* EXPERIENCE TIMELINE SECTION */}
        <section id="experience" className="flex flex-col gap-6">
          <div className="text-center max-w-[800px] mx-auto mb-10">
            <span className="font-mono text-sm text-slate-400 tracking-wider uppercase mb-1.5 block">
              Time Vectors
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold font-orbitron tracking-tight text-white mb-4">
              Professional Journey
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
              Summary of internships and academic credentials in systems development, dataset management, and automated analytics.
            </p>
          </div>

          <ExperienceTimeline />
        </section>

        {/* RECRUITER METRICS & ACHIEVEMENTS SECTION */}
        <section id="recruiter" className="flex flex-col gap-6">
          <RecruiterMetrics />
        </section>

        {/* CERTIFICATIONS SECTION */}
        <section id="certifications" className="flex flex-col gap-6">
          <div className="text-center max-w-[800px] mx-auto mb-10">
            <span className="font-mono text-sm text-slate-400 tracking-wider uppercase mb-1.5 block">
              Verified Keys
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold font-orbitron tracking-tight text-white mb-4">
              Academic Credentials
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CERTIFICATIONS.map((cert, idx) => (
              <div
                key={idx}
                className="glass-panel border border-glass-border hover:border-accent-gold/20 p-5 rounded-xl flex flex-col justify-between h-[150px] relative overflow-hidden group transition-all"
              >
                {/* Glow border element */}
                <div className="absolute top-0 left-0 w-1.5 h-full bg-accent-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div>
                  <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 mb-2">
                    <span>KEY: 00{idx + 1}</span>
                    <span className="text-accent-gold">VERIFIED</span>
                  </div>
                  <h4 className="font-orbitron font-bold text-xs text-slate-100 group-hover:text-accent-gold transition-colors tracking-tight line-clamp-2">
                    {cert.name}
                  </h4>
                </div>

                <div className="flex justify-between items-end border-t border-white/5 pt-3 font-mono text-[9px] text-slate-400">
                  <span>ISSUER: {cert.issuer}</span>
                  <span>{cert.date}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="flex flex-col gap-6">
          <div className="text-center max-w-[800px] mx-auto mb-10">
            <span className="font-mono text-sm text-slate-400 tracking-wider uppercase mb-1.5 block">
              Comms Node
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold font-orbitron tracking-tight text-white mb-4">
              Establish Handshake
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
              Input commands directly in the shell terminal or dispatch a secure data message using the contact portal form.
            </p>
          </div>

          <FuturisticContact />
        </section>

      </main>

      {/* FOOTER */}
      <footer className="w-full bg-black border-t border-white/15 py-10 mt-24">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6 font-mono text-xs text-slate-200">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-white" />
            <span>&copy; {new Date().getFullYear()} SYED AHAMED JAAFRI A. ALL CRITICAL PROTOCOLS RESERVED.</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-white transition-colors cursor-pointer">SYS_CONFIG: STABLE_V1.0.4</span>
            <span className="hover:text-white transition-colors cursor-pointer">PORT: 3000</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
