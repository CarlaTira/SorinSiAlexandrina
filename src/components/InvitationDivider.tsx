export function InvitationDivider() {
  return (
    <div className="invitation-divider" aria-hidden="true">
      <svg viewBox="0 0 600 70" role="presentation">
        <defs>
          <g id="invitation-divider-end">
            <path className="invitation-divider-weave" d="M14 35 C31 15 52 15 68 35 C52 55 31 55 14 35 Z" />
            <path className="invitation-divider-weave" d="M42 35 H145" />
            <path className="invitation-divider-weave" d="M86 35 C76 28 68 18 56 18 C58 29 69 36 86 35 Z" />
            <path className="invitation-divider-weave" d="M109 35 C99 28 91 18 79 17 C81 28 92 36 109 35 Z" />
            <path className="invitation-divider-weave" d="M132 35 C122 28 114 19 102 18 C104 29 115 36 132 35 Z" />
            <path className="invitation-divider-weave" d="M86 35 C76 42 68 52 56 52 C58 41 69 34 86 35 Z" />
            <path className="invitation-divider-weave" d="M109 35 C99 42 91 52 79 53 C81 42 92 34 109 35 Z" />
            <path className="invitation-divider-weave" d="M132 35 C122 42 114 51 102 52 C104 41 115 34 132 35 Z" />
            <path className="invitation-divider-weave" d="M145 35 C134 29 135 18 145 18 C153 18 154 26 148 28" />
            <path className="invitation-divider-weave" d="M145 35 C134 41 135 52 145 52 C153 52 154 44 148 42" />
          </g>
        </defs>
        <path className="invitation-divider-weave" d="M145 35 H277 M323 35 H455" />
        <path
          className="invitation-divider-weave"
          d="M300 20 C306 28 313 32 323 35 C313 38 306 42 300 50 C294 42 287 38 277 35 C287 32 294 28 300 20 Z"
        />
        <path
          className="invitation-divider-weave"
          d="M300 25 C304 30 308 33 315 35 C308 37 304 40 300 45 C296 40 292 37 285 35 C292 33 296 30 300 25 Z"
        />
        <circle className="invitation-divider-center" cx="300" cy="35" r="2.2" />
        <use href="#invitation-divider-end" />
        <use href="#invitation-divider-end" transform="translate(600 0) scale(-1 1)" />
      </svg>
    </div>
  )
}