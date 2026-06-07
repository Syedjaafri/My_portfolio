"use client";

import React, { useState, useEffect, useRef } from "react";
import { MoveHorizontal, Eye, Shield, Compass } from "lucide-react";

export default function HeroHologram() {
  const [frameIndex, setFrameIndex] = useState(0); // 0 = Front, 1 = Front-Side, 2 = Side, 3 = Back
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hudStats, setHudStats] = useState({
    ang: 0,
    depth: 98.4,
    power: 100,
    status: "STABLE",
  });

  // Automatically rotate a bit in the beginning or based on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollRatio = window.scrollY / (window.innerHeight || 1);
      // Map scroll ratio to 4 frames (0 to 3)
      const targetFrame = Math.floor(scrollRatio * 8) % 4;
      setFrameIndex(targetFrame);
      
      setHudStats((prev) => ({
        ...prev,
        ang: targetFrame * 90,
        depth: Number((98.4 - scrollRatio * 5).toFixed(1)),
        status: scrollRatio > 0.5 ? "SCANNING" : "STABLE",
      }));
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Drag to rotate logic
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    startX.current = e.clientX;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - startX.current;
    if (Math.abs(dx) > 40) {
      const direction = dx > 0 ? 1 : -1;
      setFrameIndex((prev) => (prev + direction + 4) % 4);
      startX.current = e.clientX;
      setHudStats((prev) => ({
        ...prev,
        ang: ((frameIndex + direction + 4) % 4) * 90,
      }));
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch support for mobile devices
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    startX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const dx = e.touches[0].clientX - startX.current;
    if (Math.abs(dx) > 30) {
      const direction = dx > 0 ? 1 : -1;
      setFrameIndex((prev) => (prev + direction + 4) % 4);
      startX.current = e.touches[0].clientX;
      setHudStats((prev) => ({
        ...prev,
        ang: ((frameIndex + direction + 4) % 4) * 90,
      }));
    }
  };

  // Maps frame index to CSS background position percentage
  const bgPositions = ["0%", "33.33%", "66.66%", "100%"];
  const angleLabels = ["0° FRONT", "90° TILT-R", "180° SIDE-R", "270° BACK"];

  return (
    <div className="relative flex flex-col items-center justify-center w-full max-w-[480px] aspect-[4/5] mx-auto select-none">
      
      {/* Cinematic Glowing Background Aura */}
      <div className="absolute inset-0 bg-radial from-ai-cyan/15 via-ai-purple/5 to-transparent rounded-full blur-3xl scale-95 pointer-events-none -z-10 animate-pulse-slow" />

      {/* Futuristic Orbiting HUD Rings */}
      <div className="absolute inset-0 border border-dashed border-ai-cyan/20 rounded-full scale-105 animate-spin-slow pointer-events-none" />
      <div className="absolute inset-4 border border-ai-purple/10 rounded-full scale-100 animate-spin pointer-events-none [animation-duration:35s] [animation-direction:reverse]" />
      
      {/* Outer target reticles */}
      <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-ai-cyan/40" />
      <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-ai-cyan/40" />
      <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-ai-cyan/40" />
      <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-ai-cyan/40" />

      {/* Hologram Card Outer Frame */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
        className={`relative w-[92%] h-[92%] glass-panel rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing flex flex-col justify-between p-4 hud-scanline transition-all duration-300 ${
          isDragging ? "border-ai-cyan/30 shadow-[0_0_30px_rgba(0,240,255,0.15)]" : "border-glass-border"
        }`}
      >
        {/* Top HUD Data Bar */}
        <div className="flex justify-between items-center text-[10px] font-mono text-ai-cyan/60 tracking-wider">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-ai-cyan rounded-full animate-ping" />
            <span>AGENT_ID: JAAFRI_A.01</span>
          </div>
          <div className="flex items-center gap-2">
            <Eye className="w-3.5 h-3.5 text-ai-cyan animate-pulse" />
            <span>360_CAM: {angleLabels[frameIndex]}</span>
          </div>
        </div>

        {/* The 3D Sliced Hologram Canvas */}
        <div className="relative flex-1 w-full flex items-center justify-center my-4 overflow-hidden">
          
          {/* Scanning Line overlay */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-ai-cyan to-transparent animate-scan z-10" />

          {/* Sliced Background Image */}
          <div
            className="w-full h-full max-w-[280px] max-h-[380px] bg-no-repeat transition-all duration-200"
            style={{
              backgroundImage: "url('/profile_360_composite.png')",
              backgroundSize: "400% 100%",
              backgroundPosition: `${bgPositions[frameIndex]} 0%`,
              filter: `drop-shadow(0 0 15px rgba(0,240,255,0.2)) hue-rotate(${frameIndex * 15}deg) contrast(1.05)`,
            }}
          />

          {/* holographic depth lines */}
          <div className="absolute inset-0 bg-radial from-transparent via-transparent to-[#030305]/60 pointer-events-none" />

          {/* Tech HUD UI Overlays (Compass/Targets) */}
          <div className="absolute bottom-6 right-6 w-16 h-16 border border-ai-cyan/15 rounded-full flex items-center justify-center pointer-events-none animate-spin-slow">
            <Compass className="w-8 h-8 text-ai-cyan/30" />
          </div>
          
          {/* Drag to Rotate floating indicator */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/5 text-[9px] font-mono text-slate-300 animate-bounce">
            <MoveHorizontal className="w-3 h-3 text-ai-cyan" />
            <span>DRAG / SCROLL TO ROTATE</span>
          </div>
        </div>

        {/* Bottom HUD Metadata */}
        <div className="flex justify-between items-end border-t border-white/5 pt-3 font-mono text-[9px] text-slate-400">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1">
              <Shield className="w-3 h-3 text-ai-purple" />
              <span>SYS_STATUS: <span className="text-ai-cyan font-bold">{hudStats.status}</span></span>
            </div>
            <span>RESOLUTION: 1080p (HQ)</span>
          </div>
          <div className="text-right flex flex-col gap-0.5">
            <span>AZIMUTH: {hudStats.ang}°</span>
            <span>PROXIMITY_DEPTH: {hudStats.depth}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
