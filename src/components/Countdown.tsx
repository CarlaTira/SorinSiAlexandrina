import { useEffect, useState } from 'react'
import { event } from '../data/event'
import { MasonicColumnIcon } from './icons/MasonicColumnIcon'
import { PlumbLineIcon } from './icons/PlumbLineIcon'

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
    { label: 'Zile', value: timeLeft.days, position: 'col-start-2 row-start-1' },
    { label: 'Ore', value: timeLeft.hours, position: 'col-start-4 row-start-1' },
    { label: 'Minute', value: timeLeft.minutes, position: 'col-start-2 row-start-2' },
    { label: 'Secunde', value: timeLeft.seconds, position: 'col-start-4 row-start-2' },
  ]

  return (
    <section className="bg-ink px-6 pb-3 pt-16 text-ivory md:px-8 md:pb-4 md:pt-20">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold">Până la marele eveniment</p>
        <h2 className="mt-3 font-serif text-2xl italic text-cream/80 md:text-3xl">Fugit irreparabile tempus</h2>
        <div className="mx-auto mt-8 grid max-w-xl grid-cols-[2.75rem_minmax(0,1fr)_2.25rem_minmax(0,1fr)_2.75rem] grid-rows-2 items-center gap-x-2 gap-y-6 md:grid-cols-[4rem_minmax(0,1fr)_3rem_minmax(0,1fr)_4rem] md:gap-x-6 md:gap-y-8">
          <MasonicColumnIcon className="col-start-1 row-span-2 h-40 w-14 justify-self-center text-gold opacity-65 md:h-52 md:w-20" />
          {units.map((unit) => (
            <div key={unit.label} className={unit.position}>
              <p className="font-serif text-4xl tabular-nums text-gold md:text-5xl">
                {String(unit.value).padStart(2, '0')}
              </p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-cream md:text-xs md:tracking-[0.25em]">{unit.label}</p>
            </div>
          ))}
          <PlumbLineIcon className="col-start-3 row-span-2 h-16 w-6 justify-self-center text-gold md:h-20 md:w-8" />
          <MasonicColumnIcon className="col-start-5 row-span-2 h-40 w-14 -scale-x-100 justify-self-center text-gold opacity-65 md:h-52 md:w-20" />
        </div>
        <div className="mx-auto mt-5 h-px w-12 bg-gold/55" aria-hidden="true" />
        <p className="mt-2 font-script text-3xl text-gold md:text-4xl">
          Amor Junxit Mors Non Separabit
        </p>
      </div>
    </section>
  )
}