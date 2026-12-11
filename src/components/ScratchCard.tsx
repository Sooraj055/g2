import { useEffect, useRef } from 'react'
/** Canvas scratch-off over any image. Animation/interaction only. */
export function ScratchCard({ image, label, frame }: { image: string; label: string; frame: string }) {
  const cv = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = cv.current!, ctx = c.getContext('2d')!
    const size = () => { c.width = c.offsetWidth; c.height = c.offsetHeight
      const g = ctx.createLinearGradient(0, 0, c.width, c.height); g.addColorStop(0, '#efe6d4'); g.addColorStop(.5, '#f6efe1'); g.addColorStop(1, '#e8dcc3')
      ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = g; ctx.fillRect(0, 0, c.width, c.height)
      ctx.fillStyle = 'rgba(74,81,36,.45)'; ctx.font = 'italic 16px "Cormorant Garamond", serif'; ctx.textAlign = 'center'
      ctx.letterSpacing = '3px'; ctx.fillText(label.split(' ').slice(0, 2).join(' '), c.width / 2, c.height / 2 - 4); ctx.fillText(label.split(' ').slice(2).join(' '), c.width / 2, c.height / 2 + 22) }
    size()
    let down = false
    const pos = (e: PointerEvent) => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }
    const scratch = (e: PointerEvent) => { if (!down) return; const [x, y] = pos(e); ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath(); ctx.arc(x, y, 22, 0, 7); ctx.fill() }
    const d = (e: PointerEvent) => { down = true; c.setPointerCapture(e.pointerId); scratch(e) }, u = () => { down = false }
    c.addEventListener('pointerdown', d); c.addEventListener('pointermove', scratch); c.addEventListener('pointerup', u); c.addEventListener('pointercancel', u)
    return () => { c.removeEventListener('pointerdown', d); c.removeEventListener('pointermove', scratch); c.removeEventListener('pointerup', u); c.removeEventListener('pointercancel', u) }
  }, [label])
  return (
    <div className="scratch">
      <div className="scratch__photo" style={{ backgroundImage: `url(${image})` }}><canvas ref={cv} /></div>
      <img className="scratch__frame" src={frame} alt="" />
    </div>
  )
}
