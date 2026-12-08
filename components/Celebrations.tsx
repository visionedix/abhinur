"use client";

import { CalendarPlus, MapPin } from "lucide-react";
import { celebrations, couple, mapsLink, type Celebration } from "@/lib/content";
import { downloadIcs } from "@/lib/ics";
import { Eyebrow, Flourish } from "./ui";

const accents: Record<Celebration["accent"], string> = {
  emerald: "bg-emerald-900 text-ivory",
  gold: "bg-[#f6edd8] text-maroon-900",
  maroon: "bg-maroon-900 text-ivory",
  ivory: "bg-pearl text-maroon-900",
  blush: "bg-[#f3e2df] text-maroon-900",
};

export function Celebrations() {
  const days = [...new Set(celebrations.map((event) => event.day || "Friday"))];
  return (
    <section id="celebrations" className="bg-ivory px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <Eyebrow>{couple.dateLine}</Eyebrow>
          <h2 className="mt-3 font-display text-5xl text-maroon-900 sm:text-6xl">Wedding ceremonies</h2>
          <div className="mt-4">
            <Flourish />
          </div>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-ink/70">
            Every ceremony on the card is held at Vitthal Hall, Vadodara.
          </p>
        </div>
        {days.map((day) => (
          <div key={day} className="mt-12">
            <h3 className="font-royal text-[0.72rem] tracking-[0.32em] text-gold-700 uppercase">{day}</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {celebrations
                .filter((event) => (event.day || "To be announced") === day)
                .map((event) => (
                  <article key={event.id} className={`relative overflow-hidden border border-gold-500/40 p-6 shadow-card ${accents[event.accent]}`}>
                    <div className="absolute top-4 right-4 h-10 w-10 rounded-full border border-current/20" aria-hidden />
                    <p className="font-royal text-[0.62rem] tracking-[0.24em] uppercase opacity-70">
                      {event.subtitle || event.date || "Details to be shared"}
                    </p>
                    <h3 className="mt-2 font-display text-4xl">{event.name}</h3>
                    {event.placeholder ? (
                      <p className="mt-4 text-sm leading-6 opacity-80">Details to be shared.</p>
                    ) : (
                      <>
                        <p className="mt-4 font-display text-3xl">{event.time}</p>
                        <p className="mt-1 text-sm opacity-80">{event.date}</p>
                        <p className="mt-3 text-sm leading-6">{event.venue}</p>
                        <div className="mt-5 flex flex-wrap gap-3 text-[0.68rem] tracking-[0.14em] uppercase">
                          {event.mapQuery && (
                            <a className="inline-flex items-center gap-1 border border-current/30 px-3 py-2" href={mapsLink(event.mapQuery)} target="_blank" rel="noreferrer">
                              <MapPin size={14} /> Directions
                            </a>
                          )}
                          {event.start && event.venue && (
                            <button
                              type="button"
                              className="inline-flex items-center gap-1 border border-current/30 px-3 py-2"
                              onClick={() => downloadIcs({ title: event.name, startIso: event.start!, where: event.venue! })}
                            >
                              <CalendarPlus size={14} /> Add start time
                            </button>
                          )}
                        </div>
                      </>
                    )}
                  </article>
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
