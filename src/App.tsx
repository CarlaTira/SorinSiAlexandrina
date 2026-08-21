import { Countdown } from './components/Countdown'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Godparents } from './components/Godparents'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Parents } from './components/Parents'
import { RsvpForm } from './components/RsvpForm'
import { Schedule } from './components/Schedule'
import { Story } from './components/Story'

function App() {
  return (
    <div className="min-h-svh bg-ivory font-sans text-ink">
      <Nav />
      <main>
        <Hero />
        <Story />
        <Parents />
        <Godparents />
        <Schedule />
        <Gallery />
        <RsvpForm />
        <Countdown />
      </main>
      <Footer />
    </div>
  )
}

export default App
