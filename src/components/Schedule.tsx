import { event } from '../data/event'

export function Schedule() {
  return (
    <section id="program" className="bg-ink px-6 py-16 text-cream md:px-8 md:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold">În aceeași zi</p>
        <h2 className="mt-3 font-serif text-4xl text-ivory md:text-5xl">Programul Zilei</h2>
        <div className="mx-auto mt-6 h-px w-16 bg-gold" />
        <ol className="mt-9 space-y-8">
          {event.schedule.map((item) => (
            <li key={item.title} className="flex flex-col items-center gap-3">
              <p className="font-serif text-3xl text-gold">{item.time}</p>
              <h3 className="font-serif text-2xl text-ivory">{item.title}</h3>
              <p className="max-w-md text-cream/75">{item.description}</p>
              <a
                href={item.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 text-sm uppercase tracking-widest text-gold underline decoration-gold/70 underline-offset-4 hover:text-ivory"
              >
                Navighează spre locație
              </a>
            </li>
          ))}
        </ol>
        <a
          href="#rsvp"
          className="mt-10 inline-block rounded-full bg-gold px-8 py-3 text-sm uppercase tracking-widest text-ink hover:bg-ivory"
        >
          Confirmă prezența
        </a>
      </div>
    </section>
  )
}
