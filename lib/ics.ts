export function downloadIcs(opts: {
  title: string;
  startIso: string;
  where: string;
}) {
  const start = new Date(opts.startIso);
  const end = new Date(start.getTime() + 60 * 60 * 1000);
  const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Abhishek & Nupur//Wedding//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${stamp(start)}-${opts.title.replace(/\W/g, "")}@ami-vraj`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${opts.title} · Abhishek & Nupur`,
    `LOCATION:${opts.where.replace(/,/g, "\\,")}`,
    "DESCRIPTION:The invitation prints a start time only. This calendar hold lasts one hour from that time.",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = `${opts.title.toLowerCase().replace(/\W+/g, "-")}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
}
