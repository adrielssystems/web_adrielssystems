"use client";

import { useEffect, useRef } from "react";

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      canvas.style.display = "none";
      return;
    }

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Use a simple array of objects
    type Part = { x: number; y: number; sz: number; sx: number; sy: number; op: number };
    const parts: Part[] = [];
    for (let i = 0; i < 40; i++) {
      parts.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        sz: Math.random() * 2 + 0.5,
        sx: (Math.random() - 0.5) * 0.3,
        sy: (Math.random() - 0.5) * 0.3,
        op: Math.random() * 0.4 + 0.1,
      });
    }

    let running = true;

    const draw = () => {
      if (!running) return;
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);

      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        p.x += p.sx;
        p.y += p.sy;
        if (p.x < 0 || p.x > canvas!.width) p.sx *= -1;
        if (p.y < 0 || p.y > canvas!.height) p.sy *= -1;

        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.sz, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(0, 242, 255, ${p.op})`;
        ctx!.fill();
      }

      for (let i = 0; i < parts.length; i++) {
        for (let j = i + 1; j < parts.length; j++) {
          const dx = parts[i].x - parts[j].x;
          const dy = parts[i].y - parts[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx!.beginPath();
            ctx!.moveTo(parts[i].x, parts[i].y);
            ctx!.lineTo(parts[j].x, parts[j].y);
            ctx!.strokeStyle = `rgba(0, 242, 255, ${0.03 * (1 - dist / 120)})`;
            ctx!.stroke();
          }
        }
      }

      requestAnimationFrame(draw);
    };

    const anim = requestAnimationFrame(draw);

    return () => {
      running = false;
      cancelAnimationFrame(anim);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}
