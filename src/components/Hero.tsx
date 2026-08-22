import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { event } from '../data/event'

const wordDelay = 180

function WordRain({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <span aria-label={text}>
      {text.split(' ').map((word, wordIndex) => (
        <span
          key={`${word}-${wordIndex}`}
          aria-hidden="true"
          className="hero-word"
          style={{ '--word-delay': `${start + wordIndex * wordDelay}ms` } as CSSProperties}
        >
          {word}
          {wordIndex < text.split(' ').length - 1 ? '\u00a0' : ''}
        </span>
      ))}
    </span>
  )
}

function HeroReveal({ children, delay }: { children: ReactNode; delay: number }) {
  return (
    <span
      className="hero-reveal"
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </span>
  )
}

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
      <div className="hero-photo-overlay absolute inset-0" />

      <div className="relative z-10 flex min-h-[calc(100svh-3.5rem)] flex-col items-center justify-center px-6 pb-36 pt-24 text-center text-ivory">
        <p className="hero-gold-outline mb-4 text-xs uppercase tracking-[0.35em] text-cream">
          <WordRain text="Vă invităm la nunta noastră" start={200} />
        </p>
        <h1 className="font-display text-5xl font-medium uppercase leading-tight md:text-7xl">
          <WordRain
            text={`${event.couple.groom} & ${event.couple.bride}`}
            start={1200}
          />
        </h1>
        <p className="hero-gold-outline mt-4 font-script text-4xl leading-none text-cream md:text-5xl">
          <WordRain text={`și botezul lui ${event.child.name}`} start={1900} />
        </p>
        <div
          className="ornamental-rule hero-reveal mt-8 text-lg"
          style={{ '--reveal-delay': '2750ms' } as CSSProperties}
          aria-hidden="true"
        >
          ·
        </div>
        <p className="mt-8 text-sm uppercase tracking-[0.3em]">
          <WordRain text={event.date.displayShort} start={3000} />
        </p>
        <a
          href="#rsvp"
          className="mt-10 rounded-full border border-gold/80 bg-ink/25 px-8 py-3 text-sm uppercase tracking-widest text-ivory backdrop-blur-sm transition hover:bg-gold hover:text-ink"
        >
          <HeroReveal delay={3900}>Confirmă prezența</HeroReveal>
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
