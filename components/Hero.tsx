"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";
import { couple } from "@/lib/content";

const petals = [
  { left: "8%", delay: "0s", dur: "16s", scale: 0.8 },
  { left: "22%", delay: "3s", dur: "18s", scale: 1.1 },
  { left: "70%", delay: "1s", dur: "15s", scale: 0.7 },
  { left: "84%", delay: "5s", dur: "17s", scale: 1 },
  { left: "48%", delay: "7s", dur: "19s", scale: 0.85 },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-copy > *", {
        y: 24,
        opacity: 0,
        duration: 1.1,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.15,
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="top" className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#14060a] text-ivory">
      <img
        src="/photos/couple/IMG_8872.jpg"
        alt="Abhishek and Nupur at sunset beside a temple lake"
        className="absolute inset-0 h-[112%] w-full object-cover object-[center_18%]"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#14060a] via-[#3c1018]/72 to-[#14060a]/25" />
      <div className="pointer-events-none absolute inset-3 border border-gold-300/50 sm:inset-5" />
      <div className="pointer-events-none absolute inset-5 border border-gold-300/25 sm:inset-7" />
      <div className="ray left-[18%]" />
      <div className="ray left-[62%] [animation-delay:-3s]" />
      {petals.map((p) => (
        <span
          key={p.left}
          className="petal"
          style={{ left: p.left, animationDelay: p.delay, animationDuration: p.dur, transform: `scale(${p.scale})` }}
        />
      ))}
      <div className="hero-copy relative z-10 mx-auto w-full max-w-4xl px-6 pt-28 pb-16 text-center sm:pb-20">
        <p className="font-royal text-[0.72rem] tracking-[0.42em] text-gold-300 uppercase">Wedding invitation</p>
        <h2 className="mt-3 font-script text-5xl leading-none sm:text-7xl">
          {couple.groom} <span className="text-gold-300">&</span> {couple.bride}
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 font-light text-ivory/90 sm:text-base">{couple.invite}</p>
        <div className="mt-8 flex items-center justify-center gap-6 font-display">
          <p className="text-left">
            <span className="block font-royal text-[0.62rem] tracking-[0.28em] text-gold-300 uppercase">Date</span>
            <span className="text-2xl">{couple.dateLine}</span>
          </p>
          <span className="h-10 w-px bg-gold-300/50" />
          <p className="text-left">
            <span className="block font-royal text-[0.62rem] tracking-[0.28em] text-gold-300 uppercase">Place</span>
            <span className="text-2xl">{couple.place}</span>
          </p>
        </div>
        <a href="#date" className="mt-10 inline-flex flex-col items-center gap-2 font-royal text-[0.62rem] tracking-[0.32em] text-gold-100 uppercase">
          Scroll
          <span className="relative h-8 w-px bg-gold-300/30">
            <span className="scroll-line absolute top-0 h-3 w-px bg-gold-300" />
          </span>
        </a>
      </div>
    </section>
  );
}
