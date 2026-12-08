export function PalaceArt() {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a0b10" />
          <stop offset="1" stopColor="#4a1824" />
        </linearGradient>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8f1df" />
          <stop offset="0.5" stopColor="#c4a15b" />
          <stop offset="1" stopColor="#8c6a32" />
        </linearGradient>
      </defs>
      <rect width="1200" height="800" fill="url(#sky)" />
      <ellipse cx="600" cy="760" rx="520" ry="70" fill="#2a1216" />
      <path d="M250 700 V360 C250 180 950 180 950 360 V700" fill="#3a241e" stroke="url(#g)" strokeWidth="6" />
      <path d="M330 700 V400 C330 250 870 250 870 400 V700" fill="#5c1826" stroke="url(#g)" strokeWidth="3" />
      <path d="M470 700 V430 C470 330 600 300 600 300 C600 300 730 330 730 430 V700" fill="#4a1420" stroke="url(#g)" strokeWidth="3" />
      <path d="M180 250 C300 330 420 250 540 310" fill="none" stroke="#e7a3ab" strokeWidth="8" />
      <path d="M660 310 C780 250 900 330 1020 250" fill="none" stroke="#e7a3ab" strokeWidth="8" />
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={80 + ((i * 97) % 1100)} cy={40 + ((i * 53) % 220)} r={1.4 + (i % 3)} fill="#f0e2bc" opacity="0.8" />
      ))}
    </svg>
  );
}
