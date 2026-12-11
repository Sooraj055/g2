import { useWedding } from '../data/context'
import { Reveal } from '../animation/Reveal'
export function Welcome() {
  const { welcome, couple, images } = useWedding()
  return (
    <section id="welcome" className="welcome">
      <img className="welcome__bot welcome__bot--l" src={images.welcomeBotanicalLeft} alt="" />
      <img className="welcome__bot welcome__bot--r flip" src={images.welcomeBotanicalRight} alt="" />
      <Reveal><h2 className="t-script">{welcome.title}</h2></Reveal>
      <Reveal delay={100}><p className="t-body welcome__fam">{couple.familiesLine}</p></Reveal>
      <Reveal delay={150}><p className="t-script welcome__names">{couple.brideName} <i>&amp;</i> {couple.groomName}</p></Reveal>
      <Reveal delay={200}><p className="t-body welcome__lines">{welcome.lines.map(l => <span key={l}>{l}</span>)}</p></Reveal>
      <Reveal delay={250}><p className="t-body welcome__body">{welcome.body}</p></Reveal>
    </section>
  )
}
