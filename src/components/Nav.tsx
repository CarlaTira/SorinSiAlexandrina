import { useState } from 'react'
import { event } from '../data/event'

export function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/25 bg-ivory/92 shadow-[0_1px_18px_rgb(39_53_47/0.06)] backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 md:px-8">
        <a href="#top" className="font-serif text-xl tracking-wide text-ink">
          {event.couple.monogram}
        </a>
        <button
          type="button"
          className="rounded-md px-3 py-2 text-sm text-ink md:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Închide' : 'Meniu'}
        </button>
        <nav
          id="site-nav"
          className={`${open ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col gap-1 border-b border-gold/20 bg-ivory px-4 py-4 md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0`}
        >
          {event.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-2 text-sm tracking-wide text-muted hover:text-gold-dark"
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
