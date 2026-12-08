"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useAudio } from "@/lib/audio";

export function MusicToggle() {
  const { on, toggle } = useAudio();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? "Pause music" : "Play music"}
      className="fixed right-4 bottom-4 z-[70] flex h-12 w-12 items-center justify-center rounded-full border border-gold-300/70 bg-maroon-950/80 text-ivory shadow-card backdrop-blur-md"
    >
      {on ? <Volume2 size={18} /> : <VolumeX size={18} />}
    </button>
  );
}
