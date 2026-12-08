import { mapsEmbed, mapsLink, venue } from "@/lib/content";
import { Eyebrow } from "./ui";

export function MapSection() {
  return (
    <section id="map" className="bg-[#f3e7d8] px-5 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow>{venue.label}</Eyebrow>
          <h2 className="mt-3 font-display text-5xl text-maroon-900 sm:text-6xl">{venue.name}</h2>
          <p className="mt-5 text-sm leading-7 text-ink/75">{venue.address}</p>
          <a
            href={mapsLink(venue.query)}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-block border border-maroon-900 px-5 py-3 font-royal text-[0.68rem] tracking-[0.22em] text-maroon-900 uppercase"
          >
            Google Maps directions
          </a>
        </div>
        <div className="relative min-h-[360px] overflow-hidden border border-gold-500/40 bg-pearl shadow-card">
          <iframe
            title="Map of Vitthal Hall, Vadodara"
            src={mapsEmbed(venue.query)}
            className="h-[420px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <span className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full font-script text-5xl text-maroon-800 drop-shadow">
            ♥
          </span>
        </div>
      </div>
    </section>
  );
}
