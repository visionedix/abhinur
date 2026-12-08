"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  ["#date", "Save the Date"],
  ["#celebrations", "Ceremonies"],
  ["#gallery", "Photographs"],
  ["#photos", "Your Photos"],
  ["#map", "Venue"],
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition ${solid || open ? "bg-ivory/92 text-maroon-900 shadow-sm backdrop-blur-md" : "text-ivory"}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <a href="#top" className="font-script text-3xl leading-none" onClick={() => setOpen(false)}>
          A <span className="text-gold-500">&</span> N
        </a>
        <nav className="hidden items-center gap-5 lg:flex" aria-label="Sections">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="font-royal text-[0.62rem] tracking-[0.18em] uppercase opacity-80 hover:text-gold-700 hover:opacity-100">
              {label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="fixed inset-x-0 top-16 bottom-0 z-40 grid content-start gap-4 overflow-y-auto bg-ivory px-6 pt-6 pb-16 lg:hidden" aria-label="Sections">
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="font-display text-4xl text-maroon-900"
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
