type SquareCompassIconProps = {
  className?: string
}

export function SquareCompassIcon({ className }: SquareCompassIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* echer, vârful jos-centru, brațele urcă spre laterale */}
      <path d="M12 16 L5 6.5 M12 16 L19 6.5" strokeWidth="1.5" />
      <path d="M5 6.5 L7.4 7.3 M19 6.5 L16.6 7.3" strokeWidth="1.4" />
      <circle cx="12" cy="16" r="1" className="fill-current stroke-none" />
      {/* compas, pivotul sus-centru, picioarele coboară spre colțuri */}
      <path d="M12 4 L4.5 20.5 M12 4 L19.5 20.5" strokeWidth="1.5" />
      <path d="M4.5 20.5 L6.7 19.6 M19.5 20.5 L17.3 19.6" strokeWidth="1.4" />
      <circle cx="12" cy="2.6" r="1.3" className="fill-current stroke-none" />
    </svg>
  )
}

