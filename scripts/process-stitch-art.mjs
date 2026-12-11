// Turns raw Stitch downloads (stitch-refs/raw) into web assets in public/images.
import sharp from 'sharp'
import fs from 'node:fs'
const R = n => `stitch-refs/raw/${n}.jpg`, O = n => `public/images/${n}`

async function cutout(src, out, { tol = 26, seeds = [], trim = true, feather = 1.1, edgeOnly = true, maxW = 1000, bgPoints = null } = {}) {
  const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: w, height: h } = info
  const px = (x, y) => { const i = (y * w + x) * 3; return [data[i], data[i + 1], data[i + 2]] }
  // reference bg color = mean of the four corners
  const cs = [px(2, 2), px(w - 3, 2), px(2, h - 3), px(w - 3, h - 3)]
  const bg = [0, 1, 2].map(k => cs.reduce((s, c) => s + c[k], 0) / 4)
  const bgs = bgPoints ? bgPoints.map(([fx, fy]) => px(Math.round(fx * (w - 1)), Math.round(fy * (h - 1)))) : [bg]
  const near = i => bgs.some(b => Math.hypot(data[i] - b[0], data[i + 1] - b[1], data[i + 2] - b[2]) <= tol)
  const mask = new Uint8Array(w * h), q = []
  const push = (x, y) => { const p = y * w + x; if (!mask[p] && near(p * 3)) { mask[p] = 1; q.push(p) } }
  for (let x = 0; x < w; x++) { push(x, 0); push(x, h - 1) } for (let y = 0; y < h; y++) { push(0, y); push(w - 1, y) }
  for (const [sx, sy] of seeds) push(Math.round(sx * w), Math.round(sy * h))
  while (q.length) { const p = q.pop(), x = p % w, y = (p / w) | 0; if (x > 0) push(x - 1, y); if (x < w - 1) push(x + 1, y); if (y > 0) push(x, y - 1); if (y < h - 1) push(x, y + 1) }
  const alpha = Buffer.alloc(w * h); for (let p = 0; p < w * h; p++) alpha[p] = mask[p] ? 0 : 255
  const { data: a, info: ai } = await sharp(alpha, { raw: { width: w, height: h, channels: 1 } }).blur(feather).toColourspace('b-w').raw().toBuffer({ resolveWithObject: true })
  if (ai.channels !== 1) throw new Error('alpha channels ' + ai.channels)
  let img = sharp(data, { raw: { width: w, height: h, channels: 3 } }).joinChannel(a, { raw: { width: w, height: h, channels: 1 } })
  let buf = await img.png().toBuffer()
  if (trim) {
    let x0 = w, y0 = h, x1 = 0, y1 = 0
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (a[y * w + x] > 40) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y }
    const pad = 6; x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(w - 1, x1 + pad); y1 = Math.min(h - 1, y1 + pad)
    buf = await sharp(buf).extract({ left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 }).png().toBuffer()
  }
  await sharp(buf).resize({ width: maxW, withoutEnlargement: true }).webp({ quality: 88, alphaQuality: 92 }).toFile(out)
  const m = await sharp(out).metadata(); console.log(out, m.width + 'x' + m.height)
}

// ---- hero: regenerated full-bleed pearlescent glass; trim the soft vignette at the edges ----
await sharp(R('hero2')).extract({ left: 16, top: 14, width: 736, height: 1348 }).webp({ quality: 90 }).toFile(O('hero-frame.webp'))
await sharp(R('hero2')).extract({ left: 250, top: 560, width: 270, height: 300 }).resize(780, 1688, { fit: 'cover' }).blur(10).jpeg({ quality: 85 }).toFile(O('glass-texture.jpg'))
// ---- envelope doors: split the generated cover down the centre lead line ----
{
  const m = await sharp(R('cover2')).metadata(), half = m.width >> 1
  const tone = s => s.modulate({ brightness: 1.02, saturation: 0.95 })
  await tone(sharp(R('cover2')).extract({ left: 0, top: 0, width: half, height: m.height })).webp({ quality: 88 }).toFile(O('envelope-left.webp'))
  await tone(sharp(R('cover2')).extract({ left: half, top: 0, width: m.width - half, height: m.height })).webp({ quality: 88 }).toFile(O('envelope-right.webp'))
}
await cutout(R('kojhdk'), O('seal.webp'), { maxW: 420, tol: 24 })
await cutout(R('t7smm7'), O('oval-frame.webp'), { seeds: [[.5, .5]], tol: 22, maxW: 700 })
await cutout(R('97emw3'), O('dress-code.webp'), { maxW: 640 })
await cutout(R('ye8i9e'), O('botanical.webp'), { maxW: 520, tol: 20 })
await cutout(R('rriiua'), O('garland.webp'), { maxW: 1200, tol: 24 })
await cutout(R('teq18y'), O('gift.webp'), { maxW: 560, tol: 20 })
await cutout(R('8yqh5x'), O('car.webp'), { maxW: 900 })
await cutout(R('tjvw0q'), O('hourglass.webp'), { maxW: 360, tol: 20 })
await cutout(R('3d7p8p'), O('gazebo.webp'), { maxW: 420, tol: 20 })
await cutout(R('qf6db9'), O('pour.webp'), { maxW: 420, tol: 18 })
await cutout(R('m9p63z'), O('venue-illustration.webp'), { maxW: 700 })
await cutout(R('mn3pk3'), O('quote-roses.webp'), { maxW: 700, tol: 30 })
// venue frame: keep opaque (its interior already matches the page ivory)
await sharp(R('venue2')).webp({ quality: 90 }).toFile(O('venue-frame.webp'))
// RSVP crest: ivory sky removed, olive base kept
await cutout(R('jvefjx'), O('rsvp-top.webp'), { maxW: 1100, tol: 20, trim: true, bgPoints: [[.01, .02], [.01, .98]] })
