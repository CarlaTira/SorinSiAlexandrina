type AcaciaLeafIconProps = {
  className?: string
}

export function AcaciaLeafIcon({ className }: AcaciaLeafIconProps) {
  return (
    <svg
      viewBox="0 0 48 96"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 92c-2-15-3-30 0-45 3-16 9-29 18-42" strokeWidth="1.6" />

      <g fill="currentColor" strokeWidth="0.45">
        <path d="M21 72C12 70 5 63 4 54c8 0 16 7 18 16 .3 1-.2 1.8-1 2Z" />
        <path d="M21 67c5-9 13-14 21-13-2 9-10 16-20 16-1.2 0-1.7-1.5-1-3Z" />
        <path d="M21 57C12 53 7 45 8 36c8 2 14 10 14 19 0 1.4-.4 2-1 2Z" />
        <path d="M23 51c5-9 13-14 21-13-2 9-10 16-20 16-1.2 0-1.7-1.5-1-3Z" />
        <path d="M26 40c-7-6-10-15-7-23 7 4 11 13 9 21-.3 1.4-1 2-2 2Z" />
        <path d="M27 36c5-9 13-14 21-13-2 9-10 16-20 16-1.2 0-1.7-1.5-1-3Z" />
        <path d="M31 25c-5-7-6-15-2-21 6 5 8 13 4 20-.5 1-1.3 1.5-2 1Z" />
        <path d="M33 21c4-9 11-15 19-14-1 8-8 15-17 17-1.5.2-2.3-1-2-3Z" transform="translate(-5 0)" />
        <path d="M39 10C39 2 45-4 51-6c3 7 0 15-8 20-1.8 1-4-.7-4-4Z" transform="translate(-6 5)" />
      </g>

      <g stroke="rgb(24 35 30 / 0.45)" strokeWidth="0.6">
        <path d="M6 56l15 14M40 56 22 68M10 38l11 17M42 40 24 52M20 19l7 19M45 25 28 37M30 6l2 18M44 10 29 22M41 8l-3 7" />
      </g>
    </svg>
  )
}