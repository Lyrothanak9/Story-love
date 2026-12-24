import React from 'react'

/**
 * Crisp transparent SVG matching the layered glossy red heart design.
 */
export default function GlossyHeart({ className = 'w-6 h-6', ...props }) {
  return (
    <svg
      viewBox="0 0 120 108"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Outer crimson heart */}
      <path
        d="M60 101C60 101 8 68 8 34C8 17 21 5 37 5C47 5 55.5 10.5 60 19C64.5 10.5 73 5 83 5C99 5 112 17 112 34C112 68 60 101 60 101Z"
        fill="#D81B3A"
      />

      {/* Second layered tone */}
      <path
        d="M59 94C59 94 12 63 12 33C12 18 24 7 38 7C47.5 7 55.5 12 60 20C64.5 12 72.5 7 82 7C96 7 107 18 107 33C107 63 59 94 59 94Z"
        fill="#E42A48"
      />

      {/* Third inner warm coral-red layer */}
      <path
        d="M58 84C58 84 18 57 18 33C18 20 28 11 40 11C48.5 11 56 15.5 60 23C64 15.5 71.5 11 80 11C92 11 101 20 101 33C101 57 58 84 58 84Z"
        fill="#EC3B57"
      />

      {/* Soft center glow layer */}
      <path
        d="M57 73C57 73 25 51 25 32C25 22 33 15 43 15C50 15 56.5 19 60 25C63.5 19 70 15 77 15C87 15 94 22 94 32C94 51 57 73 57 73Z"
        fill="#EF4D68"
      />

      {/* Left glossy highlight */}
      <path
        d="M42.5 18.5C32 18.5 23 26.5 21.5 37.5C21 41.2 24.5 43.2 27 40.5C30.5 36.5 34.5 31.5 42.5 28.5C47 26.8 48 18.5 42.5 18.5Z"
        fill="#F68496"
        opacity="0.92"
      />

      {/* Right glossy highlight */}
      <path
        d="M78 18.5C74 18.5 73 23 76.5 25C83 28.5 87 33.5 89 39.5C90.5 43.5 95.5 42 95.5 36.5C95.5 26 87 18.5 78 18.5Z"
        fill="#F57F92"
        opacity="0.85"
      />
    </svg>
  )
}
