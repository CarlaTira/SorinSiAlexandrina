import { event } from '../data/event'

export function Schedule() {
  return (
    <section id="program" className="bg-ivory px-6 py-24 md:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-dark">În aceeași zi</p>
        <h2 className="mt-3 font-serif text-4xl text-ink md:text-5xl">Programul Zilei</h2>
        <div className="mx-auto mt-6 h-px w-16 bg-gold" />
        <ol className="mt-14 space-y-12">
          {event.schedule.map((item) => (
            <li key={item.title} className="flex flex-col items-center gap-3">
              <p className="font-serif text-3xl text-gold-dark">{item.time}</p>
              <h3 className="font-serif text-2xl text-ink">{item.title}</h3>
              <p className="max-w-md text-muted">{item.description}</p>
              <a
                href={item.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 text-sm uppercase tracking-widest text-gold-dark underline decoration-gold underline-offset-4"
              >
                Navighează spre locație
              </a>
            </li>
          ))}
        </ol>
        <a
          href="#rsvp"
          className="mt-14 inline-block rounded-full bg-gold px-8 py-3 text-sm uppercase tracking-widest text-ivory hover:bg-gold-dark"
        >
          Confirmă prezența
        </a>
      </div>
    </section>
  )
}
