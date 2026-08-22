import { useEffect, useState } from 'react'
import { event } from '../data/event'

type TimeLeft = {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function getTimeLeft(target: Date): TimeLeft {
  const diff = Math.max(0, target.getTime() - Date.now())
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    getTimeLeft(new Date(event.date.iso)),
  )

  useEffect(() => {
    const target = new Date(event.date.iso)
    const id = window.setInterval(() => setTimeLeft(getTimeLeft(target)), 1000)
    return () => window.clearInterval(id)
  }, [])

  const units = [
    { label: 'Zile', value: timeLeft.days },
    { label: 'Ore', value: timeLeft.hours },
    { label: 'Minute', value: timeLeft.minutes },
    { label: 'Secunde', value: timeLeft.seconds },
  ]

  return (
    <section className="bg-ink px-6 py-16 text-ivory md:px-8 md:py-20">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold">Până la marele eveniment</p>
        <h2 className="mt-3 font-serif text-4xl text-cream md:text-5xl">Numărătoare inversă</h2>
        <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-6">
          {units.map((unit) => (
            <div key={unit.label}>
              <p className="font-serif text-5xl tabular-nums text-gold">
                {String(unit.value).padStart(2, '0')}
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.25em] text-cream">{unit.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
