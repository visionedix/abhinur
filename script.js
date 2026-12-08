(function () {
  const W = window.WEDDING;
  const names = W.names && W.names.length === 2 ? W.names : [W.groom, W.bride];

  document.title = W.coupleName + " · Wedding Invitation";
  document.getElementById("names").innerHTML =
    escapeHtml(names[0]) + " <em>&amp;</em> " + escapeHtml(names[1]);
  document.getElementById("invite").textContent = W.invite;
  document.getElementById("date-line").textContent = W.dateLine;
  document.getElementById("close-line").textContent = W.closing || W.tagline;
  document.getElementById("venue-label").textContent = W.venue.label;
  document.getElementById("venue-name").textContent = W.venue.name;
  document.getElementById("venue-address").textContent = W.venue.address;
  document.getElementById("venue-map").href =
    "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(W.venue.map);
  if (W.cardImage) document.getElementById("invite-card").src = W.cardImage;

  const events = W.days.flatMap((day) =>
    day.events.map((ev) => Object.assign({ day: day.title, weekday: day.weekday }, ev))
  );
  const boardOrder = [
    "Ganesh Sthapana",
    "Grah Shanti",
    "Mandap Muhurat",
    "Swaruchi Bhojan",
  ];
  const board = document.getElementById("board");
  boardOrder.forEach((name) => {
    const ev = events.find((item) => item.name === name);
    if (!ev) return;
    const cell = document.createElement("article");
    cell.className = "rite";
    cell.innerHTML = "<h2></h2><p class=\"time\"></p><button type=\"button\">Add to calendar</button>";
    cell.querySelector("h2").textContent = ev.name;
    cell.querySelector(".time").textContent = ev.time;
    cell.querySelector("button").addEventListener("click", () => downloadIcs(ev));
    board.appendChild(cell);
  });

  const when = new Date(W.ceremonyISO).getTime();
  const pad = (n) => String(Math.max(0, n)).padStart(2, "0");
  function tick() {
    const diff = Math.max(0, when - Date.now());
    const s = Math.floor(diff / 1000);
    document.getElementById("cd-days").textContent = pad(Math.floor(s / 86400));
    document.getElementById("cd-hours").textContent = pad(Math.floor(s / 3600) % 24);
    document.getElementById("cd-mins").textContent = pad(Math.floor(s / 60) % 60);
    document.getElementById("cd-secs").textContent = pad(s % 60);
  }
  tick();
  window.setInterval(tick, 1000);

  function downloadIcs(ev) {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Wedding Invitation//EN",
      "BEGIN:VEVENT",
      "DTSTART:" + ev.start,
      "DTEND:" + ev.end,
      "SUMMARY:" + escapeIcs(ev.name + " · " + W.coupleName),
      "LOCATION:" + escapeIcs(ev.place),
      "DESCRIPTION:" + escapeIcs(W.dateLine + " · " + W.venue.name),
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = ev.name.toLowerCase().replace(/\s+/g, "-") + ".ics";
    a.click();
    URL.revokeObjectURL(url);
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }
  function escapeIcs(value) {
    return String(value).replace(/[,;\\]/g, "\\$&").replace(/\n/g, "\\n");
  }
})();
