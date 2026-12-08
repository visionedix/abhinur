"use client";

import { useEffect, useState } from "react";
import { AudioProvider } from "@/lib/audio";
import { Celebrations } from "./Celebrations";
import { Finale } from "./Finale";
import { Gallery } from "./Gallery";
import { GuestPhotos } from "./GuestPhotos";
import { Hero } from "./Hero";
import { MapSection } from "./MapSection";
import { MusicToggle } from "./MusicToggle";
import { Nav } from "./Nav";
import { Opening } from "./Opening";
import { SaveTheDate } from "./SaveTheDate";

export function Site() {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("locked", !entered);
    return () => document.body.classList.remove("locked");
  }, [entered]);

  return (
    <AudioProvider>
      <a href="#top" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[80] focus:bg-ivory focus:px-3 focus:py-2">
        Skip to invitation
      </a>
      {!entered && <Opening onOpen={() => setEntered(true)} />}
      <Nav />
      <main>
        <Hero />
        <SaveTheDate />
        <Celebrations />
        <Gallery />
        <GuestPhotos />
        <MapSection />
        <Finale />
      </main>
      <MusicToggle />
    </AudioProvider>
  );
}
