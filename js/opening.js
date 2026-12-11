/* Opening screen: feathered envelope + gold wax seal → painted lake scene.
   The hero painting (config.opening.heroImage) is used here and nowhere else. */

const NS = "http://www.w3.org/2000/svg";

function rng(seed) {
  return () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);
}

/** One soft white feather, drawn procedurally (base at 0,0, tip at 0,-200). */
function feather(x, y, scale, rot, r) {
  const barbs = [];
  for (let y2 = 14; y2 < 190; y2 += 5.5) {
    const t = y2 / 200;
    const w = 44 * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.8)), 0.9);
    const lift = 16 + r() * 5;
    barbs.push(`M0 ${-y2}L${w.toFixed(1)} ${-(y2 + lift).toFixed(1)}M0 ${-y2}L${-w.toFixed(1)} ${-(y2 + lift).toFixed(1)}`);
  }
  const tx = (r() - 0.5) * 700, ty = (r() - 0.5) * 900, tr = (r() - 0.5) * 140;
  return `<g class="f" style="--tx:${tx.toFixed(0)}px;--ty:${ty.toFixed(0)}px;--tr:${tr.toFixed(0)}deg">
    <g transform="translate(${x} ${y}) rotate(${rot}) scale(${scale})">
      <path d="M0 0C34 -34 50 -112 12 -194Q0 -212 -12 -194C-50 -112 -34 -34 0 0Z" fill="url(#fth)" stroke="rgba(150,125,85,.16)" stroke-width=".7"/>
      <path d="${barbs.join("")}" stroke="rgba(150,125,85,.12)" stroke-width=".45" fill="none"/>
      <path d="M0 8L0 -196" stroke="rgba(150,125,85,.3)" stroke-width=".8"/>
    </g></g>`;
}

function featherLayer() {
  const r = rng(7);
  const spots = [];
  // clustered around the centre + framing the edges
  for (let i = 0; i < 46; i++) {
    const edge = i % 3 !== 0;
    const x = edge ? (r() < 0.5 ? r() * 130 : 270 + r() * 130) : 70 + r() * 260;
    const y = 60 + r() * 700;
    spots.push(feather(x, y, 0.32 + r() * 0.36, r() * 360, r));
  }
  return `<svg class="feathers" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="fth" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#fffdf9"/><stop offset=".6" stop-color="#fbf6ec"/><stop offset="1" stop-color="#ece1cd"/></linearGradient></defs>
    ${spots.join("")}</svg>`;
}

function sealSVG(initials, [light, mid, dark]) {
  const r = rng(21), pts = [], n = 44;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, rad = 46 + Math.sin(i * 1.7) * 2.2 + r() * 2.2;
    pts.push([50 + Math.cos(a) * rad, 50 + Math.sin(a) * rad]);
  }
  let d = `M${pts[0]}`;
  pts.forEach((p, i) => { const q = pts[(i + 1) % n]; d += `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${((p[0] + q[0]) / 2).toFixed(1)} ${((p[1] + q[1]) / 2).toFixed(1)}`; });
  return `<svg viewBox="0 0 100 100" aria-hidden="true">
    <defs>
      <radialGradient id="wax" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="${light}"/><stop offset=".55" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/></radialGradient>
      <radialGradient id="waxIn" cx="60%" cy="65%" r="70%"><stop offset="0" stop-color="${light}" stop-opacity=".55"/><stop offset="1" stop-color="${dark}" stop-opacity=".25"/></radialGradient>
    </defs>
    <path d="${d}Z" fill="url(#wax)"/>
    <circle cx="50" cy="50" r="33" fill="url(#waxIn)" stroke="${dark}" stroke-opacity=".5" stroke-width="1"/>
    <circle cx="50" cy="50" r="30" fill="none" stroke="${light}" stroke-opacity=".7" stroke-width=".6"/>
    <text x="50.6" y="60" text-anchor="middle" font-family="Pinyon Script, cursive" font-size="27" fill="${dark}" opacity=".75">${initials}</text>
    <text x="49.6" y="59" text-anchor="middle" font-family="Pinyon Script, cursive" font-size="27" fill="${light}">${initials}</text>
  </svg>`;
}

export function mountOpening(el, cfg, onEnter) {
  const { couple, opening, wedding } = cfg;
  el.innerHTML = `
    <div class="scene">
      <div class="scene-bg" style="background-image:url('${opening.heroImage}')"></div>
      <div class="scene-copy">
        <p class="eyebrow">${opening.eyebrow}</p>
        <h1 class="names">${couple.partnerOne}<span>&amp;</span>${couple.partnerTwo}</h1>
        <p class="when">${wedding.displayDate}</p>
        <button class="pill" type="button" data-enter>${opening.button}</button>
      </div>
    </div>
    <div class="envelope">
      <div class="frame"></div>
      ${featherLayer()}
      <button class="seal" type="button" aria-label="${opening.caption}">${sealSVG(couple.initials, opening.sealColor)}</button>
      <p class="hint">${opening.caption}</p>
    </div>`;

  const open = () => {
    if (el.classList.contains("opened")) return;
    el.classList.add("opened");
  };
  el.querySelector(".seal").addEventListener("click", open);
  el.querySelector("[data-enter]").addEventListener("click", () => {
    el.classList.add("gone");
    onEnter();
  });
  return open;
}
