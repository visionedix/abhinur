"use client";

import { useEffect, useRef } from "react";
import { couple } from "@/lib/content";

export function Finale() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let running = true;
    const sparks: { x: number; y: number; vx: number; vy: number; life: number; color: string }[] = [];
    const colors = ["#f8f1df", "#e2c98a", "#f3c1c4", "#fff"];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const burst = () => {
      const x = canvas.clientWidth * (0.2 + Math.random() * 0.6);
      const y = canvas.clientHeight * (0.15 + Math.random() * 0.35);
      const color = colors[Math.floor(Math.random() * colors.length)];
      for (let i = 0; i < 28; i++) {
        const a = (i / 28) * Math.PI * 2;
        const s = 0.4 + Math.random() * 1.4;
        sparks.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, color });
      }
    };
    let next = 0;

    const frame = (t: number) => {
      if (!running) return;
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      if (t > next) {
        burst();
        next = t + 1400 + Math.random() * 1200;
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.012;
        s.life -= 0.012;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = s.life;
        ctx.fillStyle = s.color;
        ctx.fillRect(s.x, s.y, 2, 2);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[#14080d] text-ivory">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent,rgba(12,4,6,0.45)_70%)]" />
      <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-6xl items-center gap-10 px-5 py-24 lg:grid-cols-2">
        <figure className="relative mx-auto w-full max-w-md border border-gold-300/50 p-2">
          <img
            src="/photos/couple/IMG_8868.jpg"
            alt="Abhishek and Nupur beside a carved pillar and a temple lake"
            className="aspect-[4/5] w-full object-cover object-[center_30%] shadow-card"
            loading="lazy"
          />
        </figure>
        <div className="text-center lg:text-left">
          <p className="font-display text-4xl leading-tight italic sm:text-5xl">{couple.invite}</p>
          <h2 className="mt-6 font-script text-6xl text-gold-100 sm:text-7xl">
            {couple.groom} <span className="text-blush">&</span> {couple.bride}
          </h2>
          <p className="mt-4 font-royal text-[0.72rem] tracking-[0.22em] text-gold-300 uppercase">{couple.closing}</p>
          <p className="mt-4 font-display text-2xl italic text-ivory/80">{couple.dateLine}</p>
        </div>
      </div>
    </section>
  );
}
