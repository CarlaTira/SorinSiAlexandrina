import { event } from '../data/event'

export function Schedule() {
  return (
    <section id="program" className="bg-ivory px-6 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-dark">În aceeași zi</p>
        <h2 className="metallic-title mt-3 font-serif text-4xl md:text-5xl">Programul Zilei</h2>
        <div className="mx-auto mt-6 h-px w-16 bg-gold" />
        <ol className="mt-9 space-y-8">
          {event.schedule.map((item) => (
            <li key={item.title} className="flex flex-col items-center gap-3">
              <p className="font-serif text-3xl text-copper">{item.time}</p>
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
          className="mt-10 inline-block rounded-full bg-gold px-8 py-3 text-sm uppercase tracking-widest text-ivory hover:bg-gold-dark"
        >
          Confirmă prezența
        </a>
      </div>
    </section>
  )
}
