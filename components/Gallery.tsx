"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { gallery } from "@/lib/content";
import { Eyebrow } from "./ui";

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") setActive((i) => (i === null ? i : (i + 1) % gallery.length));
      if (e.key === "ArrowLeft") setActive((i) => (i === null ? i : (i - 1 + gallery.length) % gallery.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <section id="gallery" className="bg-maroon-950 px-5 py-24 text-ivory sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <Eyebrow light>Abhishek & Nupur</Eyebrow>
          <h2 className="mt-3 font-display text-5xl sm:text-6xl">Photographs</h2>
        </div>
        <div className="masonry">
          {gallery.map((photo, index) => (
            <figure key={photo.src} className="group relative">
              <button type="button" className="block w-full border border-gold-300/40 p-1 text-left" onClick={() => setActive(index)}>
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className={`w-full object-cover transition duration-700 group-hover:scale-[1.02] ${photo.tall ? "aspect-[3/4]" : "aspect-[4/5]"}`}
                  loading="lazy"
                />
                <figcaption className="mt-2 font-royal text-[0.62rem] tracking-[0.22em] text-gold-300 uppercase">
                  {photo.caption}
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>
      {active !== null && (
        <div className="fixed inset-0 z-[65] flex items-center justify-center bg-maroon-950/92 p-4" role="dialog" aria-modal="true" aria-label={gallery[active].alt}>
          <button type="button" className="absolute top-4 right-4" aria-label="Close photo" onClick={() => setActive(null)}>
            <X />
          </button>
          <button type="button" className="absolute left-3 sm:left-6" aria-label="Previous photo" onClick={() => setActive((active - 1 + gallery.length) % gallery.length)}>
            <ChevronLeft size={32} />
          </button>
          <figure className="max-h-[86svh] max-w-5xl">
            <img src={gallery[active].src} alt={gallery[active].alt} className="max-h-[78svh] w-auto max-w-full object-contain" />
            <figcaption className="mt-3 text-center font-display text-2xl italic">{gallery[active].caption}</figcaption>
          </figure>
          <button type="button" className="absolute right-3 sm:right-6" aria-label="Next photo" onClick={() => setActive((active + 1) % gallery.length)}>
            <ChevronRight size={32} />
          </button>
        </div>
      )}
    </section>
  );
}
