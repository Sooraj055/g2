import { useState } from 'react'
import { useWedding } from '../data/context'
import { Reveal } from '../animation/Reveal'
import { dateLong } from '../lib/format'
export function Rsvp() {
  const { rsvp, meta, images, contact, footerText } = useWedding(), f = rsvp.fields
  const [sent, setSent] = useState(false)
  return (
    <section id="rsvp" className="rsvp">
      <Reveal><h2 className="t-script rsvp__title">{rsvp.title}</h2></Reveal>
      <Reveal delay={100}><p className="t-caps rsvp__by">{rsvp.deadlineLabel} {dateLong(rsvp.deadline, meta.timeZone, meta.language)}</p></Reveal>
      <div className="rsvp__panel">
        <img className="rsvp__top" src={images.rsvpTopImage} alt="" />
        <form onSubmit={e => { e.preventDefault(); setSent(true) }}>
          {sent ? <p className="rsvp__thanks">{f.thanks}</p> : <>
            <label>{f.nameLabel}<input required placeholder={f.namePlaceholder} /></label>
            <fieldset><legend>{f.attendLabel}</legend>
              <label className="radio"><input type="radio" name="a" required /> {f.yes}</label>
              <label className="radio"><input type="radio" name="a" /> {f.no}</label></fieldset>
            <label>{f.messageLabel}<textarea rows={4} placeholder={f.messagePlaceholder} /></label>
            <button type="submit" className="pill pill--light">{f.submit}</button></>}
        </form>
        <p className="rsvp__foot">{footerText}<br /><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
      </div>
    </section>
  )
}
