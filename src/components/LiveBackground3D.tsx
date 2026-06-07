"use client";

import React, { useEffect, useRef } from "react";

export default function LiveBackground3D() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Load images for 3D animated slideshow
    const imgUrls = ["/profile_front.png", "/profile_side.png"];
    const images: HTMLImageElement[] = [];
    let loadedCount = 0;

    imgUrls.forEach((url, idx) => {
      const img = new Image();
      img.src = url;
      img.onload = () => {
        images[idx] = img;
        loadedCount++;
      };
    });

    // Slideshow control state
    let activeIdx = 0;
    let nextIdx = 1;
    let transitionProgress = 0; // 0 to 1
    let time = 0;

    // Image translation parameters (Ken Burns effect)
    let zoomScale = 1.0;
    let panX = 0;
    let panY = 0;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    const animate = () => {
      time += 0.005;
      ctx.clearRect(0, 0, width, height);

      // Dark background fill
      ctx.fillStyle = "rgba(3, 3, 5, 0.85)";
      ctx.fillRect(0, 0, width, height);

      // Only draw images if loaded
      if (loadedCount >= imgUrls.length) {
        // Increment transitions
        transitionProgress += 0.0015;
        if (transitionProgress >= 1) {
          transitionProgress = 0;
          activeIdx = nextIdx;
          nextIdx = (nextIdx + 1) % imgUrls.length;
        }

        // Draw 3D Floating images (Ken Burns Slide Effect)
        ctx.save();
        ctx.globalCompositeOperation = "screen";

        // Slow periodic zooming and panning
        zoomScale = 1.1 + Math.sin(time * 0.5) * 0.08;
        panX = Math.cos(time * 0.4) * 20;
        panY = Math.sin(time * 0.3) * 15;

        // Draw active image
        const activeImg = images[activeIdx];
        if (activeImg) {
          const activeOpacity = 1 - transitionProgress;
          drawHologramImage(activeImg, activeOpacity, zoomScale, panX, panY);
        }

        // Draw next image (fading in)
        const nextImg = images[nextIdx];
        if (nextImg) {
          const nextOpacity = transitionProgress;
          const nextZoom = 1.1 + Math.sin((time + 5) * 0.5) * 0.08;
          const nextPanX = Math.cos((time + 5) * 0.4) * 20;
          const nextPanY = Math.sin((time + 5) * 0.3) * 15;
          drawHologramImage(nextImg, nextOpacity, nextZoom, nextPanX, nextPanY);
        }

        ctx.restore();
      }

      // Draw high-tech HUD overlays (grid lines, scanner lasers)
      drawHudLayer();

      animationFrameId = requestAnimationFrame(animate);
    };

    const drawHologramImage = (
      img: HTMLImageElement,
      opacity: number,
      scale: number,
      px: number,
      py: number
    ) => {
      if (!ctx) return;
      ctx.save();
      ctx.globalAlpha = opacity * 0.15; // Keep it subtle as background

      // Determine dimensions to center and crop nicely (cover style)
      const canvasRatio = width / height;
      const imgRatio = img.width / img.height;
      let drawW, drawH;

      if (canvasRatio > imgRatio) {
        drawW = width;
        drawH = width / imgRatio;
      } else {
        drawH = height;
        drawW = height * imgRatio;
      }

      // Center position
      const x = (width - drawW) / 2 + px;
      const y = (height - drawH) / 2 + py;

      // Translate to center for scaling rotation
      ctx.translate(width / 2, height / 2);
      ctx.scale(scale, scale);
      
      // Slight 3D rotation angle
      ctx.transform(1, Math.sin(time * 0.1) * 0.02, Math.cos(time * 0.15) * 0.01, 1, 0, 0);
      
      ctx.translate(-width / 2, -height / 2);

      // Draw original image
      ctx.drawImage(img, x, y, drawW, drawH);

      // Add holographic scanlines on top of the image
      ctx.globalAlpha = opacity * 0.06;
      ctx.fillStyle = "#00f0ff";
      for (let i = 0; i < height; i += 6) {
        ctx.fillRect(0, i, width, 2);
      }

      // Add cyan/purple RGB split color channel effect
      ctx.globalAlpha = opacity * 0.08;
      ctx.fillStyle = "#bd00ff"; // Purple channel tint shift
      ctx.drawImage(img, x - 3, y - 2, drawW, drawH);

      ctx.restore();
    };

    const drawHudLayer = () => {
      if (!ctx) return;

      // Draw full screen coordinate grid
      ctx.save();
      ctx.strokeStyle = "rgba(0, 240, 255, 0.015)";
      ctx.lineWidth = 1;

      const gridSize = 80;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw moving scanner line (sweep laser)
      const laserY = (time * 150) % height;
      ctx.beginPath();
      ctx.moveTo(0, laserY);
      ctx.lineTo(width, laserY);
      ctx.strokeStyle = "rgba(0, 240, 255, 0.04)";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Glowing edges at scanner intersection
      ctx.shadowBlur = 10;
      ctx.shadowColor = "#00f0ff";
      ctx.strokeStyle = "rgba(0, 240, 255, 0.1)";
      ctx.lineWidth = 0.5;
      ctx.stroke();
      ctx.shadowBlur = 0; // reset

      // Draw technical circular metrics in background
      ctx.strokeStyle = "rgba(189, 0, 255, 0.025)";
      ctx.beginPath();
      ctx.arc(width - 150, 150, 80, 0, Math.PI * 2);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.arc(width - 150, 150, 85, time, time + Math.PI / 2);
      ctx.strokeStyle = "rgba(0, 240, 255, 0.05)";
      ctx.stroke();

      ctx.restore();
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-30 w-full h-full pointer-events-none bg-dark-bg"
    />
  );
}
