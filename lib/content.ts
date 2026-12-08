/**
 * Abhishek & Nupur — details taken from the printed invitation card.
 * The card prints start times only.
 */

export const couple = {
  bride: "Nupur",
  groom: "Abhishek",
  names: "Abhishek & Nupur",
  monogram: "A & N",
  dateLine: "Friday, 29th January 2027",
  dateReveal: "29th January 2027",
  place: "Vitthal Hall, Vadodara",
  closing: "We eagerly await your presence!",
  invite:
    "We cordially invite you and your family to bless the auspicious wedding ceremonies of Abhishek & Nupur.",
  countdownTo: "2027-01-29T08:00:00+05:30",
};

export const venue = {
  label: "Auspicious venue",
  name: "Vitthal Hall",
  address: "Behind Saujanya Complex, Opp. Mangala Traders, Vadsar Kalali Main Road, Vadodara.",
  query: "Vitthal Hall, Behind Saujanya Complex, Opp. Mangala Traders, Vadsar Kalali Main Road, Vadodara",
};

export function mapsLink(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function mapsEmbed(query: string) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=16&output=embed`;
}

export type Celebration = {
  id: string;
  name: string;
  subtitle?: string;
  day?: string;
  date?: string;
  time?: string;
  venue?: string;
  mapQuery?: string;
  start?: string;
  placeholder?: boolean;
  accent: "emerald" | "gold" | "maroon" | "ivory" | "blush";
};

export const celebrations: Celebration[] = [
  {
    id: "ganesh",
    name: "Ganesh Sthapana",
    day: "Friday",
    date: "29 January 2027",
    time: "8:00 AM",
    venue: "Vitthal Hall, Vadodara",
    mapQuery: venue.query,
    start: "2027-01-29T08:00:00+05:30",
    accent: "gold",
  },
  {
    id: "mandap",
    name: "Mandap Muhurat",
    day: "Friday",
    date: "29 January 2027",
    time: "8:45 AM",
    venue: "Vitthal Hall, Vadodara",
    mapQuery: venue.query,
    start: "2027-01-29T08:45:00+05:30",
    accent: "maroon",
  },
  {
    id: "grah",
    name: "Grah Shanti",
    day: "Friday",
    date: "29 January 2027",
    time: "10:00 AM",
    venue: "Vitthal Hall, Vadodara",
    mapQuery: venue.query,
    start: "2027-01-29T10:00:00+05:30",
    accent: "ivory",
  },
  {
    id: "bhojan",
    name: "Swaruchi Bhojan",
    day: "Friday",
    date: "29 January 2027",
    time: "12:00 PM",
    venue: "Vitthal Hall, Vadodara",
    mapQuery: venue.query,
    start: "2027-01-29T12:00:00+05:30",
    accent: "blush",
  },
];

export const gallery = [
  { src: "/photos/couple/IMG_8872.jpg", alt: "Abhishek and Nupur at sunset beside a temple lake", caption: "At sunset", tall: true },
  { src: "/photos/couple/IMG_8868.jpg", alt: "Abhishek and Nupur beside a carved pillar and a temple lake", caption: "By the lake", tall: false },
  { src: "/photos/couple/IMG_8109.jpg", alt: "Abhishek and Nupur in a garden at night", caption: "In the garden", tall: true },
  { src: "/photos/couple/IMG_9590.jpg", alt: "Abhishek holding Nupur beside a swimming pool", caption: "Together", tall: true },
  { src: "/photos/couple/IMG_8639.jpg", alt: "Abhishek and Nupur seated together on a flight", caption: "In the air", tall: false },
  { src: "/photos/couple/IMG_9557.jpg", alt: "Abhishek and Nupur taking a photograph together", caption: "At home", tall: true },
  { src: "/photos/couple/IMG_8873.jpg", alt: "Abhishek and Nupur", caption: "Abhishek & Nupur", tall: true },
  { src: "/photos/couple/IMG_9566.jpg", alt: "Abhishek and Nupur", caption: "Abhishek & Nupur", tall: true },
  { src: "/photos/couple/IMG_9567.jpg", alt: "Abhishek and Nupur", caption: "Abhishek & Nupur", tall: true },
  { src: "/photos/couple/IMG_9568.jpg", alt: "Abhishek and Nupur", caption: "Abhishek & Nupur", tall: true },
  { src: "/photos/couple/IMG_9591.jpg", alt: "Abhishek and Nupur", caption: "Abhishek & Nupur", tall: true },
  { src: "/photos/couple/IMG_9592.jpg", alt: "Abhishek and Nupur", caption: "Abhishek & Nupur", tall: true },
  { src: "/photos/couple/IMG_9593.jpg", alt: "Abhishek and Nupur", caption: "Abhishek & Nupur", tall: true },
];
