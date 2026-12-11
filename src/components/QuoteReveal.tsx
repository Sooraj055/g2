import { useWedding } from '../data/context'
import { Reveal } from '../animation/Reveal'
import { ScratchCard } from './ScratchCard'
export function QuoteReveal() {
  const { quote, images } = useWedding()
  return (
    <section className="quote">
      <div className="quote__arch">
        <Reveal><img className="quote__garland" src={images.quoteOrnament} alt="" /></Reveal>
        <Reveal delay={100}><h2 className="quote__head">{quote.headline}</h2></Reveal>
        <Reveal delay={200}><p className="quote__lines">{quote.lines.map(l => <span key={l}>{l}</span>)}</p></Reveal>
        <Reveal delay={300}><ScratchCard image={quote.scratchPhoto} label={quote.scratchLabel} frame={images.scratchFrame} /></Reveal>
      </div>
    </section>
  )
}
