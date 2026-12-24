import React, { useId, useState } from 'react'
import StoryImage from './StoryImage'
import OrnamentDivider from './OrnamentDivider'
import GlossyHeart from './GlossyHeart'

export default function KeepCloseSection({ couple, data, onOpenPhoto }) {
  const [locketOpen, setLocketOpen] = useState(false)
  const [loveBurst, setLoveBurst] = useState(0)
  const uid = useId()
  const clipId = `keepsake-heart-clip-${uid}`
  const locketFillId = `gold-locket-fill-${uid}`
  const locketInnerId = `gold-locket-inner-${uid}`
  const rimGradId = `gold-rim-${uid}`

  return (
    <section
      className="bg-[#EDE0F6] pt-4 pb-12 px-6 text-center"
      aria-label={data.title}
    >
      {/* Shared SVG ClipPath & Gold Gradients for Heart Frames */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d="M 0.50 0.90 C 0.50 0.90 0.05 0.60 0.05 0.30 C 0.05 0.14 0.17 0.05 0.30 0.05 C 0.39 0.05 0.46 0.11 0.50 0.19 C 0.54 0.11 0.61 0.05 0.70 0.05 C 0.83 0.05 0.95 0.14 0.95 0.30 C 0.95 0.60 0.50 0.90 0.50 0.90 Z" />
          </clipPath>
        </defs>
      </svg>

      <OrnamentDivider className="mb-8 sm:mb-10" />

      <div className="max-w-2xl mx-auto">
        <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#3E2B2B]">
          {data.title}
        </h2>
        <div className="w-8 h-px bg-[#D2BCE0] mx-auto my-3 mb-9" />

        {/* Side-by-side keepsakes */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-center gap-10 sm:gap-14">
          {/* Left: Closed / Engraved Gold Heart Locket */}
          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={() => setLocketOpen((prev) => !prev)}
              aria-pressed={locketOpen}
              className="group relative w-28 h-26 sm:w-32 sm:h-28 flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9E3E4B] rounded-2xl transition-transform duration-300 hover:scale-105"
            >
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full drop-shadow-[0_10px_18px_rgba(155,112,38,0.28)]"
              >
                <defs>
                  <linearGradient id={locketFillId} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F5DC8E" />
                    <stop offset="45%" stopColor="#D7A84A" />
                    <stop offset="100%" stopColor="#B68328" />
                  </linearGradient>
                  <linearGradient id={locketInnerId} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFF7E6" />
                    <stop offset="100%" stopColor="#F4E1BF" />
                  </linearGradient>
                </defs>

                <path
                  d="M 50 90 C 50 90 5 60 5 30 C 5 14 17 5 30 5 C 39 5 46 11 50 19 C 54 11 61 5 70 5 C 83 5 95 14 95 30 C 95 60 50 90 50 90 Z"
                  fill={locketOpen ? `url(#${locketInnerId})` : `url(#${locketFillId})`}
                  stroke="#B8882D"
                  strokeWidth="3"
                />

                {!locketOpen && (
                  <path
                    d="M 20 26 C 24 17 35 15 41 21"
                    stroke="#FFF4CC"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.6"
                  />
                )}
              </svg>

              <span
                className={`absolute inset-0 flex items-center justify-center pt-1 transition-all duration-300 ${
                  locketOpen
                    ? 'font-serif-body italic text-[11px] sm:text-xs text-[#7D5618] px-5 leading-tight'
                    : 'font-script text-xl sm:text-2xl text-[#5D4214] tracking-wide'
                }`}
              >
                {locketOpen ? couple.locketSecretDate : couple.initials}
              </span>
            </button>

            <p className="mt-2.5 text-[11px] text-[#7A6262] font-sans-ui">
              {locketOpen ? data.locketOpenHint : data.locketClosedHint}
            </p>
          </div>

          {/* Right: Twin Golden-Framed Keepsake Photo Hearts */}
          <div className="flex flex-col items-center">
            <div
              className={`relative flex items-center justify-center gap-2 sm:gap-3 transition-transform duration-500 ${
                locketOpen ? 'scale-105' : 'scale-100'
              }`}
            >
              {[data.leftHeart, data.rightHeart].map((heartItem, idx) => {
                const heartRimId = `${rimGradId}-${heartItem.photoKey}`
                return (
                <React.Fragment key={heartItem.photoKey}>
                <button
                  type="button"
                  onClick={() =>
                    onOpenPhoto({
                      photoKey: heartItem.photoKey,
                      src: heartItem.image,
                      alt: heartItem.alt,
                      caption: heartItem.label,
                      chapterTitle: data.title,
                      artVariant: heartItem.artVariant,
                    })
                  }
                  aria-label={`View ${heartItem.label} keepsake photo`}
                  className="relative block w-28 h-28 sm:w-32 sm:h-32 cursor-pointer transition-transform duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9E3E4B] rounded-full"
                >
                  {/* Clipped Photo */}
                  <div
                    className="w-full h-full overflow-hidden bg-[#EFE4E0]"
                    style={{ clipPath: `url(#${clipId})` }}
                  >
                    <StoryImage
                      photoKey={heartItem.photoKey}
                      src={heartItem.image}
                      alt={heartItem.alt}
                      artVariant={heartItem.artVariant}
                      compact
                    />
                  </div>

                  {/* Gold Heart Rim Overlay */}
                  <svg
                    viewBox="0 0 100 100"
                    className="pointer-events-none absolute inset-0 w-full h-full drop-shadow-[0_4px_10px_rgba(140,100,32,0.22)]"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id={heartRimId} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#F0D17B" />
                        <stop offset="50%" stopColor="#C9993B" />
                        <stop offset="100%" stopColor="#E4BD60" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 50 90 C 50 90 5 60 5 30 C 5 14 17 5 30 5 C 39 5 46 11 50 19 C 54 11 61 5 70 5 C 83 5 95 14 95 30 C 95 60 50 90 50 90 Z"
                      fill="none"
                      stroke={`url(#${heartRimId})`}
                      strokeWidth="3.2"
                    />
                  </svg>
                </button>

                {/* Glossy Heart Emblem joining the twin keepsake frames */}
                {idx === 0 && (
                  <div className="relative -mx-4 z-10 flex items-center justify-center">
                    {loveBurst > 0 && (
                      <div
                        key={loveBurst}
                        className="pointer-events-none absolute -top-2 flex items-center gap-1"
                        aria-hidden="true"
                      >
                        <GlossyHeart className="w-4 h-4 animate-heart-float" />
                        <GlossyHeart
                          className="w-3.5 h-3.5 animate-heart-float"
                          style={{ animationDelay: '0.14s' }}
                        />
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => setLoveBurst((b) => b + 1)}
                      aria-label="Send love"
                      className="cursor-pointer transition-transform duration-200 hover:scale-125 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9E3E4B] rounded-full p-0.5"
                    >
                      <GlossyHeart className="w-7 h-7 sm:w-8 sm:h-8 drop-shadow-[0_4px_8px_rgba(180,32,56,0.32)]" />
                    </button>
                  </div>
                )}
                </React.Fragment>
              )})}
            </div>

            <p className="mt-2.5 text-xs text-[#6B5454] max-w-[190px] leading-relaxed font-serif-body">
              {data.caption}
            </p>
          </div>
        </div>

        {/* Footer line */}
        <footer className="mt-14 pt-4 flex items-center justify-center gap-1.5 text-[11px] text-[#8E7070] font-sans-ui">
          <GlossyHeart className="w-4 h-4 drop-shadow-2xs" />
          <span>{couple.footerNote}</span>
        </footer>
      </div>
    </section>
  )
}
