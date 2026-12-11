import { useWedding } from '../data/context'
import { useCountdown } from '../hooks/useCountdown'
import { dateLong } from '../lib/format'
import { Reveal } from '../animation/Reveal'
export function Countdown() {
  const { countdown, wedding, meta, images } = useWedding()
  const t = useCountdown(wedding.date)
  const cells: [number, string][] = [[t.days, countdown.labels.days], [t.hours, countdown.labels.hours], [t.minutes, countdown.labels.minutes]]
  return (
    <section id="countdown" className="countdown">
      <Reveal className="countdown__orn">
        <img className="countdown__flourish" src={images.countdownFlourish} alt="" />
        <img className="countdown__hourglass" src={images.countdownOrnament} alt="" />
        <img className="countdown__flourish flip" src={images.countdownFlourish} alt="" />
      </Reveal>
      <Reveal delay={100}><h2 className="t-script">{countdown.title}</h2></Reveal>
      <Reveal delay={200}><p className="t-caps countdown__until">{countdown.untilPrefix} {dateLong(wedding.date, meta.timeZone, meta.language)}</p></Reveal>
      <Reveal delay={300} className="countdown__cells">
        {cells.map(([n, l]) => <div key={l}><b>{n}</b><span className="t-caps">{l}</span></div>)}
      </Reveal>
    </section>
  )
}
