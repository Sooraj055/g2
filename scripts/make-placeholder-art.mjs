// Generates original placeholder SVG art into public/images. Replace any file (or the path in weddingData.ts) with real art.
import fs from 'node:fs'
const out = (n, s) => fs.writeFileSync(`public/images/${n}`, s)
const GOLD = '#b98a3e', INK = '#4a5124'
const defs = `<defs><radialGradient id="g" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#fbf7ef"/><stop offset=".6" stop-color="#f1e8dc"/><stop offset="1" stop-color="#ead9cc"/></radialGradient>
<radialGradient id="h" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>`
// pearlescent glass with soft light blobs
let blobs = ''; for (let i = 0; i < 26; i++) { const x = (i * 137) % 390, y = (i * 211) % 844, r = 40 + (i * 29) % 70; blobs += `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#h)" opacity="${0.25 + (i % 4) * .1}"/>` }
out('glass-texture.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice">${defs}<rect width="390" height="844" fill="url(#g)"/>${blobs}</svg>`)
out('paper.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#e9e8d8"/>${blobs.replace(/r="\d+"/g, 'r="60"')}</svg>`)

const rose = (x, y, s = 1, c = '#f6e6d3') => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="26" fill="${c}" stroke="${GOLD}" stroke-width="1.6"/><circle r="17" fill="none" stroke="${GOLD}" stroke-width="1.2"/><circle r="9" fill="none" stroke="${GOLD}" stroke-width="1.2"/><path d="M-6 0q6-8 12 0" fill="none" stroke="${GOLD}"/></g>`
const leaf = (x, y, a, s = 1) => `<path transform="translate(${x} ${y}) rotate(${a}) scale(${s})" d="M0 0c14-14 32-14 46 0-14 14-32 14-46 0z" fill="#b9c4a2" stroke="${GOLD}" stroke-width="1.3"/>`
// arched hero frame
const heroFrame = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 844" preserveAspectRatio="none">
<path d="M12 844V240C12 130 90 60 195 60s183 70 183 180V844" fill="none" stroke="${GOLD}" stroke-width="3"/>
<path d="M30 844V245C30 145 100 80 195 80s165 65 165 165V844" fill="none" stroke="${GOLD}" stroke-width="1.4" opacity=".7"/>
${leaf(20, 120, 40)}${leaf(60, 80, 20)}${leaf(300, 80, -20)}${leaf(335, 120, -40)}${rose(50, 70, 1.4)}${rose(340, 70, 1.4)}${rose(20, 170, 1)}${rose(372, 170, 1)}
${leaf(10, 700, -50)}${leaf(330, 700, 230)}${rose(45, 740, 1.5)}${rose(345, 740, 1.5)}${rose(80, 800, 1.2)}${rose(310, 800, 1.2)}${leaf(110, 790, -20)}${leaf(250, 790, 200)}
<path d="M120 844c40-50 110-50 150 0" fill="#e4ead6" stroke="${GOLD}" stroke-width="1.6" opacity=".8"/><path d="M195 800v44" stroke="${GOLD}" stroke-width="1.4"/></svg>`
out('hero-frame.svg', heroFrame)

// oval stained-glass frame (for scratch photo)
out('oval-frame.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 347">
<ellipse cx="130" cy="170" rx="106" ry="140" fill="none" stroke="${GOLD}" stroke-width="3"/><ellipse cx="130" cy="170" rx="94" ry="128" fill="none" stroke="${GOLD}" stroke-width="1.2"/>
<path d="M130 300l-14 36h28z" fill="#f2d3c4" stroke="${GOLD}"/>${rose(30, 280, .8)}${rose(40, 70, .7)}${rose(225, 60, .8)}${leaf(14, 240, -70, .8)}${leaf(220, 270, 230, .8)}${leaf(60, 50, 10, .7)}</svg>`)

// rectangular stained-glass venue frame
let tiles = ''; const cols = ['#f2d3c4', '#c9d1b2', '#efe7d6']
for (let i = 0; i < 9; i++) tiles += `<rect x="${12 + i * 30}" y="12" width="28" height="28" fill="${cols[i % 3]}" stroke="${GOLD}" stroke-width="1.5"/><rect x="${12 + i * 30}" y="${463 - 40}" width="28" height="28" fill="${cols[(i + 1) % 3]}" stroke="${GOLD}" stroke-width="1.5"/>`
out('venue-frame.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 294 503" preserveAspectRatio="none"><rect width="294" height="503" fill="#fbf6ec"/>
<rect x="6" y="6" width="282" height="491" fill="#f2d3c4" stroke="${GOLD}" stroke-width="3"/>${tiles}
<rect x="42" y="52" width="210" height="400" fill="#fbf6ec" stroke="${GOLD}" stroke-width="2"/>
${Array.from({ length: 11 }, (_, i) => `<rect x="10" y="${48 + i * 38}" width="28" height="34" fill="${cols[i % 3]}" stroke="${GOLD}" stroke-width="1.3"/><rect x="256" y="${48 + i * 38}" width="28" height="34" fill="${cols[(i + 2) % 3]}" stroke="${GOLD}" stroke-width="1.3"/>`).join('')}</svg>`)

out('envelope-left.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 195 844" preserveAspectRatio="xMaxYMid slice">${defs}<rect width="195" height="844" fill="url(#g)"/>${blobs}${rose(10, 40, 1.6)}${rose(20, 760, 1.8)}${leaf(30, 80, 70)}${leaf(30, 700, -70)}<rect x="191" width="4" height="844" fill="${GOLD}"/></svg>`)
out('envelope-right.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 195 844" preserveAspectRatio="xMinYMid slice">${defs}<rect width="195" height="844" fill="url(#g)"/>${blobs}${rose(185, 40, 1.6)}${rose(175, 760, 1.8)}${leaf(160, 80, 110)}${leaf(160, 700, 250)}<rect width="4" height="844" fill="${GOLD}"/></svg>`)
const petals = (cx, cy) => ['#f2d3c4', '#c9d1b2', '#f2d3c4', '#c9d1b2', '#f2d3c4', '#c9d1b2', '#f2d3c4', '#c9d1b2'].map((c, i) => `<ellipse cx="${cx}" cy="${cy - 62}" rx="22" ry="26" transform="rotate(${i * 45} ${cx} ${cy})" fill="${c}" stroke="${GOLD}" stroke-width="2"/>`).join('')
out('seal.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 156 156">${petals(78, 78)}<circle cx="78" cy="78" r="46" fill="#fbf6ec" stroke="${GOLD}" stroke-width="2.4"/></svg>`)

const flourish = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 84 20" fill="none" stroke="${GOLD}" stroke-width="1.1"><path d="M0 10h56M56 10c6-8 14-8 16 0-2 4-8 4-8 0M70 4l10 6-10 6"/></svg>`
out('flourish.svg', flourish)
out('hourglass.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 76" fill="none" stroke="${GOLD}" stroke-width="1.6"><path d="M8 4h32M8 72h32M12 4c0 20 12 24 12 34S12 52 12 72M36 4c0 20-12 24-12 34s12 14 12 34"/><path d="M16 66c6-6 10-6 16 0z" fill="#f2d3c4"/></svg>`)
out('botanical-left.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 330" fill="none" stroke="${GOLD}" stroke-width="1.2"><path d="M4 0c14 70 20 150 6 330"/>${[30, 80, 130, 180, 230, 280].map((y, i) => `<path d="M${8 + (i % 2) * 4} ${y}c20-8 36 0 44 12-18 6-36 2-44-12z" fill="#dfe5c9"/>`).join('')}<path d="M10 120c10-6 20-6 28 4-10 6-22 4-28-4z" fill="#f6e6d3"/></svg>`)
out('botanical-right.svg', fs.readFileSync('public/images/botanical-left.svg', 'utf8').replace('<svg ', '<svg style="transform:scaleX(-1)" '))
out('dress-code.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 150" fill="none" stroke="${GOLD}" stroke-width="1.5"><circle cx="70" cy="40" r="9"/><path d="M62 52c-8 20-26 40-40 50 20 4 34 0 46-14 4-14 6-24-6-36zM70 52l-4 40 10 40M60 120l-6 20M80 130l10 12"/><circle cx="130" cy="30" r="9"/><path d="M130 40v50M130 54l-22 22M130 54l22 14M130 90l-12 44M130 90l16 44" /></svg>`)
out('garland.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 110" fill="none" stroke="${GOLD}" stroke-width="1.3"><path d="M0 20q97 60 195 20T390 20M0 60q97 50 195 14T390 60"/>${Array.from({ length: 14 }, (_, i) => { const x = 14 + i * 28; return `<ellipse cx="${x}" cy="${44 + Math.sin(i / 2) * 8}" rx="6" ry="8" fill="#f2d3c4"/><ellipse cx="${x + 14}" cy="${74 + Math.sin(i / 2 + 1) * 6}" rx="6" ry="9" fill="#f6e6d3"/>` }).join('')}</svg>`)
out('gift.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 170 120" fill="none" stroke="${GOLD}" stroke-width="1.6"><path d="M20 50h130v62H20zM12 36h146v16H12zM85 36v76M85 36c-14-26-40-18-30-4zM85 36c14-26 40-18 30-4z"/><rect x="22" y="52" width="126" height="58" fill="#f2d3c4" opacity=".5" stroke="none"/></svg>`)
out('car.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 120" fill="none" stroke="${GOLD}" stroke-width="1.6"><path d="M30 86c0-20 8-24 22-26l30-20h66l30 22 40 4c14 2 22 8 22 20z" fill="#f6e6d3"/><circle cx="80" cy="92" r="16" fill="#fbf6ec"/><circle cx="224" cy="92" r="16" fill="#fbf6ec"/>${rose(150, 38, .8)}${leaf(110, 30, -150, .8)}${leaf(190, 30, 330, .8)}<path d="M0 108q150-28 300 0"/></svg>`)
out('gazebo.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 92 160" fill="#f6e6d3" stroke="${GOLD}" stroke-width="1.4"><path d="M10 160V70M40 160V70M70 160V70M0 70c20-10 70-10 92 0M4 66c10-30 30-44 44-44 14 0 34 14 44 44M46 22V6"/></svg>`)
out('venue-illustration.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 90" fill="#f6e6d3" stroke="${GOLD}" stroke-width="1.3"><path d="M10 84V40l24-14 28 12 30-22 40 20 22-8v56zM30 84V52M60 84V52M90 84V44M120 84V48M160 84V46"/><path d="M4 86q96-12 192 0" fill="none"/>${leaf(14, 70, -30, .6)}${leaf(150, 72, 200, .6)}</svg>`)
out('rsvp-top.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 80"><path d="M0 80V60c70 0 110-34 195-58 85 24 125 58 195 58v20z" fill="${INK}" stroke="${GOLD}" stroke-width="2"/>${rose(40,56,.7)}${rose(350,56,.7)}${leaf(70,50,-20,.7)}${leaf(320,50,200,.7)}${leaf(150,44,-30,.6)}${leaf(240,44,210,.6)}</svg>`)
out('pour.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 700" preserveAspectRatio="none" fill="none" stroke="${GOLD}" stroke-width="2.2"><path d="M35 0c-24 40 24 60 0 100s24 60 0 100 24 60 0 100 24 60 0 100 24 60 0 100 24 60 0 100 24 60 0 100"/><path d="M42 0c-20 40 20 60 0 100s20 60 0 100 20 60 0 100 20 60 0 100 20 60 0 100 20 60 0 100 20 60 0 100" opacity=".5"/></svg>`)
out('coupe.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 46 50" fill="#f6e6d3" stroke="${GOLD}" stroke-width="1.6"><path d="M4 8h38c0 14-8 20-19 20S4 22 4 8zM23 28v14M12 44h22"/></svg>`)
const photo = (a, b, c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"><defs><linearGradient id="p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="300" height="400" fill="url(#p)"/><circle cx="110" cy="150" r="34" fill="${c}"/><circle cx="190" cy="160" r="30" fill="${c}"/><path d="M60 400c0-110 40-170 50-190 14 0 30 0 42 10 12-10 30-10 42-10 20 30 46 100 46 190z" fill="${c}" opacity=".85"/></svg>`
out('couple-photo.svg', photo('#f4dccd', '#cfd8b6', '#a68b6a'))
out('couple-photo-2.svg', photo('#d6e2f2', '#f2d3d9', '#6a7aa6'))
console.log(fs.readdirSync('public/images').length, 'files')
