"use client";

import React, { useState, useEffect, useRef } from "react";
import { Terminal, Send, Mail, Phone, Download, Check } from "lucide-react";
import confetti from "canvas-confetti";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

interface CommandLog {
  text: string;
  type: "input" | "system" | "error" | "success";
}

export default function FuturisticContact() {
  // Form State
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Terminal State
  const [inputVal, setInputVal] = useState("");
  const [terminalLogs, setTerminalLogs] = useState<CommandLog[]>([
    { text: "Syed Ahamed Jaafri A // Secure Console Node [v1.0.4]", type: "system" },
    { text: "Connection status: ESTABLISHED.", type: "system" },
    { text: "Type 'help' to review directory listings.", type: "system" },
    { text: "", type: "system" }
  ]);
  const terminalEndRef = useRef<HTMLDivElement | null>(null);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [terminalLogs]);

  // Form Submit Handler
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    // Simulate API request
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);

    // Trigger celebration confetti
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#00f0ff", "#bd00ff", "#ffffff"]
    });

    // Append to Terminal logs
    setTerminalLogs((prev) => [
      ...prev,
      { text: `> system --register-lead "${formData.name}"`, type: "input" },
      { text: "SYSTEM_MSG: Lead registered successfully. Handshake complete.", type: "success" }
    ]);
  };

  // Terminal Command Parser
  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    const newLogs: CommandLog[] = [...terminalLogs, { text: `> ${inputVal}`, type: "input" }];

    switch (cmd) {
      case "help":
        newLogs.push(
          { text: "AVAILABLE COMMANDS:", type: "system" },
          { text: "  about   - Fetch Syed's engineering summary", type: "system" },
          { text: "  skills  - Show top technical specializations", type: "system" },
          { text: "  resume  - Launch resume download pipeline", type: "system" },
          { text: "  clear   - Wipe console histories", type: "system" },
          { text: "  contact - Auto-focus message interface", type: "system" }
        );
        break;
      case "about":
        newLogs.push({
          text: "B.Tech in Artificial Intelligence & Data Science from Anna University. Focus on agent workflows, full-stack, and dashboard analytics.",
          type: "system"
        });
        break;
      case "skills":
        newLogs.push({
          text: "CORE: Python, React, RAG, AI Agents, Node.js, SQL, Power BI, MongoDB, Java.",
          type: "system"
        });
        break;
      case "resume":
        newLogs.push({ text: "SYSTEM: Initializing resume payload stream...", type: "system" });
        // Trigger file download
        const link = document.createElement("a");
        link.href = "#"; // Replace with real resume link path
        link.download = "Syed_Ahamed_Jaafri_A_Resume.pdf";
        link.click();
        newLogs.push({ text: "SUCCESS: Payload downloaded successfully.", type: "success" });
        break;
      case "contact":
        newLogs.push({ text: "Please use the panel on the right to transmit details directly.", type: "system" });
        break;
      case "clear":
        setTerminalLogs([]);
        setInputVal("");
        return;
      default:
        newLogs.push({ text: `ERR: Command not found: "${cmd}". Type 'help' for directory.`, type: "error" });
    }

    setTerminalLogs(newLogs);
    setInputVal("");
  };

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
      
      {/* Interactive Terminal (Left) */}
      <div className="glass-panel border border-glass-border rounded-2xl flex flex-col min-h-[380px] bg-black/75 overflow-hidden">
        
        {/* Terminal Header Tab */}
        <div className="bg-white/5 border-b border-white/5 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-ai-cyan" />
            <span className="font-mono text-[10px] text-slate-300 font-bold uppercase tracking-wider">
              Secure Terminal Shell
            </span>
          </div>
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
          </div>
        </div>

        {/* Terminal Output Logs */}
        <div className="flex-1 p-4 font-mono text-[11px] overflow-y-auto max-h-[300px] flex flex-col gap-1.5 scrollbar-thin">
          {terminalLogs.map((log, index) => (
            <div
              key={index}
              className={`leading-relaxed ${
                log.type === "input"
                  ? "text-white"
                  : log.type === "error"
                  ? "text-rose-400"
                  : log.type === "success"
                  ? "text-emerald-400"
                  : "text-ai-cyan/80"
              }`}
            >
              {log.text}
            </div>
          ))}
          <div ref={terminalEndRef} />
        </div>

        {/* Terminal Input Form */}
        <form onSubmit={handleTerminalSubmit} className="border-t border-white/5 bg-black/40 p-2.5 flex items-center gap-2">
          <span className="font-mono text-[11px] text-ai-cyan font-bold select-none ml-1.5">&gt;</span>
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type 'help' and press Enter..."
            className="flex-1 bg-transparent border-0 outline-none focus:ring-0 font-mono text-[11px] text-white placeholder-slate-600"
          />
        </form>
      </div>

      {/* Standard Form panel (Right) */}
      <div className="glass-panel border border-glass-border rounded-2xl p-6 md:p-7 flex flex-col justify-between">
        
        {/* Form header */}
        <div className="mb-4">
          <span className="font-mono text-[9px] text-ai-purple uppercase tracking-widest block mb-1">
            Data Packet Link
          </span>
          <h3 className="font-orbitron font-bold text-lg text-white">
            Transmit Messages
          </h3>
        </div>

        {submitted ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-emerald-950/10 border border-emerald-500/10 rounded-xl my-4">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-3">
              <Check className="w-6 h-6 text-emerald-400" />
            </div>
            <h4 className="font-orbitron font-bold text-sm text-white mb-1">Transmission Success</h4>
            <p className="text-slate-400 text-xs font-sans leading-relaxed max-w-[240px]">
              Your connection handshake completed. Syed will reply shortly.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-5 text-[10px] font-mono text-ai-cyan hover:underline"
            >
              RESET_HANDSHAKE
            </button>
          </div>
        ) : (
          <form onSubmit={handleFormSubmit} className="flex-1 flex flex-col gap-4 my-2">
            <div>
              <label className="font-mono text-[9px] text-slate-500 uppercase block mb-1">
                Name // Identifier
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Recruiter at Google"
                className="w-full bg-black/35 border border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none focus:border-ai-cyan/50 focus:shadow-[0_0_15px_rgba(0,240,255,0.08)] transition-all font-sans"
              />
            </div>
            <div>
              <label className="font-mono text-[9px] text-slate-500 uppercase block mb-1">
                Email // Endpoint
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="recruiter@company.com"
                className="w-full bg-black/35 border border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none focus:border-ai-cyan/50 focus:shadow-[0_0_15px_rgba(0,240,255,0.08)] transition-all font-sans"
              />
            </div>
            <div>
              <label className="font-mono text-[9px] text-slate-500 uppercase block mb-1">
                Message // Payload
              </label>
              <textarea
                required
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Describe your project, timeline, or interview booking details..."
                className="w-full bg-black/35 border border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none focus:border-ai-cyan/50 focus:shadow-[0_0_15px_rgba(0,240,255,0.08)] transition-all resize-none font-sans"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-2 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-ai-cyan via-ai-indigo to-ai-purple text-xs font-mono text-white tracking-widest uppercase transition-all duration-300 hover:opacity-90 glow-cyan disabled:opacity-50 disabled:cursor-not-allowed font-bold"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>TRANSMITTING...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>TRANSMIT_DATAPACKET</span>
                </>
              )}
            </button>
          </form>
        )}

        {/* Quick Credentials Links Footer */}
        <div className="flex justify-between items-center border-t border-white/5 pt-4 font-mono text-[9px] text-slate-400">
          <div className="flex gap-2">
            <a
              href="mailto:jaafri474@gmail.com"
              className="p-2 bg-white/5 rounded-lg border border-white/5 hover:border-ai-cyan/20 hover:text-white transition-all"
            >
              <Mail className="w-3.5 h-3.5" />
            </a>
            <a
              href="tel:+916369407226"
              className="p-2 bg-white/5 rounded-lg border border-white/5 hover:border-ai-cyan/20 hover:text-white transition-all"
            >
              <Phone className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://www.linkedin.com/in/syed-ahamed-jaafri-a-27650a243"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white/5 rounded-lg border border-white/5 hover:border-ai-cyan/20 hover:text-white transition-all"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://github.com/jaafri474"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white/5 rounded-lg border border-white/5 hover:border-ai-cyan/20 hover:text-white transition-all"
            >
              <GithubIcon className="w-3.5 h-3.5" />
            </a>
          </div>

          <button
            onClick={() => {
              // Trigger resume payload from CLI
              const link = document.createElement("a");
              link.href = "#";
              link.download = "Syed_Ahamed_Jaafri_A_Resume.pdf";
              link.click();
            }}
            className="flex items-center gap-1 text-[10px] text-slate-300 hover:text-white transition-all"
          >
            <Download className="w-3 h-3 text-ai-cyan animate-bounce" />
            <span>RESUME.PDF</span>
          </button>
        </div>

      </div>

    </div>
  );
}
