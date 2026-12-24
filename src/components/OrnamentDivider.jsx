import React from 'react'

export default function OrnamentDivider({ className = '' }) {
  return (
    <div
      className={`flex items-center justify-center py-6 select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        width="160"
        height="18"
        viewBox="0 0 160 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#C8B2D8]"
      >
        {/* Left delicate curve */}
        <path
          d="M4 10C22 10 34 6 48 9.5C58 12 65 11.5 72 9.5"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
        {/* Tiny center outline heart */}
        <path
          d="M80 14.2C80 14.2 74.2 10.4 74.2 6.8C74.2 5.1 75.5 3.8 77.1 3.8C78.3 3.8 79.4 4.5 80 5.5C80.6 4.5 81.7 3.8 82.9 3.8C84.5 3.8 85.8 5.1 85.8 6.8C85.8 10.4 80 14.2 80 14.2Z"
          stroke="#B391CC"
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Right delicate curve */}
        <path
          d="M156 10C138 10 126 6 112 9.5C102 12 95 11.5 88 9.5"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}
