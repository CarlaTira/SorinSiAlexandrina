import { useEffect, useRef, useState } from 'react'
import { GiAllSeeingEye } from 'react-icons/gi'
import { event } from '../data/event'
import { SquareCompassIcon } from './icons/SquareCompassIcon'

export function Nav() {
  const [open, setOpen] = useState(false)
  const [monogramFlipped, setMonogramFlipped] = useState(false)
  const monogramTimerRef = useRef<number | null>(null)

  useEffect(() => () => {
    if (monogramTimerRef.current !== null) window.clearTimeout(monogramTimerRef.current)
  }, [])

  function revealMonogramSymbol() {
    if (monogramTimerRef.current !== null) window.clearTimeout(monogramTimerRef.current)
    setMonogramFlipped(true)
    monogramTimerRef.current = window.setTimeout(() => {
      setMonogramFlipped(false)
      monogramTimerRef.current = null
    }, 500)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/35 bg-ink/95 shadow-[0_1px_18px_rgb(39_53_47/0.18)] backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-3 text-gold">
          <button
            type="button"
            className="monogram-flip h-10 w-10 shrink-0 rounded-full"
            aria-label="Arată simbolul ascuns"
            aria-pressed={monogramFlipped}
            onClick={revealMonogramSymbol}
          >
            <span className={`monogram-flip-inner ${monogramFlipped ? 'is-flipped' : ''}`}>
              <span className="monogram-seal monogram-face monogram-front flex items-center justify-center gap-px whitespace-nowrap rounded-full font-display text-sm leading-none">
                <span className="monogram-glyph">{event.couple.groom[0]}</span>
                <span className="monogram-glyph text-[0.65em]">&</span>
                <span className="monogram-glyph">{event.couple.bride[0]}</span>
                <span className="monogram-sparkle" aria-hidden="true" />
              </span>
              <span className="monogram-seal monogram-face monogram-back flex items-center justify-center rounded-full">
                <GiAllSeeingEye className="h-8 w-8 text-gold" aria-hidden="true" />
              </span>
            </span>
          </button>
          <a href="#top" className="hidden border-l border-gold/30 pl-3 sm:block" aria-label="Înapoi la început">
            <span className="block font-display text-sm uppercase text-ivory">
              {event.couple.groom} & {event.couple.bride}
            </span>
            <span className="block text-[9px] uppercase text-cream/60">
              {event.date.display}
            </span>
          </a>
        </div>
        <button
          type="button"
          className="relative flex h-10 w-10 items-center justify-center text-gold md:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? 'Închide meniul' : 'Deschide meniul'}
          onClick={() => setOpen((value) => !value)}
        >
          <SquareCompassIcon
            className={`absolute h-7 w-7 text-gold transition duration-300 ${open ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'}`}
          />
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className={`absolute h-5 w-5 fill-none stroke-current transition duration-300 ${open ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'}`}
          >
            <path d="M5 5 L19 19 M19 5 L5 19" strokeLinecap="round" strokeWidth="1.4" />
          </svg>
        </button>
        <nav
          id="site-nav"
          className={`${open ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col gap-2 border-b border-gold/30 bg-ink px-6 py-5 shadow-xl md:static md:flex md:flex-row md:items-center md:gap-5 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          {event.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={
                item.href === '#rsvp'
                  ? 'mt-2 rounded-full border border-gold/70 px-5 py-2 text-center text-xs uppercase text-gold transition-colors hover:bg-gold hover:text-ink md:mt-0'
                  : 'border-b border-gold/10 py-2 text-xs uppercase text-cream/75 transition-colors hover:text-gold md:border-0'
              }
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
