import { event } from '../data/event'

export function Gallery() {
  return (
    <section id="galerie" className="bg-cream px-6 py-24 md:px-8">
      <div className="mx-auto max-w-6xl text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-dark">Amintiri</p>
        <h2 className="mt-3 font-serif text-4xl text-ink md:text-5xl">Galerie</h2>
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {event.gallery.map((photo) => (
            <figure key={photo.src} className="overflow-hidden rounded-2xl">
              <img
                src={photo.src}
                alt={photo.alt}
                className="h-44 w-full object-cover transition duration-500 hover:scale-105 md:h-64"
              />
            </figure>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">Momente din călătoriile noastre.</p>
      </div>
    </section>
  )
}
