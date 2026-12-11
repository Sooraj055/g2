import { useEffect, useState } from 'react'
export function useCountdown(targetIso: string) {
  const calc = () => { const d = Math.max(0, new Date(targetIso).getTime() - Date.now()); return { days: Math.floor(d / 864e5), hours: Math.floor(d / 36e5) % 24, minutes: Math.floor(d / 6e4) % 60, seconds: Math.floor(d / 1e3) % 60 } }
  const [t, setT] = useState(calc)
  useEffect(() => { setT(calc()); const id = setInterval(() => setT(calc()), 1000); return () => clearInterval(id) }, [targetIso])
  return t
}
