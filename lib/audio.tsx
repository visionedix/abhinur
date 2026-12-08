"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

type AudioApi = {
  on: boolean;
  ready: boolean;
  toggle: () => void;
  start: () => void;
  chime: () => void;
};

const Ctx = createContext<AudioApi | null>(null);

export function AudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [on, setOn] = useState(false);
  const [ready, setReady] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const fadeRef = useRef(0);
  const wantRef = useRef(false);

  const fade = useCallback((to: number, ms: number, done?: () => void) => {
    const audio = audioRef.current;
    if (!audio) return;
    cancelAnimationFrame(fadeRef.current);
    const from = audio.volume;
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      audio.volume = from + (to - from) * k;
      if (k < 1) fadeRef.current = requestAnimationFrame(step);
      else done?.();
    };
    fadeRef.current = requestAnimationFrame(step);
  }, []);

  const start = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !audio.paused) return;
    wantRef.current = true;
    audio.volume = 0;
    void audio.play().then(() => {
      setOn(true);
      fade(0.72, 1800);
    }).catch(() => setOn(false));
  }, [fade]);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      wantRef.current = true;
      audio.volume = 0;
      void audio.play().then(() => {
        setOn(true);
        fade(0.72, 1800);
      }).catch(() => setOn(false));
    } else {
      wantRef.current = false;
      fade(0, 420, () => {
        audio.pause();
        setOn(false);
      });
    }
  }, [fade]);

  const chime = useCallback(() => {
    if (!wantRef.current) return;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    if (!ctxRef.current) ctxRef.current = new AC();
    const ctx = ctxRef.current;
    void ctx.resume();
    const now = ctx.currentTime;
    [784, 1175, 1568].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.035 / (i + 1), now + 0.02 + i * 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1 + i * 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.04);
      osc.stop(now + 1.4 + i * 0.1);
    });
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onReady = () => setReady(true);
    const onError = () => setReady(false);
    audio.addEventListener("canplay", onReady);
    audio.addEventListener("error", onError);
    const onVis = () => {
      if (document.hidden) {
        if (!audio.paused) {
          audio.dataset.was = "1";
          audio.pause();
        }
      } else if (audio.dataset.was === "1" && wantRef.current) {
        audio.dataset.was = "";
        void audio.play().catch(() => setOn(false));
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      audio.removeEventListener("canplay", onReady);
      audio.removeEventListener("error", onError);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <Ctx.Provider value={{ on, ready: ready || true, toggle, start, chime }}>
      <audio ref={audioRef} src="/theme.mp3" loop preload="none" />
      {children}
    </Ctx.Provider>
  );
}

export function useAudio() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAudio must be used within AudioProvider");
  return ctx;
}
