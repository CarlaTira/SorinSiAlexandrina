import { useEffect, useState } from 'react'
import { event } from '../data/event'

export function Hero() {
  const photos = event.couplePhotos
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % photos.length)
    }, 4500)

    return () => window.clearInterval(id)
  }, [photos.length])

  return (
    <section id="top" className="relative min-h-[calc(100svh-3.5rem)] overflow-hidden">
      {photos.map((photo, photoIndex) => (
        <img
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            photoIndex === 2 ? 'object-top' : 'object-[center_20%]'
          } ${
            photoIndex === index ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-linear-to-b from-ink/35 via-ink/40 to-ink/75" />

      <div className="relative z-10 flex min-h-[calc(100svh-3.5rem)] flex-col items-center justify-center px-6 pb-36 pt-24 text-center text-ivory">
        <p className="mb-4 text-xs uppercase tracking-[0.35em] text-cream">
          Vă invităm la nunta noastra
        </p>
        <h1 className="font-serif text-5xl font-medium leading-tight md:text-7xl">
          {event.couple.groom} & {event.couple.bride}
        </h1>
        <p className="mt-4 font-serif text-2xl italic text-cream">
          și botezul lui {event.child.name}
        </p>
        <div className="mt-8 h-px w-16 bg-gold" />
        <p className="mt-8 text-sm uppercase tracking-[0.3em]">{event.date.displayShort}</p>
        <a
          href="#rsvp"
          className="mt-10 rounded-full border border-gold bg-gold/20 px-8 py-3 text-sm uppercase tracking-widest text-ivory hover:bg-gold hover:text-ink"
        >
          Confirmă prezența
        </a>
      </div>

      <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center px-4">
        <div className="flex max-w-5xl items-end gap-2 overflow-x-auto pb-1 md:gap-4">
          {photos.map((photo, photoIndex) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setIndex(photoIndex)}
              aria-label={`Arată ${photo.alt}`}
              className={`shrink-0 overflow-hidden rounded-xl border-2 bg-ivory p-1 shadow-lg transition ${
                photoIndex === index
                  ? 'border-gold scale-105'
                  : 'border-ivory/70 opacity-80 hover:opacity-100'
              }`}
            >
              <img
                src={photo.src}
                alt=""
                className={`h-16 w-14 object-cover md:h-24 md:w-20 ${
                  photoIndex === 2 ? 'object-top' : ''
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
