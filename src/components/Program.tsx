import { useWedding } from '../data/context'
import { Reveal } from '../animation/Reveal'
import { ProgramIcon } from './Icons'
export function Program() {
  const { program, images } = useWedding()
  return (
    <section id="day-program" className="program">
      <Reveal><h2 className="t-script">{program.title}</h2></Reveal>
      <Reveal delay={100}><p className="t-caps program__kicker">{program.kickerLines[0]}<br />{program.kickerLines[1]}</p></Reveal>
      <div className="program__body">
        <img className="program__trail" src={images.programTrail} alt="" />
        <ol className="program__list">
          {program.items.map((it, i) => (
            <Reveal as="li" key={it.title} delay={i * 60} className={`program__item ${i % 2 ? 'is-right' : 'is-left'}`}>
              <div className="program__txt"><b>{it.title}</b><span>{it.time}</span></div>
              <span className="program__arrow" />
              <ProgramIcon name={it.icon} />
            </Reveal>
          ))}
        </ol>
        {images.programEnd && <img className="program__end" src={images.programEnd} alt="" />}
      </div>
    </section>
  )
}
