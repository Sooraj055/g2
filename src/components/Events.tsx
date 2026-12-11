import { useWedding } from '../data/context'
import { Reveal } from '../animation/Reveal'
import { Pill } from './Actions'
import { dateWithOrdinal, timeShort, calendarHref } from '../lib/format'
export function Events() {
  const { events, meta, images, labels } = useWedding()
  return <>{events.map(ev => (
    <section key={ev.id} id="wedding-events" className="events">
      <Reveal className="events__head">
        <img src={images.sectionDivider} alt="" className="events__arrow" />
        <h2 className="t-script">{ev.title}</h2>
        <img src={images.sectionDivider} alt="" className="events__arrow flip" />
      </Reveal>
      <Reveal delay={100}><p className="t-caps events__kicker">{ev.kicker}</p></Reveal>
      <Reveal delay={150} className="events__frame" style={{ backgroundImage: `url(${ev.frameImage})` }}>
        <div className="events__inner">
          <h3 className="t-script events__venue">{ev.venueName}</h3>
          <p className="t-body events__loc">{ev.locality}<br />{ev.city}</p>
          <p className="events__date">{dateWithOrdinal(ev.start, meta.timeZone, meta.language)}<br />{timeShort(ev.start, meta.timeZone, meta.language)}</p>
          <hr />
          <p className="events__addr"><b>{ev.address}</b><br /><small>{ev.addressLine2}</small></p>
          {ev.description && <p className="t-body events__desc">{ev.description}</p>}
          <img className="events__img" src={ev.image} alt="" />
        </div>
      </Reveal>
      <Reveal delay={200} className="events__btns">
        <Pill href={ev.mapsUrl}>{labels.openInMaps}</Pill>
        <Pill href={calendarHref(ev.title, `${ev.venueName}, ${ev.address}`, ev.start, ev.end)} download="event.ics">{labels.addToCalendar}</Pill>
      </Reveal>
    </section>
  ))}</>
}
