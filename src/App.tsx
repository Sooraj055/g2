import { useEffect, useState } from 'react'
import { useWedding } from './data/context'
import { Envelope } from './components/Envelope'
import { Hero } from './components/Hero'
import { Countdown } from './components/Countdown'
import { QuoteReveal } from './components/QuoteReveal'
import { Welcome } from './components/Welcome'
import { Events } from './components/Events'
import { DressCode } from './components/DressCode'
import { Program } from './components/Program'
import { Gifts } from './components/Gifts'
import { Travel } from './components/Travel'
import { Rsvp } from './components/Rsvp'
import { MusicToggle } from './components/MusicToggle'
export default function App() {
  const { meta } = useWedding(); const [opened, setOpened] = useState(false)
  useEffect(() => { document.title = meta.pageTitle; document.documentElement.lang = meta.language }, [meta])
  useEffect(() => { document.body.style.overflow = opened ? '' : 'hidden' }, [opened])
  return <>
    <Envelope onOpen={() => setOpened(true)} />
    <main className="page">
      <Hero /><Countdown /><QuoteReveal /><Welcome /><Events /><DressCode /><Program /><Gifts /><Travel /><Rsvp />
    </main>
    <MusicToggle start={opened} />
  </>
}
