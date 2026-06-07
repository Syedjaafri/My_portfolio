"use client";

import React, { useEffect, useRef, useState } from "react";
import { Cpu, Server, BarChart3, Star } from "lucide-react";

interface Skill {
  name: string;
  category: "ai" | "dev" | "analyst" | "general";
  level: number; // 1 to 5 stars
  description: string;
}

const SKILLS_DATA: Skill[] = [
  // AI & ML
  { name: "Python", category: "ai", level: 5, description: "Primary language for AI engineering, script automation, and analytical modeling." },
  { name: "Machine Learning", category: "ai", level: 5, description: "Supervised and unsupervised learning, regression, classification, and clustering." },
  { name: "Artificial Intelligence", category: "ai", level: 5, description: "Neural networks, cognitive computing architectures, and semantic systems." },
  { name: "Data Science", category: "ai", level: 5, description: "Statistical analytics, feature engineering, and exploratory data mining." },
  { name: "AI Agents", category: "ai", level: 5, description: "Building autonomous systems with multi-step reasoning, execution, and memory." },
  { name: "LangChain", category: "ai", level: 4, description: "Framework for building applications powered by language models and agents." },
  { name: "RAG", category: "ai", level: 5, description: "Retrieval-Augmented Generation for semantic document search and LLM context routing." },
  { name: "Prompt Engineering", category: "ai", level: 5, description: "Context framing, few-shot prompting, and chain-of-thought system tuning." },
  { name: "Generative AI", category: "ai", level: 4, description: "Fine-tuning, prompt design, and multi-modal asset creation using OpenAI/Anthropic APIs." },

  // Full Stack Development
  { name: "React JS", category: "dev", level: 5, description: "Next-gen frontend interfaces, complex state management, and component architecture." },
  { name: "Node.js", category: "dev", level: 4, description: "Scalable backend engines, RESTful APIs, and asynchronous microservices." },
  { name: "MongoDB", category: "dev", level: 4, description: "NoSQL document storage, schema design, aggregation pipelines, and optimization." },
  { name: "SQL", category: "dev", level: 5, description: "Relational database querying, optimization, index strategies, and data warehousing." },
  { name: "JavaScript", category: "dev", level: 5, description: "Dynamic script scripting, ES6 modules, and asynchronous event loops." },
  { name: "Java", category: "dev", level: 4, description: "Object-oriented software systems, enterprise patterns, and algorithms." },
  { name: "HTML", category: "dev", level: 5, description: "Semantic markup structures, accessibility compliance, and SEO foundation." },
  { name: "CSS", category: "dev", level: 5, description: "Responsive fluid styling, grid systems, flexbox layout, and hardware animation transitions." },
  { name: "Git", category: "general", level: 5, description: "Distributed version control, merge/rebase workflows, and branching models." },
  { name: "GitHub", category: "general", level: 5, description: "Continuous integration pipelines, actions, pulls, and repository collaborative management." },

  // Data Analytics
  { name: "Power BI", category: "analyst", level: 5, description: "Dynamic dashboard development, DAX modeling, and executive report design." },
  { name: "API Integration", category: "general", level: 5, description: "Connecting web architectures, secure webhooks, JSON parsers, and endpoint schemas." }
];

export default function SkillsGalaxy() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [hoveredSkill, setHoveredSkill] = useState<Skill | null>(null);
  const selectedSkillRef = useRef<Skill | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = 500);

    const centerX = width / 2;
    const centerY = height / 2;
    const focalLength = 350; // Camera distance projection variable

    // Particle nodes array for 3D tag cloud
    interface ThreeDNode {
      skill: Skill;
      x: number;
      y: number;
      z: number;
      projX: number;
      projY: number;
      scale: number;
      alpha: number;
      radius: number;
    }

    let nodes: ThreeDNode[] = [];

    // Initialize nodes with spherical coordinates
    const initNodes = () => {
      nodes = SKILLS_DATA.map((skill, index) => {
        // Distribute coordinates uniformly over a sphere
        const phi = Math.acos(-1 + (2 * index) / SKILLS_DATA.length);
        const theta = Math.sqrt(SKILLS_DATA.length * Math.PI) * phi;
        const radius = 170; // Galaxy orbit radius

        return {
          skill,
          x: radius * Math.sin(phi) * Math.cos(theta),
          y: radius * Math.sin(phi) * Math.sin(theta),
          z: radius * Math.cos(phi),
          projX: 0,
          projY: 0,
          scale: 1,
          alpha: 1,
          radius: 6,
        };
      });
    };

    initNodes();

    let angleX = 0.003;
    let angleY = 0.003;

    // Listen to mouse moving inside canvas to tilt rotation direction
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      // Adjust rotation speed depending on distance from center
      angleY = (mx - centerX) * 0.00003;
      angleX = (my - centerY) * 0.00003;

      // Check collision
      let foundHover: ThreeDNode | null = null;
      let minDistance = 25; // Click radius target

      // Search only nodes facing the user (z < 0) for hover selection
      nodes.forEach((node) => {
        const dx = mx - node.projX;
        const dy = my - node.projY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < minDistance && node.z < 0) {
          minDistance = dist;
          foundHover = node;
        }
      });

      if (foundHover) {
        setHoveredSkill((foundHover as ThreeDNode).skill);
        selectedSkillRef.current = (foundHover as ThreeDNode).skill;
        document.body.style.cursor = "pointer";
      } else {
        setHoveredSkill(null);
        selectedSkillRef.current = null;
        document.body.style.cursor = "default";
      }
    };

    const handleMouseLeave = () => {
      angleX = 0.002;
      angleY = 0.002;
      setHoveredSkill(null);
      selectedSkillRef.current = null;
      document.body.style.cursor = "default";
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || 600;
      height = canvas.height = 500;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", handleResize);

    const rotateX = (node: ThreeDNode, angle: number) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const y1 = node.y * cos - node.z * sin;
      const z1 = node.z * cos + node.y * sin;
      node.y = y1;
      node.z = z1;
    };

    const rotateY = (node: ThreeDNode, angle: number) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const x1 = node.x * cos - node.z * sin;
      const z1 = node.z * cos + node.x * sin;
      node.x = x1;
      node.z = z1;
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw galaxy orbital background path
      ctx.beginPath();
      ctx.ellipse(centerX, centerY, 170, 70, Math.PI / 6, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(0, 240, 255, 0.04)";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(centerX, centerY, 120, 50, -Math.PI / 8, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(189, 0, 255, 0.04)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Rotate nodes and compute 3D projections
      nodes.forEach((node) => {
        rotateX(node, angleX);
        rotateY(node, angleY);

        node.scale = focalLength / (focalLength + node.z);
        node.projX = centerX + node.x * node.scale;
        node.projY = centerY + node.y * node.scale;
        node.alpha = Math.max(0.1, Math.min(1, 1 - node.z / 300));
      });

      // Painter's Algorithm: Sort nodes by Z value (draw back nodes first)
      const sortedNodes = [...nodes].sort((a, b) => b.z - a.z);

      // Draw nodes
      sortedNodes.forEach((node) => {
        const isHovered = selectedSkillRef.current?.name === node.skill.name;
        const isHighlighted = activeCategory === "all" || node.skill.category === activeCategory;
        const opacity = isHighlighted ? node.alpha : node.alpha * 0.18;

        // Draw small orbital connection rings
        if (isHighlighted && node.z < 0) {
          ctx.beginPath();
          ctx.arc(node.projX, node.projY, 12 * node.scale, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(0, 240, 255, ${opacity * 0.25})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }

        // Color coding depending on category
        let color = "#cbd5e1"; // slate-300
        if (node.skill.category === "ai") color = "#00f0ff"; // cyan
        else if (node.skill.category === "dev") color = "#bd00ff"; // purple
        else if (node.skill.category === "analyst") color = "#ffc700"; // gold

        // Draw node center dot
        ctx.beginPath();
        ctx.arc(node.projX, node.projY, node.radius * node.scale * (isHovered ? 1.5 : 1), 0, Math.PI * 2);
        ctx.fillStyle = color;
        
        // Add neon glow to selected category or hovered nodes
        if (isHighlighted) {
          ctx.shadowBlur = (isHovered ? 15 : 6) * node.scale;
          ctx.shadowColor = color;
        }
        ctx.fill();
        ctx.shadowBlur = 0; // reset

        // Draw skill label
        const fontSize = Math.floor(11 * node.scale * (isHovered ? 1.25 : 1));
        ctx.font = `${isHovered ? "bold" : "normal"} ${fontSize}px var(--font-orbitron)`;
        ctx.fillStyle = isHighlighted
          ? isHovered ? "#ffffff" : `rgba(241, 245, 249, ${opacity})`
          : `rgba(148, 163, 184, ${opacity})`;
        ctx.textAlign = "center";
        ctx.fillText(node.skill.name, node.projX, node.projY - 14 * node.scale);
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (canvas) {
        canvas.removeEventListener("mousemove", handleMouseMove);
        canvas.removeEventListener("mouseleave", handleMouseLeave);
      }
      window.removeEventListener("resize", handleResize);
    };
  }, [activeCategory]);

  return (
    <div className="w-full glass-panel border border-glass-border rounded-2xl p-6 relative flex flex-col md:flex-row gap-6 items-center overflow-hidden">
      
      {/* HUD Scanner lines */}
      <div className="absolute inset-0 bg-radial from-ai-cyan/5 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-4 left-4 font-mono text-[10px] text-ai-cyan/50 tracking-wider">
        SYS_MODULE: SKILLS_GALAXY_ORBIT
      </div>

      {/* Control Filters and Detail description card (Left side) */}
      <div className="w-full md:w-[40%] flex flex-col justify-between z-10 h-[380px]">
        <div>
          <h3 className="font-mono text-xs text-slate-400 tracking-wider uppercase mb-1">Interactive Core</h3>
          <h2 className="text-2xl font-bold font-orbitron tracking-tight mb-4 bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            Technical Stack
          </h2>
          
          <p className="text-slate-300 text-xs leading-relaxed mb-6 font-sans">
            Spin the 3D grid and hover over nodes to extract metadata, proficiency ratings, and specialized system applications.
          </p>

          {/* Filters */}
          <div className="flex flex-col gap-2.5">
            <button
              onClick={() => setActiveCategory("all")}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-mono text-left transition-all ${
                activeCategory === "all"
                  ? "bg-white/10 border-white/20 text-white font-bold"
                  : "bg-black/20 border-white/5 text-slate-400 hover:bg-white/5 hover:text-slate-200"
              }`}
            >
              <div className="w-2 h-2 rounded-full bg-slate-300" />
              <span>[00] SHOW_ALL_SYSTEMS</span>
            </button>
            <button
              onClick={() => setActiveCategory("ai")}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-mono text-left transition-all ${
                activeCategory === "ai"
                  ? "bg-ai-cyan/15 border-ai-cyan/35 text-white font-bold"
                  : "bg-black/20 border-white/5 text-slate-400 hover:bg-white/5 hover:text-slate-200"
              }`}
            >
              <Cpu className="w-3.5 h-3.5 text-ai-cyan" />
              <span>[01] ARTIFICIAL_INTELLIGENCE</span>
            </button>
            <button
              onClick={() => setActiveCategory("dev")}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-mono text-left transition-all ${
                activeCategory === "dev"
                  ? "bg-ai-purple/15 border-ai-purple/35 text-white font-bold"
                  : "bg-black/20 border-white/5 text-slate-400 hover:bg-white/5 hover:text-slate-200"
              }`}
            >
              <Server className="w-3.5 h-3.5 text-ai-purple" />
              <span>[02] FULL_STACK_DEV</span>
            </button>
            <button
              onClick={() => setActiveCategory("analyst")}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-mono text-left transition-all ${
                activeCategory === "analyst"
                  ? "bg-accent-gold/15 border-accent-gold/35 text-white font-bold"
                  : "bg-black/20 border-white/5 text-slate-400 hover:bg-white/5 hover:text-slate-200"
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5 text-accent-gold" />
              <span>[03] DATA_ANALYTICS</span>
            </button>
          </div>
        </div>

        {/* Selected Skill Info Card */}
        <div className="mt-4 p-3.5 rounded-xl bg-black/40 border border-white/5 min-h-[110px] flex flex-col justify-center transition-all">
          {hoveredSkill ? (
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="font-orbitron font-bold text-sm text-white">{hoveredSkill.name}</span>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${
                        i < hoveredSkill.level
                          ? hoveredSkill.category === "ai"
                            ? "fill-ai-cyan text-ai-cyan"
                            : hoveredSkill.category === "dev"
                            ? "fill-ai-purple text-ai-purple"
                            : "fill-accent-gold text-accent-gold"
                          : "text-slate-600"
                      }`}
                    />
                  ))}
                </div>
              </div>
              <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block mb-1.5">
                CLASS_TYPE // {hoveredSkill.category.toUpperCase()}
              </span>
              <p className="text-slate-300 text-[11px] leading-relaxed font-sans">{hoveredSkill.description}</p>
            </div>
          ) : (
            <div className="text-center py-2">
              <span className="font-mono text-[9px] text-slate-500 tracking-wider">
                HOVER NODES IN THE GALAXY SYSTEM TO EXTRACT CORE PROFICIENCY METRICS
              </span>
            </div>
          )}
        </div>
      </div>

      {/* The 3D Canvas Box (Right side) */}
      <div className="flex-1 w-full flex items-center justify-center relative min-h-[350px] md:min-h-[460px]">
        <canvas ref={canvasRef} className="w-full h-full max-w-[600px] z-10" />
        {/* Decorative Grid Lines behind Canvas */}
        <div className="absolute inset-0 bg-grid-white/[0.01] pointer-events-none" />
      </div>
    </div>
  );
}
