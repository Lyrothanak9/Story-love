import React, { useState } from 'react'
import OrnamentDivider from './OrnamentDivider'
import GlossyHeart from './GlossyHeart'

export default function PromisesSection({ data }) {
  const [index, setIndex] = useState(0)
  const [wiggling, setWiggling] = useState(false)
  const [burstId, setBurstId] = useState(0)

  const handleDrawPromise = () => {
    setWiggling(true)
    setIndex((prev) => (prev + 1) % data.items.length)
    setBurstId((prev) => prev + 1)
    setTimeout(() => setWiggling(false), 550)
  }

  return (
    <section
      className="bg-[#FDF6EE] pt-4 pb-16 sm:pb-20 px-6 text-center"
      aria-label={data.title}
    >
      <OrnamentDivider className="mb-8 sm:mb-10" />

      <div className="max-w-md mx-auto flex flex-col items-center">
        <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#3E2B2B]">
          {data.title}
        </h2>
        <div className="w-8 h-px bg-[#D2BCE0] my-3 mb-7" />

        {/* Drawn Promise Paper Note */}
        <div className="relative w-full max-w-xs sm:max-w-sm bg-[#FFFDF9] border border-[#EAD8CF] rounded-[3px] px-7 py-5 shadow-[0_6px_18px_-6px_rgba(120,75,75,0.1)] min-h-[86px] flex items-center justify-center">
          <GlossyHeart className="absolute -top-2.5 -right-2.5 w-6 h-6 rotate-12 drop-shadow-xs" />
          <p
            key={index}
            className="animate-note-reveal font-serif-body text-xs sm:text-[13px] text-[#4C3838] leading-relaxed"
          >
            {data.items[index]}
          </p>
        </div>

        {/* Interactive Promise Jar */}
        <div className="relative mt-7 flex flex-col items-center">
          {burstId > 0 && (
            <div
              key={burstId}
              className="pointer-events-none absolute -top-2 inset-x-0 flex items-center justify-center gap-4"
              aria-hidden="true"
            >
              <GlossyHeart className="w-4 h-4 animate-heart-float" />
              <GlossyHeart
                className="w-5 h-5 animate-heart-float"
                style={{ animationDelay: '0.12s' }}
              />
              <GlossyHeart
                className="w-3.5 h-3.5 animate-heart-float"
                style={{ animationDelay: '0.24s' }}
              />
            </div>
          )}

          <button
            type="button"
            onClick={handleDrawPromise}
            aria-label="Draw a new promise from the jar"
            className={`cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9E3E4B] rounded-2xl p-2 transition-transform duration-200 hover:scale-105 ${
              wiggling ? 'animate-jar-wiggle' : ''
            }`}
          >
          <svg
            width="104"
            height="120"
            viewBox="0 0 110 126"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-[0_10px_18px_rgba(120,78,68,0.12)]"
          >
            <defs>
              <linearGradient id="jar-lid" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#B8873D" />
                <stop offset="45%" stopColor="#E6C278" />
                <stop offset="100%" stopColor="#C18F42" />
              </linearGradient>
              <linearGradient id="jar-glass" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F4F8F8" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#E2ECEE" stopOpacity="0.85" />
              </linearGradient>
            </defs>

            {/* Jar rim & lid */}
            <rect
              x="29"
              y="8"
              width="52"
              height="11"
              rx="4"
              fill="url(#jar-lid)"
              stroke="#A97932"
              strokeWidth="1"
            />
            <rect
              x="33"
              y="18"
              width="44"
              height="5"
              rx="1.5"
              fill="#D4B896"
              opacity="0.7"
            />

            {/* Jar glass body */}
            <path
              d="M32 23 H78 C86 27 92 35 92 46 V98 C92 109 84 116 74 116 H36 C26 116 18 109 18 98 V46 C18 35 24 27 32 23 Z"
              fill="url(#jar-glass)"
              stroke="#C9D5D8"
              strokeWidth="1.5"
            />

            {/* Folded paper notes inside the jar */}
            {/* Note 1 (tall, tilted slightly left) */}
            <g transform="translate(46, 56) rotate(-14)">
              <rect
                x="0"
                y="0"
                width="20"
                height="44"
                rx="2"
                fill="#FBF0E2"
                stroke="#E4CCB2"
                strokeWidth="1"
              />
              <rect x="0" y="13" width="20" height="3.5" fill="#AE4752" opacity="0.85" />
            </g>

            {/* Note 2 (tilted right) */}
            <g transform="translate(65, 70) rotate(22)">
              <rect
                x="0"
                y="0"
                width="19"
                height="34"
                rx="2"
                fill="#F7E5D4"
                stroke="#E0C3A9"
                strokeWidth="1"
              />
              <rect x="0" y="11" width="19" height="3.5" fill="#B6535E" opacity="0.85" />
            </g>

            {/* Note 3 (small bottom left) */}
            <g transform="translate(28, 86) rotate(-30)">
              <rect
                x="0"
                y="0"
                width="16"
                height="24"
                rx="2"
                fill="#F9EBDC"
                stroke="#DFC5AC"
                strokeWidth="1"
              />
              <rect x="0" y="8" width="16" height="3" fill="#A6404B" opacity="0.8" />
            </g>

            {/* Subtle glass reflection streak */}
            <path
              d="M26 42 C24 54 24 84 26 98"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.7"
            />
          </svg>
        </button>
        </div>

        <p className="mt-3 text-[11px] sm:text-xs text-[#7A6262] font-sans-ui">
          {data.hint}
        </p>
      </div>
    </section>
  )
}
