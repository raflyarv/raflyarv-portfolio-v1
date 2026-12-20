"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  driftX: number;
  driftY: number;
  depth: number;
  gold: boolean;
}

export default function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrameId = 0;

    const mouse = { x: width * 0.5, y: height * 0.5, targetX: width * 0.5, targetY: height * 0.5 };
    let stars: Star[] = [];

    const createStars = () => {
      const count = Math.min(85, Math.max(40, Math.floor((width * height) / 22000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.3 + 0.35,
        baseAlpha: Math.random() * 0.45 + 0.12,
        twinkleSpeed: Math.random() * 0.008 + 0.003,
        twinklePhase: Math.random() * Math.PI * 2,
        driftX: (Math.random() - 0.5) * 0.07,
        driftY: -(Math.random() * 0.08 + 0.02),
        depth: Math.random() * 0.8 + 0.2,
        gold: Math.random() < 0.24,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createStars();
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = s.gold
          ? `rgba(248, 229, 89, ${s.baseAlpha})`
          : `rgba(255, 255, 255, ${s.baseAlpha})`;
        ctx.fill();
      }
    };

    resize();

    if (prefersReducedMotion) {
      drawStatic();
      const handleReducedResize = () => {
        resize();
        drawStatic();
      };
      window.addEventListener("resize", handleReducedResize);
      return () => window.removeEventListener("resize", handleReducedResize);
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("resize", resize);

    let tick = 0;
    const render = () => {
      tick += 1;
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;

      if (glowRef.current) {
        glowRef.current.style.background = `radial-gradient(520px circle at ${mouse.x}px ${mouse.y}px, rgba(248, 229, 89, 0.06), rgba(145, 110, 200, 0.035) 38%, transparent 72%)`;
      }

      const normX = (mouse.x / width - 0.5) * 18;
      const normY = (mouse.y / height - 0.5) * 18;

      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        s.x += s.driftX;
        s.y += s.driftY;

        if (s.x < -4) s.x = width + 4;
        if (s.x > width + 4) s.x = -4;
        if (s.y < -4) s.y = height + 4;
        if (s.y > height + 4) s.y = -4;

        const twinkle =
          Math.sin(tick * s.twinkleSpeed + s.twinklePhase) * 0.2 + 0.85;
        const alpha = Math.min(0.85, Math.max(0.06, s.baseAlpha * twinkle));

        const drawX = s.x - normX * s.depth;
        const drawY = s.y - normY * s.depth;

        ctx.beginPath();
        ctx.arc(drawX, drawY, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = s.gold
          ? `rgba(248, 229, 89, ${alpha})`
          : `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none"
      />
      <div
        ref={glowRef}
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none hidden lg:block transition-opacity duration-500"
      />
    </>
  );
}
