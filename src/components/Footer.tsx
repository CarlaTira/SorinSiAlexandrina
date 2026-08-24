import { event } from '../data/event'

export function Footer() {
  return (
    <footer className="bg-ink px-6 py-12 text-center text-cream">
      <div>
        <p className="font-serif text-3xl text-ivory">
          {event.couple.groom} & {event.couple.bride}
        </p>
        <p className="mt-2 text-sm uppercase tracking-[0.25em]">
          {event.child.name} · {event.date.display}
        </p>
        <p className="mt-6 text-xs text-cream/70">Cu drag, pentru ziua noastră specială</p>
      </div>
    </footer>
  )
}
