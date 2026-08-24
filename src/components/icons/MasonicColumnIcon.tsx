type MasonicColumnIconProps = {
  className?: string
}

export function MasonicColumnIcon({ className }: MasonicColumnIconProps) {
  return (
    <svg viewBox="0 0 70 130" aria-hidden="true" className={className} fill="none" stroke="currentColor">
      <circle cx="35" cy="12" r="7" strokeWidth="1.1" />
      <path d="M25 23 H45 M22 28 H48 M25 33 H45" strokeLinecap="round" strokeWidth="1.25" />
      <path d="M28 34 L30 104 M42 34 L40 104 M33 34 L34 104 M37 34 L36 104" strokeWidth="1" />
      <path d="M25 104 H45 M22 109 H48 M19 115 H51" strokeLinecap="round" strokeWidth="1.25" />
    </svg>
  )
}