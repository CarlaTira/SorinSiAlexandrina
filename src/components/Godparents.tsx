import { useEffect, useRef, useState } from 'react'
import { event } from '../data/event'

export function Godparents() {
  const lazarCardRef = useRef<HTMLButtonElement>(null)
  const breazuCardRef = useRef<HTMLButtonElement>(null)
  const flipTimersRef = useRef(new Map<string, number>())
  const autoFlippedFamiliesRef = useRef(new Set<string>())
  const [flippedFamilies, setFlippedFamilies] = useState<string[]>([])

  function showPhoto(family: string) {
    const existingTimer = flipTimersRef.current.get(family)
    if (existingTimer !== undefined) window.clearTimeout(existingTimer)
    setFlippedFamilies((current) => current.includes(family) ? current : [...current, family])
    const timer = window.setTimeout(() => {
      setFlippedFamilies((current) => current.filter((name) => name !== family))
      flipTimersRef.current.delete(family)
    }, 2700)
    flipTimersRef.current.set(family, timer)
  }

  useEffect(() => {
    const cards = [lazarCardRef.current, breazuCardRef.current].filter((card) => card !== null)
    if (cards.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const family = (entry.target as HTMLButtonElement).dataset.family
          if (!family || autoFlippedFamiliesRef.current.has(family)) return
          autoFlippedFamiliesRef.current.add(family)
          showPhoto(family)
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
    )

    cards.forEach((card) => observer.observe(card))
    return () => {
      observer.disconnect()
      flipTimersRef.current.forEach((timer) => window.clearTimeout(timer))
      flipTimersRef.current.clear()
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

            return (
              <button
                ref={isBreazu ? breazuCardRef : lazarCardRef}
                key={group.family}
                type="button"
                data-family={group.family}
                className="godparent-flip-card text-center"
                aria-label={`Arată fotografia nașilor ${group.names} pentru două secunde`}
                onClick={() => showPhoto(group.family)}
              >
                <span className={`godparent-flip-inner ${flippedFamilies.includes(group.family) ? 'is-flipped' : ''}`}>
                  <span className="godparent-card godparent-flip-face">{content}</span>
                  <span className="godparent-flip-face godparent-flip-back">
                    <img
                      src={group.photo}
                      alt={`${group.names}, ${group.family}`}
                      className={`h-full w-full object-cover ${isBreazu ? 'scale-[1.08] object-[center_30%]' : 'object-top'}`}
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-ink/75 px-4 py-3 font-serif text-lg text-ivory">
                      {group.names.replace(' și ', ' & ')}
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
