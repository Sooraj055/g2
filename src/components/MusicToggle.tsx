import { useEffect, useRef, useState } from 'react'
import { useWedding } from '../data/context'
export function MusicToggle({ start }: { start: boolean }) {
  const { music } = useWedding(); const a = useRef<HTMLAudioElement>(null); const [on, setOn] = useState(false)
  useEffect(() => { if (start && music.autoplay && music.url) a.current?.play().then(() => setOn(true)).catch(() => {}) }, [start])
  if (!music.url) return null
  return <><audio ref={a} src={music.url} loop /><button className="music" aria-label="Toggle music" onClick={() => { if (on) a.current?.pause(); else a.current?.play(); setOn(!on) }}>{on ? '♪' : '♪̸'}</button></>
}
