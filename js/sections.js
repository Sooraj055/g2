/* Section renderers — pure functions of the config. No wedding data lives here. */

const FEATHER = `<svg viewBox="0 0 22 34" fill="none" stroke="currentColor" stroke-width=".9" aria-hidden="true"><path d="M11 32C3 22 3 8 11 1c8 7 8 21 0 31Z"/><path d="M11 32V6M11 22l-5-4M11 17l-5-4M11 12l-4-3M11 22l5-4M11 17l5-4M11 12l4-3"/></svg>`;
const divider = `<div class="divider">${FEATHER}</div>`;
const esc = (s = "") => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export function welcome(c) {
  const w = c.welcome, p = c.couple;
  return `<section id="welcome" class="section welcome">
    <img class="welcome-art rv" src="${w.image}" alt="${esc(w.imageAlt)}" loading="lazy">
    <div class="welcome-copy">
      <p class="eyebrow rv">${esc(w.eyebrow)}</p>
      <h2 class="script names rv" style="--d:.1s">${esc(p.partnerOne)}<i>&amp;</i>${esc(p.partnerTwo)}</h2>
      ${divider}
      <h3 class="italic rv">${esc(w.heading)}</h3>
      ${w.message.map((m, i) => `<p class="rv" style="--d:${0.1 * i}s">${esc(m)}</p>`).join("")}
    </div></section>`;
}

export function story(c) {
  const s = c.story;
  return `<section id="story" class="section story"><div class="wrap">
    <div class="head rv"><p class="eyebrow">${esc(s.eyebrow)}</p><h2 class="h2">${esc(s.heading)}</h2></div>
    <div class="story-list" id="storyList">
      <svg class="story-curve" id="storyCurve" preserveAspectRatio="none" aria-hidden="true"></svg>
      ${s.entries.map((e) => `<article class="chapter rv">
        <div class="chapter-art"><img src="${e.image}" alt="${esc(e.title)}" loading="lazy"></div>
        <div><p class="yr">${esc(e.date)}</p><h3>${esc(e.title)}</h3><p>${esc(e.text)}</p></div>
      </article>`).join("")}
    </div></div></section>`;
}

export function events(c) {
  const e = c.events;
  return `<section id="events" class="section events"><div class="wrap">
    <div class="head rv"><p class="eyebrow">${esc(e.eyebrow)}</p><h2 class="h2">${esc(e.heading)}</h2></div>
    <div class="event-grid">
      ${e.items.map((it, i) => `<article class="event rv" style="--tint:${it.tint};--d:${(i % 2) * 0.12}s">
        <div class="event-art"><img src="${it.image}" alt="${esc(it.name)} illustration" loading="lazy"></div>
        <div class="event-body">
          <h3>${esc(it.name)}</h3>
          <p class="meta">${esc(it.date)}<br><span class="at">${esc(it.time)}</span></p>
          <p class="meta" style="margin-top:0">${esc(it.venue)}</p>
          <p class="desc">${esc(it.description)}</p>
        </div></article>`).join("")}
    </div></div></section>`;
}

export function mapsUrl(v) {
  return v.directionsUrl || `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(v.mapQuery)}`;
}

export function venue(c) {
  const v = c.venue;
  return `<section id="venue" class="section venue"><div class="wrap venue-grid">
    <div class="arch rv"><img src="${v.image}" alt="${esc(v.imageAlt)}" loading="lazy"></div>
    <div class="venue-copy">
      <p class="eyebrow rv">${esc(v.eyebrow)}</p>
      <h2 class="h2 rv">${esc(v.heading)}</h2>
      ${divider}
      <p class="name rv">${esc(v.name)}</p>
      <address class="rv">${v.addressLines.map(esc).join("<br>")}</address>
      <p class="dt rv">${esc(v.dateLine)}</p>
      <div class="btns rv">
        <a class="pill" href="${mapsUrl(v)}" target="_blank" rel="noopener">${esc(v.directionsLabel)}</a>
        <button class="pill pill--ghost" type="button" data-ics>${esc(v.calendarLabel)}</button>
      </div>
      <div class="map rv"><iframe title="Map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(v.mapQuery)}&output=embed"></iframe></div>
    </div></div></section>`;
}

export function countdown(c) {
  const k = c.countdown.labels;
  return `<section id="countdown" class="countdown">
    <p class="eyebrow rv">${esc(c.countdown.eyebrow)}</p>
    <div class="count rv" id="count" role="timer" aria-live="off">
      ${["days", "hours", "minutes", "seconds"].map((u) => `<div class="unit"><b data-u="${u}">00</b><span>${esc(k[u])}</span></div>`).join("")}
    </div></section>`;
}

export function gallery(c) {
  const g = c.gallery;
  return `<section id="gallery" class="section gallery"><div class="wrap">
    <div class="head rv"><p class="eyebrow">${esc(g.eyebrow)}</p><h2 class="h2">${esc(g.heading)}</h2></div>
    <div class="masonry">
      ${g.photos.map((p, i) => `<button class="shot rv" type="button" data-i="${i}" data-shape="${p.shape || "soft"}" aria-label="Open photo: ${esc(p.caption)}">
        <span class="m"><img src="${p.src}" alt="${esc(p.alt)}" loading="lazy"></span><span class="cap">${esc(p.caption)}</span></button>`).join("")}
    </div></div></section>`;
}

export function closing(c) {
  const k = c.closing, p = c.couple;
  const drift = Array.from({ length: 7 }, (_, i) =>
    `<svg viewBox="0 0 22 34" fill="none" stroke="#B8975A" stroke-width=".9" style="left:${8 + i * 13}%;--a:${i * 40}deg;--dx:${(i % 2 ? 1 : -1) * (30 + i * 9)}px;animation-duration:${14 + i * 2.3}s;animation-delay:${-i * 3.1}s"><path d="M11 32C3 22 3 8 11 1c8 7 8 21 0 31Z" fill="#fbf6ec"/><path d="M11 32V6"/></svg>`).join("");
  return `<section id="closing" class="section closing">
    <div class="drift" aria-hidden="true">${drift}</div>
    <img class="closing-art rv" src="${k.image}" alt="${esc(k.imageAlt)}" loading="lazy">
    <p class="eyebrow rv">${esc(k.eyebrow)}</p>
    <h2 class="h2 rv" style="margin-top:.3rem">${esc(k.heading)}</h2>
    ${k.message.map((m) => `<p class="rv">${esc(m)}</p>`).join("")}
    <h3 class="script names rv">${esc(p.partnerOne)}<i>&amp;</i>${esc(p.partnerTwo)}</h3>
    <p class="date rv">${esc(c.wedding.displayDate)}</p>
  </section>`;
}

export function footer(c) {
  return esc(c.footer.text).replace("♡", '<span class="heart">♡</span>');
}
