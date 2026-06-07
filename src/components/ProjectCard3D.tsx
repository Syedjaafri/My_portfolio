"use client";

import React, { useState } from "react";
import { ExternalLink, Code2, AlertTriangle, CheckCircle, Cpu, Network, X } from "lucide-react";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);
import { AnimatePresence, motion } from "framer-motion";

interface Project {
  id: number;
  title: string;
  category: "ai" | "web" | "analytics";
  summary: string;
  problem: string;
  solution: string;
  tech: string[];
  architecture: string[];
  githubUrl: string;
  demoUrl?: string;
}

const PROJECTS_DATA: Project[] = [
  {
    id: 1,
    title: "ChatGroq Llama3 Document QA Bot",
    category: "ai",
    summary: "Intelligent document question-answering assistant running Llama 3 with real-time vector indexing.",
    problem: "Recruiters and researchers struggle to instantly digest large documents and find precise answers without manual keyword searches.",
    solution: "Built a lightning-fast QA bot using Llama 3, Retrieval-Augmented Generation, and vector indexing for accurate semantic document analysis.",
    tech: ["Llama 3", "RAG", "Vector Search", "Python", "Groq API"],
    architecture: ["Upload document -> Chunk & Vectorize", "Store vectors in index", "Query matching via cosine similarity", "Context routing to Llama 3 LLM", "Semantic response returned"],
    githubUrl: "https://github.com/jaafri474",
  },
  {
    id: 2,
    title: "RAG PDF Chatbot",
    category: "ai",
    summary: "Upload complex PDF files, index semantic context, and chat directly with your document's contents.",
    problem: "Multi-page technical documents contain nested information that standard text scrapers fail to contextualize.",
    solution: "Designed a semantic database parser using custom embedding vectors and local indexing, allowing context-rich conversations.",
    tech: ["Python", "Retrieval-Augmented Generation", "PDF Parser", "Vector Embeddings", "LangChain"],
    architecture: ["PDF parsing & structural chunking", "Embedding generation", "Dynamic retrieval window selection", "LLM reasoning pipeline", "Context-aware response rendering"],
    githubUrl: "https://github.com/jaafri474",
  },
  {
    id: 3,
    title: "AI Chatbot Assistant",
    category: "ai",
    summary: "Conversational assistant supporting multi-turn dialogues, smart response strategies, and context memory.",
    problem: "Standard rule-based chatbots lack natural language flow and discard session context after single interactions.",
    solution: "Built a responsive, memory-augmented chat agent supporting conversation caching and conversational fallback loops.",
    tech: ["React JS", "Node.js", "Generative AI", "Express", "Context Memory"],
    architecture: ["User Input -> Middleware Router", "Session History cache fetch", "System Prompt assembly", "LLM streaming generator", "UI state sync & cache update"],
    githubUrl: "https://github.com/jaafri474",
  },
  {
    id: 4,
    title: "AI Poem and Essay Generator",
    category: "ai",
    summary: "Generative AI application tailoring literature, poetry, and structured academic writing from user prompts.",
    problem: "Generating creative writing under specific stylistic guidelines or structural limits requires complex prompt chaining.",
    solution: "Created an NLP writer that formats input requests into custom literary parameters, delivering tailored essays and poetry.",
    tech: ["Generative AI", "Natural Language Processing", "Python", "API Integration"],
    architecture: ["Theme selection & settings configuration", "Prompt engineering & constraint injection", "Model output inference", "Post-process grammar parsing", "Interactive reader view"],
    githubUrl: "https://github.com/jaafri474",
  },
  {
    id: 5,
    title: "Multi-Tool Retrieval Agent",
    category: "ai",
    summary: "Agentic AI utilizing dynamic tool calling, search integration, and multi-step reasoning.",
    problem: "LLMs are static and cannot look up real-time information or run scripts without custom interfaces.",
    solution: "Implemented an agent utilizing tool bindings that decides when to search the web, run calculators, or fetch databases.",
    tech: ["Agentic AI", "Tool Calling", "Search APIs", "LangChain", "Python"],
    architecture: ["User Prompt -> Planner Node", "Agent chooses tool (Search/DB/Calc)", "Executes tool and registers output", "Re-evaluates progress (loop/reflect)", "Assembles final response"],
    githubUrl: "https://github.com/jaafri474",
  },
  {
    id: 6,
    title: "Advocate Law Firm Web App",
    category: "web",
    summary: "Full-scale portal for legal practice management, client registration, and scheduled consult slots.",
    problem: "Law firms manage files, calendars, and clients across disjointed tools, slowing case response times.",
    solution: "Developed a secure dashboard using React and MongoDB that organizes clients, document uploads, and staff queues.",
    tech: ["React JS", "Node.js", "Express.js", "MongoDB", "Render"],
    architecture: ["Client portal interface (React)", "Authenticated REST API (Node)", "Database engine (MongoDB)", "Admin panels & booking schedulers", "Production hosting (Render)"],
    githubUrl: "https://github.com/jaafri474",
    demoUrl: "https://github.com/jaafri474",
  },
  {
    id: 7,
    title: "Primary School Web Application",
    category: "web",
    summary: "Administrative panel for student onboarding, grades reporting, and direct faculty announcement boards.",
    problem: "Primary education centers lack affordable, integrated portals to coordinate parental notices and academic progress.",
    solution: "Built a lightweight, secure school portal with dedicated access profiles for teachers, students, and admins.",
    tech: ["React JS", "Node.js", "MongoDB", "Render", "Tailwind CSS"],
    architecture: ["Client Router & Pages (Vite/React)", "JWT Auth & Role validations", "NoSQL student schema (MongoDB)", "Express middleware controllers", "Deployment engine (Render)"],
    githubUrl: "https://github.com/jaafri474",
  },
  {
    id: 8,
    title: "Customer Delinquency Dashboard",
    category: "analytics",
    summary: "Power BI and Python analytical engine to track credit metrics and predict customer delinquency risk.",
    problem: "Financial portfolios lose millions due to late delinquency detection models that fail to capture customer profiles.",
    solution: "Created an interactive dashboard detailing delinquency behaviors and integrating Python regression models.",
    tech: ["Power BI", "Python", "Data Analytics", "Pandas", "Scikit-Learn"],
    architecture: ["Financial raw data pipeline", "Python feature processing (Clean/Transform)", "delinquency forecasting models", "DAX metric integrations", "Power BI dashboard publishing"],
    githubUrl: "https://github.com/jaafri474",
  },
  {
    id: 9,
    title: "Mortgage Calculation System",
    category: "analytics",
    summary: "Object-oriented desktop computation model simulating mortgage amortization schedules and interest curves.",
    problem: "Static loan spreadsheets fail to show immediate cost comparisons under dynamic interest rate variables.",
    solution: "Developed a clean Java computational module detailing payment breakdowns, amortization charts, and early payoff schedules.",
    tech: ["Java", "Amortization Algorithms", "Object-Oriented Design"],
    architecture: ["Java swing console core", "Amortization calculation modules", "Dynamic interest recalculation threads", "Formatted amortization schedule export"],
    githubUrl: "https://github.com/jaafri474",
  },
  {
    id: 10,
    title: "Responsive Email Generator",
    category: "web",
    summary: "Automated compiler converting structural JSON cards into fully responsive HTML/CSS email templates.",
    problem: "Emails render inconsistently across Microsoft Outlook, Gmail, and Apple Mail due to legacy rendering engines.",
    solution: "Created a drag-and-drop structural editor producing clean inline HTML email layouts compatible with 40+ mail apps.",
    tech: ["HTML", "CSS", "Email Engine", "Responsive Design"],
    architecture: ["Visual drag/drop card editor", "JSON template tree representation", "Inline CSS parser compiler", "HTML testing engine previewer"],
    githubUrl: "https://github.com/jaafri474",
  },
  {
    id: 11,
    title: "Personal Portfolio Website",
    category: "web",
    summary: "Initial iteration of personal credentials hub, highlighting projects and resume credentials.",
    problem: "Static web portfolios lack interactive, futuristic hooks that hold recruiter attention.",
    solution: "Designed a clean responsive website that lays out core skills and provides simple contact links.",
    tech: ["HTML", "CSS", "Responsive Design", "Git"],
    architecture: ["HTML5 semantic DOM setup", "Fluid CSS variables", "Mobile viewport media queries", "Static GitHub Pages host"],
    githubUrl: "https://github.com/jaafri474",
  }
];

export default function ProjectCard3D() {
  const [filter, setFilter] = useState<"all" | "ai" | "web" | "analytics">("all");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  // 3D Tilt Hover effect handlers
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    const angleX = (yc - y) / 14;
    const angleY = (x - xc) / 14;
    card.style.transform = `perspective(800px) rotateX(${angleX}deg) rotateY(${angleY}deg) scale(1.02)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.transform = `perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)`;
  };

  const filteredProjects = PROJECTS_DATA.filter(
    (p) => filter === "all" || p.category === filter
  );

  return (
    <div className="w-full">
      {/* Category Filters */}
      <div className="flex flex-wrap gap-2.5 justify-center mb-10">
        {(["all", "ai", "web", "analytics"] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-1.5 rounded-full border font-mono text-xs uppercase tracking-wider transition-all duration-300 ${
              filter === cat
                ? "bg-gradient-to-r from-ai-cyan to-ai-purple border-transparent text-white glow-cyan font-bold"
                : "bg-black/40 border-white/5 text-slate-400 hover:border-white/20 hover:text-slate-200"
            }`}
          >
            {cat === "all" ? "[ ALL_SYS ]" : cat === "ai" ? "[ AI_&_RAG ]" : cat === "web" ? "[ WEB_APPS ]" : "[ ANALYTICS ]"}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={() => setActiveProject(project)}
            className="group relative glass-panel border border-glass-border rounded-xl p-5 cursor-pointer select-none transition-all duration-200 hover:border-ai-cyan/30 flex flex-col justify-between h-[230px]"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Top HUD Card Info */}
            <div style={{ transform: "translateZ(30px)" }}>
              <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 mb-3">
                <span>PROJECT_ID: // 0{project.id}</span>
                <span className="text-ai-cyan px-2 py-0.5 rounded-full bg-ai-cyan/10 uppercase tracking-widest text-[8px]">
                  {project.category}
                </span>
              </div>
              <h3 className="font-orbitron font-bold text-base text-slate-100 group-hover:text-ai-cyan transition-colors mb-2 tracking-tight">
                {project.title}
              </h3>
              <p className="text-slate-300 text-xs leading-relaxed line-clamp-3 font-sans">
                {project.summary}
              </p>
            </div>

            {/* Bottom Stack tags and click call */}
            <div className="flex justify-between items-center mt-4 border-t border-white/5 pt-3" style={{ transform: "translateZ(20px)" }}>
              <div className="flex gap-1 overflow-hidden max-w-[70%]">
                {project.tech.slice(0, 3).map((t) => (
                  <span key={t} className="text-[8px] font-mono text-slate-400 bg-white/5 px-1.5 py-0.5 rounded border border-white/5 truncate">
                    {t}
                  </span>
                ))}
              </div>
              <span className="text-[9px] font-mono text-ai-cyan group-hover:underline flex items-center gap-1">
                DECODE_MOD &rarr;
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Modal Dialog */}
      <AnimatePresence>
        {activeProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProject(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-[680px] glass-panel-heavy border border-white/10 rounded-2xl p-6 md:p-8 z-10 max-h-[90vh] overflow-y-auto hud-scanline"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 hover:bg-white/5 rounded-full transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Title Section */}
              <div className="border-b border-white/10 pb-4 mb-6">
                <span className="font-mono text-[9px] text-ai-cyan uppercase tracking-widest mb-1.5 block">
                  SYSTEM MODULE // DECODE_PROJECT_LOG_0{activeProject.id}
                </span>
                <h2 className="text-xl md:text-2xl font-bold font-orbitron text-white">
                  {activeProject.title}
                </h2>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                
                {/* Left side: Problem/Solution */}
                <div className="flex flex-col gap-4">
                  <div className="p-3.5 rounded-xl bg-red-950/20 border border-red-500/20">
                    <div className="flex items-center gap-2 text-red-400 font-mono text-[10px] tracking-wider uppercase mb-1.5">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>THE CHALLENGE // PROBLEM</span>
                    </div>
                    <p className="text-slate-300 text-[11px] leading-relaxed font-sans">{activeProject.problem}</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/20">
                    <div className="flex items-center gap-2 text-emerald-400 font-mono text-[10px] tracking-wider uppercase mb-1.5">
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>SYSTEM IMPLEMENTATION // SOLUTION</span>
                    </div>
                    <p className="text-slate-300 text-[11px] leading-relaxed font-sans">{activeProject.solution}</p>
                  </div>
                </div>

                {/* Right side: Architecture Diagram Flow */}
                <div className="p-4 rounded-xl bg-black/40 border border-white/5">
                  <div className="flex items-center gap-1.5 text-ai-purple font-mono text-[10px] tracking-wider uppercase mb-3">
                    <Network className="w-4 h-4" />
                    <span>SYSTEM FLOW ARCHITECTURE</span>
                  </div>
                  
                  {/* Visual flowchart list */}
                  <div className="flex flex-col gap-1.5 font-mono text-[9px] text-slate-300">
                    {activeProject.architecture.map((step, idx) => (
                      <div key={idx} className="flex items-start gap-2.5">
                        <span className="text-ai-cyan font-bold">{idx + 1}.</span>
                        <div className="flex-1">
                          <p className="leading-snug">{step}</p>
                          {idx < activeProject.architecture.length - 1 && (
                            <div className="h-2 border-l border-dashed border-ai-cyan/30 ml-0.5 my-0.5" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Technologies */}
              <div className="mb-6">
                <div className="flex items-center gap-1.5 text-slate-400 font-mono text-[10px] uppercase tracking-wider mb-2.5">
                  <Code2 className="w-3.5 h-3.5" />
                  <span>TECHNOLOGY MATRIX</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeProject.tech.map((t) => (
                    <span key={t} className="text-[10px] font-mono text-ai-cyan bg-ai-cyan/15 border border-ai-cyan/25 px-2.5 py-1 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/5 mt-6">
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-mono text-slate-200 transition-all"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>SOURCE_CODE</span>
                </a>
                
                {activeProject.demoUrl ? (
                  <a
                    href={activeProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-ai-cyan to-ai-purple text-xs font-mono text-white transition-all hover:opacity-90 glow-cyan"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>LAUNCH_SYSTEM</span>
                  </a>
                ) : (
                  <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-xs font-mono text-slate-500 cursor-not-allowed">
                    <Cpu className="w-3.5 h-3.5 text-slate-600" />
                    <span>LOCAL_API_ONLY</span>
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
