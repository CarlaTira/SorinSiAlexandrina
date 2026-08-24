type PlumbLineIconProps = {
  className?: string
}

export function PlumbLineIcon({ className }: PlumbLineIconProps) {
  return (
    <svg viewBox="0 0 32 64" aria-hidden="true" className={className} fill="none" stroke="currentColor">
      <circle cx="16" cy="6" r="3.5" strokeWidth="1.25" />
      <circle cx="16" cy="6" r="1" className="fill-current stroke-none" />
      <path d="M16 9.5 V42" strokeLinecap="round" strokeWidth="1.15" />
      <path d="M16 40 L23 51 L16 61 L9 51 Z" strokeLinejoin="round" strokeWidth="1.35" />
      <path d="M16 40 V61 M9 51 H23" strokeWidth="0.8" opacity="0.55" />
    </svg>
  )
}
