"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { Component, type ReactNode, useState } from "react";
import { useAudio } from "@/lib/audio";
import { couple } from "@/lib/content";
import { PalaceArt } from "./PalaceArt";

const PalaceCanvas = dynamic(() => import("./PalaceCanvas").then((m) => m.PalaceCanvas), { ssr: false });

class Guard extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function Opening({ onOpen }: { onOpen: () => void }) {
  const reduce = useReducedMotion();
  const { start } = useAudio();
  const [opening, setOpening] = useState(false);

  function enter() {
    if (opening) return;
    start();
    setOpening(true);
    window.setTimeout(onOpen, reduce ? 280 : 2100);
  }

  return (
    <motion.div
      className="fixed inset-0 z-50 overflow-hidden bg-[#12080c] text-ivory"
      initial={false}
      animate={opening ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: reduce ? 0.2 : 0.9, delay: opening && !reduce ? 1.15 : 0 }}
    >
      <PalaceArt />
      {!reduce && (
        <Guard>
          <PalaceCanvas opening={opening} />
        </Guard>
      )}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(12,4,6,0.28)_55%,rgba(8,2,4,0.72)_100%)]" />
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-end px-6 pb-16 text-center sm:pb-20">
        <motion.p
          className="font-royal text-[0.68rem] tracking-[0.42em] text-gold-300 uppercase"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduce ? 0 : 2.4, duration: 0.8 }}
        >
          {couple.closing}
        </motion.p>
        <motion.h1
          className="mt-3 max-w-4xl font-script text-5xl leading-none text-gold-100 sm:text-7xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduce ? 0 : 2.7, duration: 1 }}
        >
          {couple.groom} <span className="text-blush">&</span> {couple.bride}
        </motion.h1>
        <motion.button
          type="button"
          onClick={enter}
          className="pointer-events-auto mt-8 border border-gold-300/80 bg-maroon-950/40 px-6 py-3 font-royal text-[0.68rem] tracking-[0.28em] text-ivory uppercase backdrop-blur-sm transition hover:bg-gold-300 hover:text-maroon-950 sm:px-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: reduce ? 0 : 3.3, duration: 0.8 }}
        >
          Open our wedding invitation
        </motion.button>
      </div>
    </motion.div>
  );
}
