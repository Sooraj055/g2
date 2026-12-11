import { useWedding } from '../data/context'
import { Reveal } from '../animation/Reveal'
import { Pill } from './Actions'
export function Travel() {
  const { travel: t, images } = useWedding(), h = t.hotel
  return (
    <section id="accommodations" className="travel">
      <Reveal><img className="travel__car" src={images.travelImage} alt="" /></Reveal>
      <Reveal delay={100}><h2 className="t-script">{t.title}</h2></Reveal>
      <Reveal delay={150}><p className="travel__text">{t.text}</p></Reveal>
      <Reveal delay={200} className="hotel">
        <img className="hotel__img" src={images.hotelIllustration} alt="" />
        <p className="t-caps hotel__kicker">{h.kicker}</p>
        <h3 className="t-script hotel__name">{h.name}</h3>
        <p className="t-body">{h.addressLine1}<br />{h.addressLine2}</p>
        <hr />
        <p className="t-caps hotel__lbl">{h.blockDatesLabel}</p><p className="t-body">{h.blockDates}</p>
        <p className="t-caps hotel__lbl">{h.ratesLabel}</p><p className="t-body">{h.rates.map(r => <span key={r} style={{ display: 'block' }}>{r}</span>)}</p>
        <p className="t-caps hotel__lbl">{h.bookingCodeLabel}</p>
        <p className="hotel__code">{h.bookingCode}</p><p className="hotel__note">{h.bookingNote}</p>
        <p className="t-caps hotel__lbl">{h.parkingLabel}</p><p className="t-body">{h.parking.map(r => <span key={r} style={{ display: 'block' }}>{r}</span>)}</p>
        <p className="t-body hotel__extra">{h.extra}</p>
        <Pill href={h.mapsUrl}>{h.mapsLabel}</Pill>
      </Reveal>
    </section>
  )
}
