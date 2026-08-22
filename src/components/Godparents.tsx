import { useEffect, useRef, useState } from 'react'
import { event } from '../data/event'

export function Godparents() {
  const breazuCardRef = useRef<HTMLButtonElement>(null)
  const flipTimerRef = useRef<number | null>(null)
  const autoFlipTriggeredRef = useRef(false)
  const [breazuFlipped, setBreazuFlipped] = useState(false)

  function showBreazuPhoto() {
    if (flipTimerRef.current !== null) window.clearTimeout(flipTimerRef.current)
    setBreazuFlipped(true)
    flipTimerRef.current = window.setTimeout(() => {
      setBreazuFlipped(false)
      flipTimerRef.current = null
    }, 2700)
  }

  useEffect(() => {
    const card = breazuCardRef.current
    if (!card) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || autoFlipTriggeredRef.current) return
        autoFlipTriggeredRef.current = true
        showBreazuPhoto()
        observer.disconnect()
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
    )

    observer.observe(card)
    return () => {
      observer.disconnect()
      if (flipTimerRef.current !== null) window.clearTimeout(flipTimerRef.current)
    }
  }, [])

  return (
    <section id="nasi" className="bg-cream px-6 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-dark">Alături de noi</p>
        <h2 className="metallic-title mt-3 font-serif text-4xl md:text-5xl">Nașii Noștri</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          Nașii noștri dragi, care ne sunt familie prin alegere și prin inimă.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {event.godparents.map((group) => {
            const isBreazu = group.family === 'Familia Breazu'
            const content = (
              <div className="relative z-10">
                <span className="mx-auto grid h-7 w-7 rotate-45 place-items-center border border-gold/60" aria-hidden="true">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                </span>
                <p className="mt-6 text-[10px] uppercase tracking-[0.3em] text-gold">Nașii noștri</p>
                <h3 className="mt-3 font-display text-3xl text-ivory">{group.family}</h3>
                <div className="mx-auto mt-4 h-px w-10 bg-gold/60" />
                <p className="mt-4 font-serif text-xl italic text-cream/85">{group.names}</p>
              </div>
            )

            if (!isBreazu) {
              return (
                <article key={group.family} className="godparent-card">
                  {content}
                </article>
              )
            }

            return (
              <button
                ref={breazuCardRef}
                key={group.family}
                type="button"
                className="godparent-flip-card text-center"
                aria-label="Arată fotografia nașilor Mircea și Mihaela pentru două secunde"
                onClick={showBreazuPhoto}
              >
                <span className={`godparent-flip-inner ${breazuFlipped ? 'is-flipped' : ''}`}>
                  <span className="godparent-card godparent-flip-face">{content}</span>
                  <span className="godparent-flip-face godparent-flip-back">
                    <img
                      src="/photos/nasii/nasi%201.png"
                      alt="Mircea și Mihaela Breazu"
                      className="h-full w-full object-cover object-center"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-ink/75 px-4 py-3 font-serif text-lg text-ivory">
                      Mircea & Mihaela
                    </span>
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
