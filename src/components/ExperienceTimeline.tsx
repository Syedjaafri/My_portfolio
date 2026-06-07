"use client";

import React from "react";
import { Briefcase, Calendar, CheckSquare, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

interface Experience {
  id: number;
  role: string;
  company: string;
  location: string;
  duration: string;
  bullets: string[];
  type: "work" | "education";
}

const EXPERIENCE_DATA: Experience[] = [
  {
    id: 1,
    role: "Data Analyst Intern",
    company: "TATA GenAI Powered Data Analytics",
    location: "Remote",
    duration: "Feb 2025 – Apr 2025",
    bullets: [
      "Engineered data cleaning scripts in Python, processing over 50,000+ customer records.",
      "Developed interactive analytics reports and executive dashboards in Power BI.",
      "Assisted in refining forecasting models to detect delinquency risks, boosting detection accuracy by 20%.",
      "Delivered structured GenAI prompts and integrated APIs to automate raw data pre-processing steps."
    ],
    type: "work"
  },
  {
    id: 2,
    role: "Data Analyst Intern",
    company: "Edutanr",
    location: "Bangalore, India",
    duration: "May 2025 – Jul 2025",
    bullets: [
      "Led dataset migrations and performed SQL scripting to validate relational integrity.",
      "Built analytics summaries that decreased database cleaning errors by 30%.",
      "Collaborated with engineers to document API schemas for dashboard data feeding pipelines.",
      "Delivered 5+ analytical reports for business development teams."
    ],
    type: "work"
  },
  {
    id: 3,
    role: "Web Development Intern",
    company: "Astonish Infotech Pvt Ltd",
    location: "Remote",
    duration: "Aug 2024 – Sept 2024",
    bullets: [
      "Constructed 3+ fully responsive web applications using React JS, Node.js, and MongoDB.",
      "Coded clean, semantic layouts, aligning strictly with SEO best practices and mobile viewports.",
      "Configured API endpoints and verified CORS policies for secure web applications.",
      "Designed reusable UI patterns, speeding up layout compilation times by 15%."
    ],
    type: "work"
  },
  {
    id: 4,
    role: "B.Tech Artificial Intelligence and Data Science",
    company: "Anna University",
    location: "Tamil Nadu, India",
    duration: "2022 – 2026",
    bullets: [
      "Specialized in advanced algorithmic modeling, neural networks, machine learning models, and database design.",
      "Developed multiple LLM agents, Document QA tools, and full-stack software applications.",
      "Maintained a strong academic record, actively participating in developer networks and hackathons."
    ],
    type: "education"
  }
];

export default function ExperienceTimeline() {
  return (
    <div className="relative w-full max-w-[800px] mx-auto px-4">
      {/* Center line (only on desktop/tablet) */}
      <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-ai-cyan via-ai-purple to-transparent opacity-20 pointer-events-none" />

      {/* Grid wrapper */}
      <div className="flex flex-col gap-12">
        {EXPERIENCE_DATA.map((item, idx) => {
          const isLeft = idx % 2 === 0;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative flex flex-col md:flex-row items-stretch ${
                isLeft ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Timeline circle marker */}
              <div className="absolute left-4 md:left-1/2 -translate-x-[7px] top-6 w-3.5 h-3.5 rounded-full bg-dark-bg border-2 border-ai-cyan z-10 flex items-center justify-center glow-cyan">
                <div className="w-1 h-1 rounded-full bg-ai-cyan animate-ping" />
              </div>

              {/* Empty Spacer Column for layout desktop alignment */}
              <div className="hidden md:block w-1/2" />

              {/* Timeline Experience Card */}
              <div className="w-full md:w-1/2 pl-10 md:pl-0 md:px-8">
                <div className="glass-panel border border-glass-border rounded-2xl p-6 transition-all hover:border-ai-cyan/20 group relative overflow-hidden">
                  
                  {/* Subtle hover gradient corners */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-ai-cyan/5 to-transparent rounded-bl-full pointer-events-none" />

                  {/* Header metadata */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-3.5 mb-4 font-mono text-[9px] text-slate-400">
                    <div className="flex items-center gap-1.5">
                      {item.type === "work" ? (
                        <Briefcase className="w-3.5 h-3.5 text-ai-cyan" />
                      ) : (
                        <GraduationCap className="w-3.5 h-3.5 text-ai-purple" />
                      )}
                      <span className="uppercase font-bold tracking-wider">{item.company}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-500" />
                      <span>{item.duration}</span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <h3 className="font-orbitron font-bold text-base text-white group-hover:text-ai-cyan transition-colors mb-1 tracking-tight">
                    {item.role}
                  </h3>
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-4">
                    LOCATION: {item.location}
                  </span>

                  {/* Achievements Checklist */}
                  <ul className="flex flex-col gap-2.5">
                    {item.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5 text-slate-300 text-xs leading-relaxed font-sans">
                        <CheckSquare className="w-4 h-4 text-ai-cyan/60 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
