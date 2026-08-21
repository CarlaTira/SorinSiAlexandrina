import { event } from '../data/event'

export function Godparents() {
  return (
    <section id="nasi" className="bg-cream px-6 py-24 md:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-dark">Alături de noi</p>
        <h2 className="mt-3 font-serif text-4xl text-ink md:text-5xl">Nașii Noștri</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          Nașii noștri dragi, care ne sunt familie prin alegere și prin inimă.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {event.godparents.map((group) => (
            <article
              key={group.family}
              className="overflow-hidden rounded-3xl bg-ivory shadow-[0_20px_50px_-30px_rgba(58,50,40,0.5)]"
            >
              <img
                src={group.photo}
                alt={group.family}
                className="h-80 w-full object-cover md:h-96"
              />
              <div className="px-6 py-8">
                <h3 className="font-serif text-3xl text-ink">{group.family}</h3>
                <p className="mt-2 text-muted">{group.names}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
