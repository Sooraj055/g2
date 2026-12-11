import { useWedding } from '../data/context'
import { Reveal } from '../animation/Reveal'
export function DressCode() {
  const { dressCode, images } = useWedding()
  return (
    <section id="dress-code" className="dress">
      <Reveal><img className="dress__img" src={images.dressCodeImage} alt="" /></Reveal>
      <Reveal delay={100}><h2 className="t-script">{dressCode.title}</h2></Reveal>
      <Reveal delay={150}><p className="t-caps dress__code">{dressCode.code}</p></Reveal>
      <Reveal delay={200}><p className="t-body dress__text">{dressCode.text}</p></Reveal>
      <img className="dress__garland" src={images.garland} alt="" />
    </section>
  )
}
