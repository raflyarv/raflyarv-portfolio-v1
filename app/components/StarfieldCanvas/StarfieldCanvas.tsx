"use client";

import { useEffect, useRef } from "react";

interface AmbientStar {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  twinklePeriodSec: number; // 4.5s - 9.5s (well under 3 flashes/sec)
  twinklePhase: number;
  vx: number; // px/sec
  vy: number; // px/sec
  depth: number;
  gold: boolean;
  glint: boolean; // subtle 4-point cross sparkle
}

interface ConstellationStar {
  name: string;
  u: number; // local sky-chart x in [-1..1] (East = -u, West = +u)
  v: number; // local sky-chart y in [-1..1] (North = -v, South = +v)
  radius: number;
  twinklePeriodSec: number;
  twinklePhase: number;
}

interface ConstellationDef {
  id: string;
  label: string;
  anchorDesktop: { x: number; y: number };
  anchorMobile: { x: number; y: number };
  stars: ConstellationStar[];
  edges: [number, number][];
}

// Approximate J2000 Hipparcos RA/Dec tangent-plane sky-chart projections
// (consistent sky orientation: North = -v, South = +v, East = -u, West = +u)
const CONSTELLATIONS: ConstellationDef[] = [
  {
    id: "leo",
    label: "LEO",
    anchorDesktop: { x: 0.82, y: 0.2 },
    anchorMobile: { x: 0.74, y: 0.16 },
    stars: [
      { name: "Regulus", u: 0.63, v: 0.48, radius: 2.2, twinklePeriodSec: 6.2, twinklePhase: 0.4 },
      { name: "Eta", u: 0.65, v: 0.15, radius: 1.5, twinklePeriodSec: 7.4, twinklePhase: 1.8 },
      { name: "Algieba", u: 0.45, v: -0.06, radius: 1.9, twinklePeriodSec: 5.8, twinklePhase: 2.7 },
      { name: "Adhafera", u: 0.5, v: -0.3, radius: 1.5, twinklePeriodSec: 8.1, twinklePhase: 0.9 },
      { name: "Rasalas", u: 0.89, v: -0.48, radius: 1.5, twinklePeriodSec: 6.9, twinklePhase: 3.5 },
      { name: "Algenubi", u: 1.0, v: -0.33, radius: 1.6, twinklePeriodSec: 7.7, twinklePhase: 4.1 },
      { name: "Zosma", u: -0.43, v: -0.11, radius: 1.6, twinklePeriodSec: 6.5, twinklePhase: 2.1 },
      { name: "Chertan", u: -0.43, v: 0.24, radius: 1.5, twinklePeriodSec: 8.6, twinklePhase: 5.0 },
      { name: "Denebola", u: -1.0, v: 0.3, radius: 1.9, twinklePeriodSec: 5.4, twinklePhase: 1.2 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [2, 6],
      [6, 8],
      [8, 7],
      [7, 6],
      [7, 0],
    ],
  },
  {
    id: "gemini",
    label: "GEMINI",
    anchorDesktop: { x: 0.15, y: 0.74 },
    anchorMobile: { x: 0.24, y: 0.52 },
    stars: [
      { name: "Castor", u: -0.76, v: -0.91, radius: 2.1, twinklePeriodSec: 5.9, twinklePhase: 1.1 },
      { name: "Pollux", u: -1.0, v: -0.54, radius: 2.2, twinklePeriodSec: 6.7, twinklePhase: 3.2 },
      { name: "Mebsuta", u: 0.36, v: -0.26, radius: 1.5, twinklePeriodSec: 7.8, twinklePhase: 0.5 },
      { name: "Tejat", u: 0.82, v: -0.01, radius: 1.5, twinklePeriodSec: 8.3, twinklePhase: 2.4 },
      { name: "Propus", u: 1.0, v: -0.01, radius: 1.4, twinklePeriodSec: 9.0, twinklePhase: 4.6 },
      { name: "Mekbuda", u: -0.09, v: 0.17, radius: 1.5, twinklePeriodSec: 6.4, twinklePhase: 1.9 },
      { name: "Wasat", u: -0.44, v: 0.04, radius: 1.5, twinklePeriodSec: 7.2, twinklePhase: 5.2 },
      { name: "Alhena", u: 0.5, v: 0.57, radius: 1.9, twinklePeriodSec: 5.5, twinklePhase: 2.9 },
      { name: "Alzirr", u: 0.33, v: 0.91, radius: 1.5, twinklePeriodSec: 8.0, twinklePhase: 0.7 },
      { name: "Kappa", u: -0.98, v: -0.19, radius: 1.4, twinklePeriodSec: 7.5, twinklePhase: 3.8 },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [2, 3],
      [3, 4],
      [1, 6],
      [6, 5],
      [5, 7],
      [1, 9],
      [6, 8],
      [7, 8],
    ],
  },
  {
    id: "pisces",
    label: "PISCES",
    anchorDesktop: { x: 0.81, y: 0.79 },
    anchorMobile: { x: 0.74, y: 0.84 },
    stars: [
      { name: "Alrescha", u: -1.0, v: 0.65, radius: 1.9, twinklePeriodSec: 6.1, twinklePhase: 0.3 },
      { name: "Nu", u: -0.75, v: 0.51, radius: 1.4, twinklePeriodSec: 8.4, twinklePhase: 2.2 },
      { name: "Omega", u: 0.49, v: 0.44, radius: 1.5, twinklePeriodSec: 7.1, twinklePhase: 4.5 },
      { name: "Iota", u: 0.72, v: 0.51, radius: 1.5, twinklePeriodSec: 6.8, twinklePhase: 1.6 },
      { name: "Lambda", u: 0.7, v: 0.7, radius: 1.4, twinklePeriodSec: 9.1, twinklePhase: 3.1 },
      { name: "Kappa", u: 0.88, v: 0.73, radius: 1.4, twinklePeriodSec: 7.9, twinklePhase: 5.4 },
      { name: "Gamma", u: 1.0, v: 0.62, radius: 1.5, twinklePeriodSec: 6.3, twinklePhase: 0.8 },
      { name: "Theta", u: 0.87, v: 0.47, radius: 1.4, twinklePeriodSec: 8.7, twinklePhase: 2.7 },
      { name: "Omicron", u: -0.8, v: 0.33, radius: 1.4, twinklePeriodSec: 7.4, twinklePhase: 4.0 },
      { name: "Eta", u: -0.63, v: 0.02, radius: 1.6, twinklePeriodSec: 5.7, twinklePhase: 1.4 },
      { name: "Tau", u: -0.39, v: -0.73, radius: 1.5, twinklePeriodSec: 6.6, twinklePhase: 3.6 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 3],
      [0, 8],
      [8, 9],
      [9, 10],
    ],
  },
];

export default function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrameId = 0;
    let lastFrameTime = performance.now();
    let hasMouseMoved = false;

    const mouse = {
      x: width * 0.5,
      y: height * 0.5,
      targetX: width * 0.5,
      targetY: height * 0.5,
    };

    let stars: AmbientStar[] = [];

    const createStars = () => {
      const count = Math.min(
        110,
        Math.max(55, Math.floor((width * height) / 17000))
      );
      stars = Array.from({ length: count }, (_, idx) => {
        const glint = idx < 16;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius: glint ? Math.random() * 0.6 + 0.9 : Math.random() * 1.15 + 0.35,
          baseAlpha: glint
            ? Math.random() * 0.16 + 0.22
            : Math.random() * 0.34 + 0.12,
          twinklePeriodSec: Math.random() * 5.0 + 4.5, // 4.5s - 9.5s (0.10-0.22 Hz)
          twinklePhase: Math.random() * Math.PI * 2,
          vx: (Math.random() - 0.5) * 3.8, // px/sec
          vy: -(Math.random() * 4.2 + 1.1), // px/sec
          depth: Math.random() * 0.75 + 0.2,
          gold: Math.random() < 0.28,
          glint,
        };
      });
    };

    const drawGlintCross = (
      x: number,
      y: number,
      arm: number,
      gold: boolean,
      alpha: number
    ) => {
      ctx.save();
      ctx.strokeStyle = gold
        ? `rgba(248, 229, 89, ${alpha * 0.8})`
        : `rgba(255, 255, 255, ${alpha * 0.75})`;
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(x - arm, y);
      ctx.lineTo(x + arm, y);
      ctx.moveTo(x, y - arm);
      ctx.lineTo(x, y + arm);
      ctx.stroke();
      ctx.restore();
    };

    const drawConstellations = (
      timeSec: number,
      normParallaxX: number,
      normParallaxY: number,
      allowDynamic: boolean
    ) => {
      // Aspect-ratio-safe uniform scale from shorter viewport dimension
      const unitScale = Math.min(
        Math.max(Math.min(width, height) * 0.16, 72),
        155
      );
      const pad = unitScale * 0.85;
      const isMobile = width < 768;

      for (const constellation of CONSTELLATIONS) {
        const anchor = isMobile
          ? constellation.anchorMobile
          : constellation.anchorDesktop;

        const baseCx = Math.min(Math.max(anchor.x * width, pad), width - pad);
        const baseCy = Math.min(Math.max(anchor.y * height, pad), height - pad);
        const cx = baseCx - (allowDynamic ? normParallaxX * 0.35 : 0);
        const cy = baseCy - (allowDynamic ? normParallaxY * 0.35 : 0);

        let proximity = 0;
        if (allowDynamic && hasMouseMoved) {
          const dist = Math.hypot(mouse.x - cx, mouse.y - cy);
          proximity = Math.max(0, 1 - dist / 240);
        }

        const projected = constellation.stars.map((s) => ({
          ...s,
          px: cx + s.u * unitScale,
          py: cy + s.v * unitScale,
        }));

        // Constellation lines
        const lineAlpha = 0.085 + proximity * 0.095;
        ctx.save();
        ctx.strokeStyle = `rgba(248, 229, 89, ${lineAlpha})`;
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        for (const [a, b] of constellation.edges) {
          const sa = projected[a];
          const sb = projected[b];
          if (!sa || !sb) continue;
          ctx.moveTo(sa.px, sa.py);
          ctx.lineTo(sb.px, sb.py);
        }
        ctx.stroke();
        ctx.restore();

        // Constellation anchor stars
        for (const star of projected) {
          const pulse = allowDynamic
            ? Math.sin(
                (timeSec * Math.PI * 2) / star.twinklePeriodSec +
                  star.twinklePhase
              ) *
                0.16 +
              0.84
            : 1;
          const starAlpha = Math.min(
            0.78,
            (0.32 + proximity * 0.28) * pulse
          );

          // Soft radial halo
          const halo = ctx.createRadialGradient(
            star.px,
            star.py,
            0,
            star.px,
            star.py,
            star.radius * 3.4
          );
          halo.addColorStop(0, `rgba(248, 229, 89, ${starAlpha * 0.45})`);
          halo.addColorStop(1, "rgba(248, 229, 89, 0)");
          ctx.beginPath();
          ctx.arc(star.px, star.py, star.radius * 3.4, 0, Math.PI * 2);
          ctx.fillStyle = halo;
          ctx.fill();

          // Star core
          ctx.beginPath();
          ctx.arc(star.px, star.py, star.radius * 0.75, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 250, 225, ${starAlpha})`;
          ctx.fill();
        }

        // Subtle Latin label
        const labelAlpha = 0.09 + proximity * 0.13;
        const maxY = Math.max(...projected.map((s) => s.py));
        ctx.save();
        ctx.font = '500 9px "Martian Mono", monospace';
        ctx.fillStyle = `rgba(255, 255, 255, ${labelAlpha})`;
        ctx.textAlign = "center";
        ctx.fillText(constellation.label, cx, Math.min(height - 12, maxY + 18));
        ctx.restore();
      }
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      drawConstellations(0, 0, 0, false);
      for (const s of stars) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = s.gold
          ? `rgba(248, 229, 89, ${s.baseAlpha})`
          : `rgba(255, 255, 255, ${s.baseAlpha})`;
        ctx.fill();
        if (s.glint) {
          drawGlintCross(s.x, s.y, s.radius * 2.8, s.gold, s.baseAlpha * 0.7);
        }
      }
    };

    const resize = () => {
      // Explicit DPR cap <= 2 to stay sharp without excessive fill-rate cost
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createStars();
      if (prefersReducedMotion) {
        drawStatic();
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      hasMouseMoved = true;
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    const render = (now: number) => {
      if (prefersReducedMotion || document.hidden) {
        animationFrameId = 0;
        return;
      }

      const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
      lastFrameTime = now;
      const timeSec = now / 1000;

      const lerpFactor = 1 - Math.exp(-3.6 * dt);
      mouse.x += (mouse.targetX - mouse.x) * lerpFactor;
      mouse.y += (mouse.targetY - mouse.y) * lerpFactor;

      if (glowRef.current && hasMouseMoved) {
        glowRef.current.style.background = `radial-gradient(520px circle at ${mouse.x}px ${mouse.y}px, rgba(248, 229, 89, 0.055), rgba(145, 110, 200, 0.032) 38%, transparent 72%)`;
      }

      const normX = (mouse.x / width - 0.5) * 16;
      const normY = (mouse.y / height - 0.5) * 16;

      ctx.clearRect(0, 0, width, height);
      drawConstellations(timeSec, normX, normY, true);

      for (const s of stars) {
        s.x += s.vx * dt;
        s.y += s.vy * dt;

        if (s.x < -6) s.x = width + 6;
        if (s.x > width + 6) s.x = -6;
        if (s.y < -6) s.y = height + 6;
        if (s.y > height + 6) s.y = -6;

        // Slow, WCAG-safe sinusoidal twinkle (4.5s - 9.5s period)
        const wave =
          Math.sin(
            (timeSec * Math.PI * 2) / s.twinklePeriodSec + s.twinklePhase
          ) *
            0.5 +
          0.5;
        const alpha = s.glint
          ? 0.15 + wave * 0.27 // 0.15 - 0.42 noticeable low-opacity twinkle
          : Math.min(0.65, Math.max(0.08, s.baseAlpha * (0.65 + wave * 0.45)));

        const drawX = s.x - normX * s.depth;
        const drawY = s.y - normY * s.depth;

        ctx.beginPath();
        ctx.arc(drawX, drawY, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = s.gold
          ? `rgba(248, 229, 89, ${alpha})`
          : `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();

        if (s.glint) {
          const arm = s.radius * (2.2 + wave * 1.4);
          drawGlintCross(drawX, drawY, arm, s.gold, alpha);
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    const stopLoop = (renderStaticFrame: boolean) => {
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
      window.removeEventListener("mousemove", handleMouseMove);
      if (glowRef.current) {
        glowRef.current.style.background = "none";
      }
      if (renderStaticFrame) {
        drawStatic();
      }
    };

    const startLoop = () => {
      if (prefersReducedMotion || document.hidden || animationFrameId) return;
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      lastFrameTime = performance.now();
      animationFrameId = window.requestAnimationFrame(render);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (animationFrameId) {
          window.cancelAnimationFrame(animationFrameId);
          animationFrameId = 0;
        }
      } else if (!prefersReducedMotion) {
        startLoop();
      }
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      if (prefersReducedMotion) {
        stopLoop(true);
      } else {
        startLoop();
      }
    };

    resize();
    if (prefersReducedMotion) {
      drawStatic();
    } else {
      startLoop();
    }

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      stopLoop(false);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionQuery.removeEventListener("change", handleMotionChange);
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
        className="fixed inset-0 z-0 pointer-events-none hidden lg:block transition-opacity duration-500 motion-reduce:hidden"
      />
    </>
  );
}
