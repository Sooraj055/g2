import { config as cfg } from "./config.js";
import * as S from "./sections.js";
import { mountOpening } from "./opening.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

document.title = cfg.meta.title;
document.documentElement.lang = cfg.meta.language;

/* ---------- render ---------- */
$("#invitation").innerHTML = [S.welcome, S.story, S.events, S.venue, S.countdown, S.gallery, S.closing].map((f) => f(cfg)).join("");
$("#footer").innerHTML = S.footer(cfg);
$("#nav").innerHTML = cfg.nav.map((n) => `<a href="#${n.id}">${n.label}</a>`).join("");

/* ---------- opening ---------- */
const music = $("#music");
let btn;
const open = mountOpening($("#opening"), cfg, () => {
  document.body.classList.remove("is-locked");
  $("#invitation").removeAttribute("aria-hidden");
  $("#nav").classList.add("show");
  window.scrollTo(0, 0);
  setTimeout(observe, 50);
  if (btn) { btn.classList.add("show"); if (cfg.music.autoplayOnOpen) play(); }
});
// allow ?open to jump straight in (handy for sharing/testing)
if (new URLSearchParams(location.search).has("open")) { open(); }

/* ---------- music ---------- */
if (cfg.music.src) {
  music.src = cfg.music.src; music.volume = cfg.music.volume;
  btn = document.createElement("button");
  btn.className = "music"; btn.type = "button"; btn.setAttribute("aria-label", cfg.music.label);
  btn.innerHTML = `<svg class="note" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg><svg class="bars" viewBox="0 0 24 24" fill="currentColor"><rect x="4" y="6" width="3" height="14"/><rect x="10.5" y="3" width="3" height="17"/><rect x="17" y="8" width="3" height="12"/></svg>`;
  document.body.append(btn);
  music.addEventListener("error", () => btn.remove());
  btn.addEventListener("click", () => (music.paused ? play() : (music.pause(), btn.classList.remove("playing"))));
}
function play() { music.play().then(() => btn.classList.add("playing")).catch(() => {}); }

/* ---------- reveal on scroll + nav state ---------- */
function observe() {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
  $$(".rv").forEach((el) => io.observe(el));
  const closing = $("#closing");
  new IntersectionObserver(([e]) => closing.classList.toggle("in-view", e.isIntersecting)).observe(closing);
  const links = $$("#nav a");
  const spy = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  cfg.nav.forEach((n) => { const s = document.getElementById(n.id); if (s) spy.observe(s); });
}
addEventListener("scroll", () => $("#nav").classList.toggle("solid", scrollY > 80), { passive: true });

/* ---------- story curve ---------- */
function drawCurve() {
  const list = $("#storyList"), svg = $("#storyCurve");
  if (!list || !svg) return;
  const lr = list.getBoundingClientRect(), W = lr.width, H = lr.height;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  const pts = $$(".chapter-art", list).map((a) => { const r = a.getBoundingClientRect(); return [r.left - lr.left + r.width / 2, r.top - lr.top + r.height / 2]; });
  if (pts.length < 2) return;
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], my = (y0 + y1) / 2;
    d += `C${x0} ${my} ${x1} ${my} ${x1} ${y1}`;
  }
  svg.innerHTML = `<path d="${d}"/>`;
}
addEventListener("load", drawCurve);
addEventListener("resize", drawCurve);

/* ---------- countdown ---------- */
const target = new Date(cfg.wedding.dateISO).getTime();
function tick() {
  const el = $("#count");
  let t = Math.max(0, target - Date.now());
  if (target - Date.now() <= 0) { el.innerHTML = `<p class="count-done">${cfg.countdown.doneMessage}</p>`; return clearInterval(timer); }
  const v = { days: Math.floor(t / 864e5), hours: Math.floor(t / 36e5) % 24, minutes: Math.floor(t / 6e4) % 60, seconds: Math.floor(t / 1e3) % 60 };
  for (const k in v) { const b = $(`[data-u=${k}]`, el); if (b) b.textContent = String(v[k]).padStart(2, "0"); }
}
const timer = setInterval(tick, 1000); tick();

/* ---------- add to calendar (.ics) ---------- */
document.addEventListener("click", (e) => {
  if (!e.target.closest("[data-ics]")) return;
  const d = new Date(cfg.wedding.dateISO), end = new Date(d.getTime() + 4 * 36e5);
  const f = (x) => x.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "BEGIN:VEVENT", `DTSTART:${f(d)}`, `DTEND:${f(end)}`,
    `SUMMARY:${cfg.couple.partnerOne} & ${cfg.couple.partnerTwo} — Wedding`,
    `LOCATION:${cfg.venue.name}, ${cfg.venue.addressLines.join(", ")}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([ics], { type: "text/calendar" })), download: "wedding.ics" });
  a.click(); URL.revokeObjectURL(a.href);
});

/* ---------- lightbox ---------- */
const lb = $("#lightbox"); let cur = 0;
const photos = cfg.gallery.photos;
function show(i) {
  cur = (i + photos.length) % photos.length; const p = photos[cur];
  lb.innerHTML = `<button class="lb-btn lb-close" aria-label="Close">×</button><button class="lb-btn lb-prev" aria-label="Previous">‹</button><figure><img src="${p.src}" alt="${p.alt}"><figcaption>${p.caption}</figcaption></figure><button class="lb-btn lb-next" aria-label="Next">›</button>`;
}
function openLb(i) { show(i); lb.hidden = false; requestAnimationFrame(() => lb.classList.add("on")); document.body.style.overflow = "hidden"; $(".lb-close", lb).focus(); }
function closeLb() { lb.classList.remove("on"); setTimeout(() => (lb.hidden = true), 350); document.body.style.overflow = ""; }
document.addEventListener("click", (e) => { const s = e.target.closest(".shot"); if (s) openLb(+s.dataset.i); });
lb.addEventListener("click", (e) => {
  if (e.target.closest(".lb-close") || e.target === lb) closeLb();
  else if (e.target.closest(".lb-prev")) show(cur - 1);
  else if (e.target.closest(".lb-next")) show(cur + 1);
});
document.addEventListener("keydown", (e) => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLb(); if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1);
});
let sx = 0;
lb.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
lb.addEventListener("touchend", (e) => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); });
