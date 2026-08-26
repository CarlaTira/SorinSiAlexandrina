import { event } from '../data/event'

export function Footer() {
  return (
    <footer className="bg-ink px-6 pb-10 pt-3 text-center text-cream">
      <div className="mx-auto max-w-xl">
        <p className="font-display text-2xl text-ivory md:text-3xl">
          {event.couple.groom} & {event.couple.bride}
        </p>
        <p className="mt-2 text-xs uppercase tracking-[0.3em] text-cream/90">
          {event.child.name} · {event.date.display}
        </p>
        <p className="mt-4 font-serif text-sm italic text-cream/65">Cu drag, pentru ziua noastră specială</p>
      </div>
    </footer>
  )
}
