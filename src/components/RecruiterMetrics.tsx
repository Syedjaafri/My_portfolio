"use client";

import React, { useEffect, useState } from "react";
import { Award, Zap, BarChart4, Globe, ShieldCheck, Database, Brain, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

interface Metric {
  name: string;
  percentage: number;
  icon: React.ReactNode;
  color: string;
}

interface Achievement {
  id: number;
  metric: string;
  label: string;
  description: string;
  icon: React.ReactNode;
}

export default function RecruiterMetrics() {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    // Simple intersection timer fallback or trigger
    setInView(true);
  }, []);

  const METRICS: Metric[] = [
    { name: "AI Agent Engineering", percentage: 98, icon: <Brain className="w-4 h-4 text-ai-cyan" />, color: "stroke-ai-cyan" },
    { name: "Full Stack Development", percentage: 94, icon: <Globe className="w-4 h-4 text-ai-purple" />, color: "stroke-ai-purple" },
    { name: "Data Science & RAG", percentage: 96, icon: <Database className="w-4 h-4 text-accent-gold" />, color: "stroke-accent-gold" },
    { name: "Delinquency Analytics", percentage: 92, icon: <BarChart4 className="w-4 h-4 text-emerald-400" />, color: "stroke-emerald-400" },
  ];

  const ACHIEVEMENTS: Achievement[] = [
    {
      id: 1,
      metric: "50,000+",
      label: "Records Processed",
      description: "Aggregated, normalized, and modeled raw customer credit databases.",
      icon: <Database className="w-4 h-4 text-ai-cyan" />
    },
    {
      id: 2,
      metric: "30%",
      label: "Database Error Drop",
      description: "Refined SQL sanitization pipelines and data processing architectures.",
      icon: <ShieldCheck className="w-4 h-4 text-ai-purple" />
    },
    {
      id: 3,
      metric: "20%",
      label: "Delinquency Detection Jump",
      description: "Constructed forecasting algorithms using regressions and feature models.",
      icon: <Zap className="w-4 h-4 text-accent-gold" />
    },
    {
      id: 4,
      metric: "5+",
      label: "Analytical Reports",
      description: "Delivered complex statistical summaries to business decision layers.",
      icon: <Award className="w-4 h-4 text-rose-400" />
    },
    {
      id: 5,
      metric: "4+",
      label: "ML & Analytics Projects",
      description: "Engineered regression networks, document bot algorithms, and tools.",
      icon: <Brain className="w-4 h-4 text-emerald-400" />
    },
    {
      id: 6,
      metric: "3+",
      label: "Full-Stack Web Apps",
      description: "Built responsive database solutions deployed to Render.",
      icon: <Globe className="w-4 h-4 text-indigo-400" />
    }
  ];

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Recruiter WHY HIRE ME Section (Left 5 Columns) */}
      <div className="lg:col-span-5 flex flex-col justify-between h-full">
        <div>
          <span className="font-mono text-xs text-ai-cyan tracking-wider uppercase mb-1 block">
            Recruiter Terminal
          </span>
          <h2 className="text-3xl font-bold font-orbitron tracking-tight mb-4 bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            Why Hire Me?
          </h2>
          <p className="text-slate-300 text-xs leading-relaxed mb-6 font-sans">
            Specialized B.Tech AI engineer blending deep algorithmic models with reliable full-stack deployment capabilities. Optimized for fast integration into enterprise teams.
          </p>
        </div>

        {/* Circular Gauges for Recruiters */}
        <div className="grid grid-cols-2 gap-4">
          {METRICS.map((metric, idx) => {
            const radius = 32;
            const circumference = 2 * Math.PI * radius;
            const strokeDashoffset = inView
              ? circumference - (metric.percentage / 100) * circumference
              : circumference;

            return (
              <div
                key={idx}
                className="glass-panel border border-glass-border rounded-xl p-4 flex flex-col items-center justify-center text-center group hover:border-white/10"
              >
                <div className="relative w-18 h-18 mb-3 flex items-center justify-center">
                  
                  {/* Background track circle */}
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="36"
                      cy="36"
                      r={radius}
                      className="stroke-white/5 fill-transparent"
                      strokeWidth="4"
                    />
                    {/* Animated Fill Circle */}
                    <circle
                      cx="36"
                      cy="36"
                      r={radius}
                      className={`fill-transparent transition-all duration-1000 ease-out ${metric.color}`}
                      strokeWidth="4"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* Absolute Center Icon */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    {metric.icon}
                    <span className="text-[10px] font-mono font-bold text-white mt-0.5">
                      {metric.percentage}%
                    </span>
                  </div>
                </div>

                <span className="text-[10px] font-mono text-slate-300 font-bold tracking-tight">
                  {metric.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Achievements Cards (Right 7 Columns) */}
      <div className="lg:col-span-7">
        <div className="flex items-center gap-1.5 font-mono text-xs text-ai-purple uppercase tracking-wider mb-5">
          <Sparkles className="w-4 h-4 text-ai-purple" />
          <span>Verified Accomplishments</span>
        </div>

        {/* Grid of floating achievements */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ACHIEVEMENTS.map((ach, idx) => (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="glass-panel border border-glass-border hover:border-ai-cyan/20 p-4 rounded-xl flex items-start gap-4 transition-all duration-300 group hover:shadow-[0_0_15px_rgba(0,240,255,0.05)] relative overflow-hidden"
            >
              {/* Holographic metallic glare effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/2 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />

              {/* Icon Circle */}
              <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-ai-cyan/10 group-hover:border-ai-cyan/25 transition-colors">
                {ach.icon}
              </div>

              {/* Text metadata */}
              <div>
                <span className="text-xl font-bold font-orbitron text-white tracking-tight group-hover:text-ai-cyan transition-colors block leading-none mb-1">
                  {ach.metric}
                </span>
                <span className="text-[10px] font-mono text-slate-300 font-bold tracking-tight block mb-1">
                  {ach.label}
                </span>
                <p className="text-slate-400 text-[10px] leading-relaxed font-sans">
                  {ach.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
}
