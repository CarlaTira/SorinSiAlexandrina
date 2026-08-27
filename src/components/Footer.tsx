import { event } from '../data/event'

export function Footer() {
  return (
    <footer className="bg-ink px-6 pb-10 pt-3 text-center text-cream">
      <div className="mx-auto max-w-xl">
        
        <p className="mt-2 text-xs uppercase tracking-[0.3em] text-cream/90">
          {event.date.display}
        </p>
        <p className="mt-4 font-serif text-sm italic text-cream/65">Cu drag</p>
      </div>
    </footer>
  )
}
