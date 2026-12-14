/* Section renderers — pure functions of the config. No wedding data lives here. */

const FEATHER = `<svg viewBox="0 0 22 34" fill="none" stroke="currentColor" stroke-width=".9" aria-hidden="true"><path d="M11 32C3 22 3 8 11 1c8 7 8 21 0 31Z"/><path d="M11 32V6M11 22l-5-4M11 17l-5-4M11 12l-4-3M11 22l5-4M11 17l5-4M11 12l4-3"/></svg>`;
const esc = (s = "") => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/** All date strings come from the one ISO date in the config. */
export function dateParts(w) {
  const d = new Date(w.dateISO);
  const f = (o) => new Intl.DateTimeFormat(w.locale, { timeZone: w.timeZone, ...o }).format(d);
  return {
    weekday: f({ weekday: "long" }), day: f({ day: "numeric" }), month: f({ month: "long" }), year: f({ year: "numeric" }),
    full: f({ day: "numeric", month: "long", year: "numeric" }),
    time: f({ hour: "numeric", minute: "2-digit", hour12: true }).toUpperCase(),
  };
}

export function hero(c) {
  const h = c.hero, p = c.couple;
  return `<section id="hero" class="hero">
    <div class="hero-bg" style="background-image:url('${h.image}')"></div>
    <div class="hero-copy">
      <p class="eyebrow">${esc(h.eyebrow)}</p>
      <h1 class="names">${esc(p.partnerOne)}<span>&amp;</span>${esc(p.partnerTwo)}</h1>
      <p class="when">${esc(dateParts(c.wedding).full)}</p>
      <a class="pill" href="#date" data-enter>${esc(h.button)}</a>
    </div></section>`;
}

export function dateTime(c) {
  const s = c.dateTime, d = dateParts(c.wedding);
  return `<section id="date" class="page date-page"><div class="arch-card">
    <img class="garland rv" src="${s.image}" alt="${esc(s.imageAlt)}">
    <p class="eyebrow rv">${esc(s.eyebrow)}</p>
    <h2 class="h2 rv">${esc(s.heading)}</h2>
    <div class="lockup rv"><span>${d.weekday}</span><b>${d.day}</b><span>${d.year}</span></div>
    <p class="month rv">${d.month}</p>
    <div class="rule"></div>
    <p class="muhurtham rv">${esc(s.timeLabel)} ${d.time}</p>
    <p class="note rv">${esc(s.message)}</p>
    <button class="pill pill--ghost rv" type="button" data-ics>${esc(s.calendarLabel)}</button>
  </div></section>`;
}

export function mapsUrl(v) {
  return v.directionsUrl || `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(v.mapQuery)}`;
}

export function venue(c) {
  const v = c.venue;
  return `<section id="venue" class="page venue"><div class="postcard">
    <div class="mat rv"><img src="${v.image}" alt="${esc(v.imageAlt)}"></div>
    <div class="letter rv" style="--d:.15s">
      ${FEATHER}
      <p class="eyebrow">${esc(v.eyebrow)}</p>
      <h2 class="name">${esc(v.name)}</h2>
      <div class="rule"></div>
      <address>${v.addressLines.map(esc).join("<br>")}</address>
      <a class="pill" href="${esc(mapsUrl(v))}" target="_blank" rel="noopener">${esc(v.directionsLabel)}</a>
    </div></div></section>`;
}

export function closing(c) {
  const k = c.closing, p = c.couple;
  const drift = Array.from({ length: 7 }, (_, i) =>
    `<svg viewBox="0 0 22 34" fill="none" stroke="#B8975A" stroke-width=".9" style="left:${8 + i * 13}%;--a:${i * 40}deg;--dx:${(i % 2 ? 1 : -1) * (30 + i * 9)}px;animation-duration:${14 + i * 2.3}s;animation-delay:${-i * 3.1}s"><path d="M11 32C3 22 3 8 11 1c8 7 8 21 0 31Z" fill="#fbf6ec"/><path d="M11 32V6"/></svg>`).join("");
  return `<section id="closing" class="page closing">
    <div class="drift" aria-hidden="true">${drift}</div>
    <p class="eyebrow rv">${esc(k.eyebrow)}</p>
    <div class="count rv" id="count" role="timer" aria-live="off">
      ${["days", "hours", "minutes", "seconds"].map((u) => `<div class="unit"><b data-u="${u}">00</b><span>${esc(k.labels[u])}</span></div>`).join("")}
    </div>
    <div class="rule" style="margin:2.2rem auto"></div>
    <p class="msg rv">${esc(k.message)}</p>
    <h2 class="script names rv">${esc(p.partnerOne)}<i>&amp;</i>${esc(p.partnerTwo)}</h2>
    <p class="date rv">${esc(dateParts(c.wedding).full)}</p>
    <img class="closing-art rv" src="${k.image}" alt="${esc(k.imageAlt)}">
    <footer class="footer">${esc(k.footer).replace("♡", '<span class="heart">♡</span>')}</footer>
  </section>`;
}
