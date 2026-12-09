interface DoodleProps {
  className?: string
  fill?: string
}

export function FourPointStar({ className = 'w-6 h-6', fill = '#FBEBB5' }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      fill="none"
      className={className}
    >
      <path
        d="M16 2C16.9 10.1 21.9 15.1 30 16C21.9 16.9 16.9 21.9 16 30C15.1 21.9 10.1 16.9 2 16C10.1 15.1 15.1 10.1 16 2Z"
        fill={fill}
        stroke="#1E1C1A"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function DaisyFlower({ className = 'w-8 h-8', fill = '#FADCE4' }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      fill="none"
      className={className}
    >
      <g stroke="#1E1C1A" strokeWidth="1.5" strokeLinejoin="round">
        <ellipse cx="20" cy="9" rx="4.2" ry="6.2" fill={fill} />
        <ellipse cx="20" cy="31" rx="4.2" ry="6.2" fill={fill} />
        <ellipse cx="9" cy="20" rx="6.2" ry="4.2" fill={fill} />
        <ellipse cx="31" cy="20" rx="6.2" ry="4.2" fill={fill} />
        <ellipse
          cx="12.2"
          cy="12.2"
          rx="4"
          ry="5.8"
          transform="rotate(-45 12.2 12.2)"
          fill={fill}
        />
        <ellipse
          cx="27.8"
          cy="27.8"
          rx="4"
          ry="5.8"
          transform="rotate(-45 27.8 27.8)"
          fill={fill}
        />
        <ellipse
          cx="27.8"
          cy="12.2"
          rx="4"
          ry="5.8"
          transform="rotate(45 27.8 12.2)"
          fill={fill}
        />
        <ellipse
          cx="12.2"
          cy="27.8"
          rx="4"
          ry="5.8"
          transform="rotate(45 12.2 27.8)"
          fill={fill}
        />
        <circle cx="20" cy="20" r="5" fill="#FBEBB5" />
      </g>
    </svg>
  )
}

export function SquiggleUnderline({ className = 'w-full h-3' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 14"
      fill="none"
      preserveAspectRatio="none"
      className={className}
    >
      <path
        d="M2 8.5C20 2.5 34 12 52 7C70 2 84 11.5 104 6.5C124 1.5 138 11.5 158 6.5C167 4.2 173 6.5 178 8"
        stroke="#E9624B"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function SparkleDots({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      fill="none"
      className={className}
    >
      <circle cx="10" cy="14" r="2.5" fill="#E9624B" stroke="#1E1C1A" strokeWidth="1.2" />
      <circle cx="26" cy="10" r="3.5" fill="#D2EFE0" stroke="#1E1C1A" strokeWidth="1.2" />
      <circle cx="21" cy="28" r="2.2" fill="#E7DFF8" stroke="#1E1C1A" strokeWidth="1.2" />
      <path
        d="M31 24L32.4 27.6L36 29L32.4 30.4L31 34L29.6 30.4L26 29L29.6 27.6L31 24Z"
        fill="#FBEBB5"
        stroke="#1E1C1A"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  )
}
