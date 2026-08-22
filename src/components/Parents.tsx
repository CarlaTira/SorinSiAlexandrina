import { event } from '../data/event'

export function Parents() {
  return (
    <section id="parinti" className="bg-ivory px-6 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-dark">Familia</p>
        <h2 className="metallic-title mt-3 font-serif text-4xl md:text-5xl">Părinții</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          Cu recunoștință pentru cei care ne-au crescut și ne sunt alături.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {event.parents.map((group) => (
            <article
              key={group.side}
              className="rounded-3xl border border-gold/20 bg-cream px-6 py-10 shadow-[0_20px_50px_-30px_rgba(58,50,40,0.5)]"
            >
              <p className="text-xs uppercase tracking-[0.25em] text-gold-dark">{group.side}</p>
              <h3 className="mt-4 font-serif text-3xl text-ink">{group.names}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
