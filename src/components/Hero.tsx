import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { event } from '../data/event'
import { AcaciaLeafIcon } from './icons/AcaciaLeafIcon'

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
    <section id="top" className="relative overflow-hidden bg-ink md:min-h-[calc(100svh-3.5rem)]">
      {photos.map((photo, photoIndex) => (
        <img
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          className={`absolute inset-x-0 top-0 h-[52svh] w-full object-cover transition-opacity duration-[1800ms] ease-in-out md:inset-0 md:h-full ${
            photoIndex === 2 ? 'object-[center_42%]' : 'object-[center_20%]'
          } ${
            photoIndex === index ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
      <div className="hero-photo-overlay absolute inset-x-0 top-0 h-[52svh] md:inset-0 md:h-auto" />

      <div className="relative z-10 flex flex-col items-center px-6 pb-8 pt-[calc(52svh+4rem)] text-center text-ivory md:min-h-[calc(100svh-3.5rem)] md:justify-center md:pb-32 md:pt-20">
        <p className="hero-gold-outline mb-2 text-xs uppercase tracking-[0.35em] text-cream md:mb-4">
          <WordRain text="Vă invităm la nunta noastră" start={200} />
        </p>
        <h1 className="hero-names-glow font-display text-4xl font-medium uppercase leading-tight md:text-6xl">
          <WordRain
            text={`${event.couple.groom} & ${event.couple.bride}`}
            start={1200}
          />
        </h1>
        <div className="hero-script-light mt-2 flex items-center justify-center gap-2.5 text-[#e4bd72] md:mt-3 md:gap-3">
          <span className="h-px w-8 bg-current opacity-50 md:w-12" aria-hidden="true" />
          <span className="font-display text-2xl italic leading-none opacity-90 md:text-3xl">
            <HeroReveal delay={1850}>&amp;</HeroReveal>
          </span>
          <span className="h-px w-8 bg-current opacity-50 md:w-12" aria-hidden="true" />
        </div>
        <p className="hero-script-light mt-1 max-w-sm text-balance px-2 font-script text-4xl leading-tight text-[#e4bd72] md:mt-2 md:max-w-xl md:text-5xl">
          <WordRain text={`botezul fiului nostru ${event.child.name}.`} start={2100} />
        </p>
        <div
          className="hero-reveal mt-2 text-white md:mt-5"
          style={{ '--reveal-delay': '2750ms' } as CSSProperties}
          aria-hidden="true"
        >
          <span className="flex h-9 w-16 items-center justify-center md:h-10 md:w-20">
            <AcaciaLeafIcon className="h-16 w-8 rotate-45 drop-shadow-[0_1px_2px_rgb(17_28_23/0.8)] md:h-20 md:w-10" />
          </span>
        </div>
        <p className="mt-2 text-sm uppercase tracking-[0.3em] md:mt-5">
          <WordRain text={event.date.displayShort} start={3000} />
        </p>
        <a
          href="#rsvp"
          className="mt-4 rounded-full border border-gold/80 bg-ink/25 px-8 py-3 text-sm uppercase tracking-widest text-ivory backdrop-blur-sm transition hover:bg-gold hover:text-ink md:mt-7"
        >
          <HeroReveal delay={3900}>Confirmă prezența</HeroReveal>
        </a>
      </div>

      <div className="absolute inset-x-0 top-[calc(52svh-2rem)] z-10 flex justify-center px-4 md:bottom-6 md:top-auto">
        <div className="flex max-w-5xl items-end gap-2 overflow-visible md:gap-4">
          {photos.map((photo, photoIndex) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setIndex(photoIndex)}
              aria-label={`Arată ${photo.alt}`}
              className={`shrink-0 overflow-hidden rounded-xl border-2 bg-ivory p-1 shadow-lg transition duration-500 ease-out ${
                photoIndex === index
                  ? 'border-gold scale-105'
                  : 'border-ivory/70 opacity-80 hover:opacity-100'
              }`}
            >
              <img
                src={photo.src}
                alt=""
                className={`h-16 w-14 object-cover md:h-24 md:w-20 ${
                  photoIndex === 2 ? 'object-center' : ''
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
