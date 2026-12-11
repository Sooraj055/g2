import { useState } from 'react'
import { useWedding } from '../data/context'
/** Opening cover: two glass doors + seal. Tap to open. */
export function Envelope({ onOpen }: { onOpen: () => void }) {
  const { images, couple, labels } = useWedding()
  const [open, setOpen] = useState(false)
  const [gone, setGone] = useState(false)
  if (gone) return null
  const go = () => { if (open) return; setOpen(true); onOpen(); setTimeout(() => setGone(true), 2200) }
  return (
    <div className={`envelope ${open ? 'is-open' : ''}`} role="button" tabIndex={0} aria-label={labels.tapToOpen} onClick={go} onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && go()}>
      <div className="envelope__door envelope__door--l" style={{ backgroundImage: `url(${images.envelopeLeft})` }} />
      <div className="envelope__door envelope__door--r" style={{ backgroundImage: `url(${images.envelopeRight})` }} />
      <div className="envelope__seal"><img src={images.envelopeSeal} alt="" /><span>{couple.initials}</span></div>
      <p className="envelope__hint">{labels.tapToOpen}</p>
    </div>
  )
}
