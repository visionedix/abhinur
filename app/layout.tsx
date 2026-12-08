import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Great_Vibes, Outfit } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const royal = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-royal",
  display: "swap",
});

const script = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

const sans = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abhishek & Nupur · Wedding Invitation",
  description:
    "We cordially invite you to the wedding ceremonies of Abhishek and Nupur on Friday, 29th January 2027 at Vitthal Hall, Vadodara.",
  openGraph: {
    title: "Abhishek & Nupur · Wedding Invitation",
    description: "Friday, 29th January 2027 · Vitthal Hall, Vadodara.",
    images: [{ url: "/photos/couple/IMG_8872.jpg", alt: "Abhishek and Nupur at sunset beside a temple lake" }],
    type: "website",
  },
  twitter: { card: "summary_large_image", images: ["/photos/couple/IMG_8872.jpg"] },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#3c1018",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "Abhishek & Nupur Wedding",
    startDate: "2027-01-29T08:00:00+05:30",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: "Vitthal Hall",
      address: "Behind Saujanya Complex, Opp. Mangala Traders, Vadsar Kalali Main Road, Vadodara",
    },
    description: "Wedding ceremonies of Abhishek and Nupur.",
  };

  return (
    <html lang="en" className={`${display.variable} ${royal.variable} ${script.variable} ${sans.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
