import { useWedding } from '../data/context'
import { Reveal } from '../animation/Reveal'
export function Gifts() {
  const { gifts, images } = useWedding()
  return (
    <section id="important-info" className="gifts" style={{ backgroundImage: `url(${images.backgroundTexture})` }}>
      <Reveal><h2 className="t-script">{gifts.title}</h2></Reveal>
      <Reveal delay={100}><p className="t-caps gifts__kicker">{gifts.kickerLines[0]}<br />{gifts.kickerLines[1]}</p></Reveal>
      <Reveal delay={150}><img className="gifts__img" src={images.giftImage} alt="" /></Reveal>
      <Reveal delay={200}><p className="t-body gifts__text">{gifts.text}</p></Reveal>
      <p className="gifts__acct">{gifts.account}<br />{gifts.accountHolder}</p>
    </section>
  )
}
