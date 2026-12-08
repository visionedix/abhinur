"use client";

import { useEffect, useRef, useState } from "react";
import { couple } from "@/lib/content";
import { Eyebrow, Flourish } from "./ui";

function paintFoil(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const g = ctx.createLinearGradient(0, 0, rect.width, rect.height);
  g.addColorStop(0, "#8c6a32");
  g.addColorStop(0.35, "#f8f1df");
  g.addColorStop(0.55, "#c4a15b");
  g.addColorStop(1, "#f0e2bc");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, rect.width, rect.height);
  ctx.globalAlpha = 0.22;
  ctx.fillStyle = "#fff";
  for (let i = 0; i < 90; i++) {
    ctx.beginPath();
    ctx.arc(Math.random() * rect.width, Math.random() * rect.height, Math.random() * 1.4, 0, 7);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.strokeStyle = "rgba(90, 50, 20, 0.45)";
  ctx.lineWidth = 1;
  ctx.strokeRect(16, 16, rect.width - 32, rect.height - 32);
  ctx.fillStyle = "rgba(60, 16, 24, 0.82)";
  ctx.font = "500 13px Cinzel, serif";
  ctx.textAlign = "center";
  ctx.fillText("ABHISHEK  &  NUPUR", rect.width / 2, rect.height * 0.46);
  ctx.font = "400 12px Outfit, sans-serif";
  ctx.fillText("Scratch the gold", rect.width / 2, rect.height * 0.54);
}

export function SaveTheDate() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [open, setOpen] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [time, setTime] = useState<null | { d: string; h: string; m: string; s: string }>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    paintFoil(canvas);
    const ro = new ResizeObserver(() => {
      if (!open) paintFoil(canvas);
    });
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [open]);

  useEffect(() => {
    const target = new Date(couple.countdownTo).getTime();
    const pad = (n: number) => String(n).padStart(2, "0");
    const tick = () => {
      let t = Math.max(0, target - Date.now());
      const d = Math.floor(t / 86400000);
      t %= 86400000;
      const h = Math.floor(t / 3600000);
      t %= 3600000;
      const m = Math.floor(t / 60000);
      const s = Math.floor((t % 60000) / 1000);
      setTime({ d: String(d), h: pad(h), m: pad(m), s: pad(s) });
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  function scratch(e: React.PointerEvent<HTMLCanvasElement>) {
    if (open) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const scale = canvas.width / rect.width;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x * scale, y * scale, 28 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function finish() {
    if (open) return;
    setOpen(true);
  }

  function check() {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { willReadFrequently: true });
    if (!canvas || !ctx || open) return;
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let clear = 0;
    let n = 0;
    for (let i = 3; i < data.length; i += 160) {
      n += 1;
      if (data[i] < 20) clear += 1;
    }
    if (clear / n > 0.42) finish();
  }

  const units = [
    ["Days", time?.d],
    ["Hours", time?.h],
    ["Minutes", time?.m],
    ["Seconds", time?.s],
  ];

  return (
    <section id="date" className="grain bg-ivory px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-xl text-center">
        <Eyebrow>Save the date</Eyebrow>
        <h2 className="mt-4 font-display text-5xl text-maroon-900 sm:text-6xl">
          The auspicious <em className="text-gold-700">day</em>
        </h2>
        <Flourish />
        <div className="mt-10 [perspective:1200px]">
          <div
            className="paper relative mx-auto aspect-[3/4.2] max-w-sm overflow-hidden rounded-sm shadow-gold transition-transform duration-200"
            style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
            onPointerMove={(e) => {
              if (drawing.current) return;
              const r = e.currentTarget.getBoundingClientRect();
              const px = (e.clientX - r.left) / r.width - 0.5;
              const py = (e.clientY - r.top) / r.height - 0.5;
              setTilt({ x: py * -7, y: px * 9 });
            }}
            onPointerLeave={() => setTilt({ x: 0, y: 0 })}
          >
            <div className="absolute inset-3 border border-gold-500/70" />
            <div className="absolute inset-5 border border-gold-500/35" />
            <div className="flex h-full flex-col items-center justify-center px-8">
              <p className="font-royal text-[0.68rem] tracking-[0.35em] text-gold-700 uppercase">Save the Date!</p>
              <p className="mt-4 font-display text-5xl leading-none text-maroon-900">{couple.dateReveal}</p>
              <p className="mt-4 font-display text-2xl italic text-ink/80">{couple.place}</p>
            </div>
            <canvas
              ref={canvasRef}
              className={`absolute inset-0 h-full w-full touch-none transition-opacity duration-700 ${open ? "pointer-events-none opacity-0" : "cursor-crosshair"}`}
              aria-hidden
              onPointerDown={(e) => {
                drawing.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                scratch(e);
              }}
              onPointerMove={(e) => drawing.current && scratch(e)}
              onPointerUp={() => {
                drawing.current = false;
                check();
              }}
            />
          </div>
        </div>
        {!open && (
          <button type="button" onClick={finish} className="mt-5 font-royal text-[0.68rem] tracking-[0.22em] text-gold-700 uppercase">
            Or tap to reveal
          </button>
        )}
        <div className="mt-12 grid grid-cols-4 gap-2" aria-live="polite" aria-atomic="true">
          {units.map(([label, value]) => (
            <div key={label} className="border border-gold-500/30 bg-pearl/70 py-4">
              <p className="font-display text-3xl text-maroon-900 sm:text-4xl">{value ?? "—"}</p>
              <p className="mt-1 font-royal text-[0.58rem] tracking-[0.16em] text-gold-700 uppercase">{label}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-ink/70">until the wedding</p>
      </div>
    </section>
  );
}
