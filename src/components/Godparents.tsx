import { event } from '../data/event'

export function Godparents() {
  return (
    <section id="nasi" className="bg-cream px-6 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-dark">Alături de noi</p>
        <h2 className="metallic-title mt-3 font-serif text-4xl md:text-5xl">Nașii Noștri</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          Nașii noștri dragi, care ne sunt familie prin alegere și prin inimă.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {event.godparents.map((group) => (
            <article
              key={group.family}
              className="border-t-4 border-ink bg-ivory px-6 py-10 shadow-[0_20px_50px_-30px_rgba(39,53,47,0.45)]"
            >
              <h3 className="font-serif text-3xl text-ink">{group.family}</h3>
              <p className="mt-2 text-muted">{group.names}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
