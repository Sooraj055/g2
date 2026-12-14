import { config as cfg } from "./config.js";
import * as S from "./sections.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

document.title = cfg.meta.title;
document.documentElement.lang = cfg.meta.language;

/* ---------- render: four sections ---------- */
$("#invitation").innerHTML = [S.hero, S.dateTime, S.venue, S.closing].map((f) => f(cfg)).join("");

const music = $("#music");
let btn;
$("[data-enter]").addEventListener("click", (e) => {
  e.preventDefault(); // smooth scroll without adding #date to the URL
  $("#date").scrollIntoView();
  if (btn && cfg.music.autoplayOnOpen) play();
});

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

btn?.classList.add("show");

/* ---------- reveal on scroll ---------- */
requestAnimationFrame(() => $("#hero").classList.add("in-view-once"));
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
$$(".rv").forEach((el) => io.observe(el));
new IntersectionObserver(([e]) => e.target.classList.toggle("in-view", e.isIntersecting)).observe($("#closing"));

/* ---------- countdown ---------- */
const target = new Date(cfg.wedding.dateISO).getTime();
function tick() {
  const el = $("#count");
  let t = Math.max(0, target - Date.now());
  if (target - Date.now() <= 0) { el.innerHTML = `<p class="count-done">${cfg.closing.doneMessage}</p>`; return clearInterval(timer); }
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
