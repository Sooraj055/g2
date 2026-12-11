import { useWedding } from '../data/context'
import { dateDotted } from '../lib/format'
export function Hero() {
  const { couple, wedding, meta, images, labels } = useWedding()
  return (
    <section id="hero" className="hero" style={{ backgroundImage: `url(${images.heroBackground})` }}>
      <img className="hero__frame" src={images.heroImage} alt="" />
      <div className="hero__content">
        <p className="t-body hero__families">{couple.familiesLine}</p>
        <p className="t-date">{dateDotted(wedding.date, meta.timeZone)}</p>
        <h1 className="t-names"><span>{couple.brideName}</span><i>&amp;</i><span>{couple.groomName}</span></h1>
        <p className="t-body hero__invite">{couple.invitationLine}</p>
        <p className="t-caps hero__venue">{wedding.venueName}<br /><span>{wedding.venueCity}</span></p>
      </div>
      <a className="hero__discover t-caps" href="#countdown">{labels.discover}<svg width="14" height="8" viewBox="0 0 14 8" fill="none" stroke="currentColor"><path d="M1 1l6 6 6-6" /></svg></a>
    </section>
  )
}
